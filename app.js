
(() => {
"use strict";

const cfg = window.BK3P_CONFIG || {};
const configured = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes("YOUR-PROJECT") && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes("YOUR_");
const supabase = configured && window.supabase ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}) : null;
const $ = id => document.getElementById(id);
const state = {videos:[],categories:[],activeCategory:"all",favorites:new Set(JSON.parse(localStorage.getItem("bk3p_favorites")||"[]")),history:JSON.parse(localStorage.getItem("bk3p_history")||"[]"),admin:false,user:null,currentVideo:null,editing:false,previewUrl:null,uploadFileUrl:null,thumbFileUrl:null,showFavorites:false};

const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = n => new Intl.NumberFormat("id-ID").format(Number(n||0));
const dateLabel = s => s ? new Date(s).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}) : "";

function toast(msg){$("toast").textContent=msg;$("toast").classList.remove("hidden");setTimeout(()=>$("toast").classList.add("hidden"),2600)}
function setMessage(id,msg,ok=false){const el=$(id);el.textContent=msg;el.classList.toggle("success",ok)}
function loader(on,msg="Loading..."){$("globalLoader").classList.toggle("hidden",!on);$("loaderText").textContent=msg}
function storageUrl(bucket,path){if(!path)return "";if(/^https?:\/\//i.test(path))return path;return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl}
function videoUrl(v){return v.video_url || storageUrl("videos",v.video_path)}
function thumbUrl(v){return v.thumbnail_url || storageUrl("thumbnails",v.thumbnail_path)}

function ready(){if(!supabase){$("videoGrid").innerHTML='<div class="loading-card"><b>Supabase belum dikonfigurasi.</b><span>Isi SUPABASE_URL dan SUPABASE_ANON_KEY di config.js, lalu jalankan SQL dari folder supabase.</span></div>'; $("resultCount").textContent="Setup diperlukan";return false}return true}

async function fetchAll(){if(!ready())return;const [v,c]=await Promise.all([supabase.from("videos").select("id,title,caption,description,category_id,video_path,thumbnail_path,video_url,thumbnail_url,views,created_at,published").eq("published",true).order("created_at",{ascending:false}),supabase.from("categories").select("id,name").order("name")]);if(v.error){console.error(v.error);$("videoGrid").innerHTML='<div class="loading-card">Gagal memuat video. Periksa konfigurasi Supabase dan SQL.</div>';return}state.videos=v.data||[];state.categories=c.data||[];renderCategories();renderVideos();updateStats()}

function renderCategories(){const row=$("categoryRow");row.innerHTML='<button class="chip '+(state.activeCategory==="all"?"active":"")+'" data-category="all">Semua</button>'+state.categories.map(c=>`<button class="chip ${state.activeCategory===c.id?"active":""}" data-category="${c.id}">${esc(c.name)}</button>`).join("");row.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{state.activeCategory=b.dataset.category;renderCategories();renderVideos()}));const sel=$("videoCategory");if(sel)sel.innerHTML='<option value="">Tanpa kategori</option>'+state.categories.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}

function filteredVideos(){let list=[...state.videos],q=$("searchInput").value.trim().toLowerCase(),sort=$("sortSelect").value;if(state.activeCategory!=="all")list=list.filter(v=>v.category_id===state.activeCategory);if(state.showFavorites)list=list.filter(v=>state.favorites.has(v.id));if(q)list=list.filter(v=>[v.title,v.caption,v.description].some(x=>(x||"").toLowerCase().includes(q)));if(sort==="popular")list.sort((a,b)=>(b.views||0)-(a.views||0));if(sort==="oldest")list.sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));if(sort==="newest")list.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));return list}

function renderVideos(){const list=filteredVideos();$("resultCount").textContent=`${list.length} video${list.length===1?"":"s"} ${state.showFavorites?"· Favorit":""}`;$("emptyState").classList.toggle("hidden",list.length!==0);$("videoGrid").innerHTML=list.map(v=>{const t=thumbUrl(v),cat=state.categories.find(c=>c.id===v.category_id)?.name||"Uncategorized";return `<article class="video-card" data-id="${v.id}" tabindex="0"><div class="thumb-wrap">${t?`<img loading="lazy" src="${esc(t)}" alt="${esc(v.title)}">`:`<div class="thumb-placeholder">BK3P ✦</div>`}<span class="card-category">${esc(cat)}</span><button class="bookmark ${state.favorites.has(v.id)?"saved":""}" data-fav="${v.id}" aria-label="Simpan favorit">${state.favorites.has(v.id)?"♥":"♡"}</button><div class="play-overlay"><span>▶</span></div></div><div class="card-body"><h3 class="card-title">${esc(v.title)}</h3><p class="card-caption">${esc(v.caption||v.description||"Belum ada caption.")}</p><div class="card-meta"><span>▶ ${fmt(v.views)} plays</span><span>${dateLabel(v.created_at)}</span></div></div></article>`}).join("");$("videoGrid").querySelectorAll(".video-card").forEach(card=>{card.addEventListener("click",e=>{if(e.target.closest("[data-fav]"))return;openVideo(card.dataset.id)});card.addEventListener("keydown",e=>{if(e.key==="Enter")openVideo(card.dataset.id)})});$("videoGrid").querySelectorAll("[data-fav]").forEach(btn=>btn.addEventListener("click",e=>{e.stopPropagation();toggleFavorite(btn.dataset.fav)}))}

function updateStats(){$("totalCount").textContent=fmt(state.videos.length);$("totalViews").textContent=fmt(state.videos.reduce((n,v)=>n+Number(v.views||0),0))}
function toggleFavorite(id){if(state.favorites.has(id))state.favorites.delete(id);else state.favorites.add(id);localStorage.setItem("bk3p_favorites",JSON.stringify([...state.favorites]));renderVideos();if(state.currentVideo?.id===id)updateDetailFavorite()}
function updateDetailFavorite(){const b=$("detailFavorite"),saved=state.currentVideo&&state.favorites.has(state.currentVideo.id);b.classList.toggle("saved",!!saved);b.innerHTML=(saved?"♥":"♡")+" <span>"+(saved?"Tersimpan":"Simpan")+"</span>"}

async function openVideo(id){const v=state.videos.find(x=>x.id===id);if(!v)return;state.currentVideo=v;const url=videoUrl(v);$("videoPlayer").pause();$("videoPlayer").src=url;$("videoPlayer").load();$("detailTitle").textContent=v.title;$("detailCategory").textContent=state.categories.find(c=>c.id===v.category_id)?.name||"VIDEO";$("detailCaption").textContent=v.caption||"";$("detailDescription").textContent=v.description||"Belum ada deskripsi.";updateDetailFavorite();$("videoModal").classList.remove("hidden");document.body.style.overflow="hidden";state.history=[id,...state.history.filter(x=>x!==id)].slice(0,100);localStorage.setItem("bk3p_history",JSON.stringify(state.history));renderComments(id);if(supabase){supabase.rpc("increment_video_view",{video_id:id}).then(({error})=>{if(!error){v.views=Number(v.views||0)+1;updateStats();renderVideos()}})}}

function closeVideo(){$("videoPlayer").pause();$("videoPlayer").removeAttribute("src");$("videoPlayer").load();$("videoModal").classList.add("hidden");document.body.style.overflow=""}

async function renderComments(id){$("commentList").innerHTML='<div class="no-comments">Memuat komentar...</div>';const {data,error}=await supabase.from("comments").select("id,body,created_at").eq("video_id",id).order("created_at",{ascending:true});if(error){$("commentList").innerHTML='<div class="no-comments">Komentar belum dapat dimuat.</div>';return}const rows=data||[];$("commentCount").textContent=`${rows.length} komentar`;$("commentList").innerHTML=rows.length?rows.map(c=>`<div class="comment-item"><b>✦ Admin</b><p>${esc(c.body)}</p><small>${dateLabel(c.created_at)}</small></div>`).join(""):'<div class="no-comments">Belum ada komentar.</div>';$("adminCommentEntry").classList.toggle("hidden",!state.admin)}

async function addComment(){const body=$("commentInput").value.trim();if(!body||!state.currentVideo)return;const {error}=await supabase.from("comments").insert({video_id:state.currentVideo.id,body});if(error){toast("Gagal menambahkan komentar.");return}$("commentInput").value="";renderComments(state.currentVideo.id);toast("Komentar ditambahkan.")}

// ADMIN CHECK — FIXED
async function checkAdmin(session) {
  state.user = session?.user || null;
  state.admin = false;

  if (!state.user) {
    $("adminOpen").textContent = "▣ Admin";
    $("adminCommentEntry").classList.add("hidden");
    return false;
  }

  const { data, error } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", state.user.id)
    .maybeSingle();

  console.log("ADMIN DEBUG:", {
    uid: state.user.id,
    data,
    error
  });

  if (error) {
    alert("ADMIN ERROR: " + error.message);
  } else if (!data) {
    alert("UID akun login tidak ditemukan di tabel admins.");
  }

  state.admin = !error && !!data;

  $("adminOpen").textContent = state.admin
    ? "▣ Dashboard"
    : "▣ Admin";

  $("adminCommentEntry").classList.toggle(
    "hidden",
    !state.admin
  );

  return state.admin;
}

async function openAdmin(){if(!ready())return;if(state.admin){$("adminModal").classList.remove("hidden");document.body.style.overflow="hidden";await refreshAdmin();return}$("loginModal").classList.remove("hidden");document.body.style.overflow="hidden"}
function closeLogin(){$("loginModal").classList.add("hidden");document.body.style.overflow=""}
function closeAdmin(){$("adminModal").classList.add("hidden");document.body.style.overflow=""}

async function login(e){e.preventDefault();setMessage("loginMessage","Memeriksa akun...");const {data,error}=await supabase.auth.signInWithPassword({email:$("adminEmail").value,password:$("adminPassword").value});if(error){setMessage("loginMessage","Login gagal. Periksa email dan password.");return}const allowed=await checkAdmin(data.session);if(!allowed){await supabase.auth.signOut();setMessage("loginMessage","Akun ini tidak terdaftar sebagai admin.");return}closeLogin();$("adminModal").classList.remove("hidden");document.body.style.overflow="hidden";$("loginForm").reset();setMessage("loginMessage","");await refreshAdmin()}

async function refreshAdmin(){await Promise.all([loadAdminVideos(),loadAdminCategories(),loadStats()])}

async function loadAdminVideos(){const {data,error}=await supabase.from("videos").select("id,title,caption,description,category_id,video_path,thumbnail_path,views,created_at,published").order("created_at",{ascending:false});if(error){$("adminVideoList").textContent="Gagal memuat daftar video.";return}const rows=data||[];$("adminVideoCount").textContent=rows.length+" videos";$("adminVideoList").innerHTML=rows.length?rows.map(v=>{const cat=state.categories.find(c=>c.id===v.category_id)?.name||"Tanpa kategori",thumb=thumbUrl(v);return `<div class="admin-video-row"><img src="${esc(thumb||"")}" alt="" onerror="this.style.display='none'"><div><b>${esc(v.title)}</b><small>${esc(cat)} · ${fmt(v.views)} plays · ${v.published?"Published":"Draft"}</small></div><div class="row-actions"><button data-edit="${v.id}">Edit</button><button class="delete-btn" data-delete="${v.id}">Hapus</button></div></div>`}).join(""):'<div class="muted">Belum ada video. Upload video pertama.</div>';$("adminVideoList").querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editVideo(b.dataset.edit)));$("adminVideoList").querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteVideo(b.dataset.delete)))}

function editVideo(id){const v=state.videos.find(x=>x.id===id);if(!v){toast("Refresh halaman publik terlebih dahulu.");return}state.editing=true;$("editingId").value=v.id;$("videoTitle").value=v.title;$("videoCaption").value=v.caption||"";$("videoDescription").value=v.description||"";$("videoCategory").value=v.category_id||"";$("videoFileHint").textContent="Kosongkan jika tidak ingin mengganti video yang sudah ada.";$("formTitle").textContent="Edit video";$("publishBtn").textContent="Simpan perubahan ↗";$("cancelEdit").classList.remove("hidden");$("videoForm").scrollIntoView({behavior:"smooth",block:"start"})}

function resetEditor(){state.editing=false;$("videoForm").reset();$("editingId").value="";$("formTitle").textContent="Upload new video";$("publishBtn").textContent="Publish video ↗";$("videoFileHint").textContent="Pilih video dari perangkat (MP4/WebM disarankan). Saat edit, kosongkan jika tidak ingin mengganti.";$("cancelEdit").classList.add("hidden");$("previewBox").classList.add("hidden");$("previewVideo").removeAttribute("src");$("previewImage").removeAttribute("src");setMessage("uploadMessage","")}

async function uploadFile(file,bucket){const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,"");const path=`${state.user.id}/${crypto.randomUUID()}.${ext}`;const {error}=await supabase.storage.from(bucket).upload(path,file,{cacheControl:"3600",upsert:false,contentType:file.type||undefined});if(error)throw error;return path}

async function saveVideo(e){e.preventDefault();if(!state.admin)return;const id=$("editingId").value,title=$("videoTitle").value.trim();if(!title)return;const videoFile=$("videoFile").files[0],thumbFile=$("thumbnailFile").files[0];if(!id&&!videoFile){setMessage("uploadMessage","Pilih file video terlebih dahulu.");return}loader(true,"Mengunggah video...");setMessage("uploadMessage","Mengunggah file...");try{let video_path,thumbnail_path;if(videoFile)video_path=await uploadFile(videoFile,"videos");if(thumbFile)thumbnail_path=await uploadFile(thumbFile,"thumbnails");const payload={title,caption:$("videoCaption").value.trim(),description:$("videoDescription").value.trim(),category_id:$("videoCategory").value||null,published:true};if(video_path)payload.video_path=video_path;if(thumbnail_path)payload.thumbnail_path=thumbnail_path;let result;if(id)result=await supabase.from("videos").update(payload).eq("id",id).select().single();else result=await supabase.from("videos").insert({...payload,video_path}).select().single();if(result.error)throw result.error;setMessage("uploadMessage","Berhasil disimpan!",true);resetEditor();await fetchAll();await refreshAdmin();toast("Video berhasil dipublikasikan.")}catch(err){console.error(err);setMessage("uploadMessage","Gagal menyimpan: "+(err.message||"Periksa Storage dan policy."))}finally{loader(false)}}

async function deleteVideo(id){if(!confirm("Hapus video ini? File video dan thumbnail di Storage juga akan dihapus."))return;const {data:v}=await supabase.from("videos").select("video_path,thumbnail_path").eq("id",id).single();const {error}=await supabase.from("videos").delete().eq("id",id);if(error){toast("Gagal menghapus video.");return}const paths=[];if(v?.video_path)paths.push({bucket:"videos",path:v.video_path});if(v?.thumbnail_path)paths.push({bucket:"thumbnails",path:v.thumbnail_path});for(const x of paths)await supabase.storage.from(x.bucket).remove([x.path]);await fetchAll();await refreshAdmin();toast("Video dihapus.")}

async function loadAdminCategories(){const {data}=await supabase.from("categories").select("id,name").order("name");state.categories=data||[];renderCategories();$("adminCategoryList").innerHTML=state.categories.map(c=>`<div class="admin-category-row"><span>${esc(c.name)}</span><button data-catdelete="${c.id}">Hapus</button></div>`).join("")||'<div class="muted">Belum ada kategori.</div>';$("adminCategoryList").querySelectorAll("[data-catdelete]").forEach(b=>b.addEventListener("click",async()=>{if(!confirm("Hapus kategori ini? Video akan menjadi tanpa kategori."))return;const {error}=await supabase.from("categories").delete().eq("id",b.dataset.catdelete);if(error){toast("Kategori gagal dihapus.");return}await fetchAll();await loadAdminCategories()}))}

async function addCategory(e){e.preventDefault();const name=$("newCategory").value.trim();if(!name)return;const {error}=await supabase.from("categories").insert({name});if(error){toast("Gagal menambah kategori. Nama mungkin sudah ada.");return}$("categoryForm").reset();await fetchAll();await loadAdminCategories();toast("Kategori ditambahkan.")}

async function loadStats(){const {data}=await supabase.from("videos").select("id,title,views");const rows=data||[];const {count}=await supabase.from("comments").select("*",{count:"exact",head:true});$("statVideos").textContent=fmt(rows.length);$("statViews").textContent=fmt(rows.reduce((a,v)=>a+Number(v.views||0),0));$("statComments").textContent=fmt(count||0);$("topVideos").innerHTML=[...rows].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,8).map(v=>`<div class="top-video-row"><b>${esc(v.title)}</b><span>${fmt(v.views)} plays</span></div>`).join("")||'<div class="muted">Belum ada data.</div>'}

function showTab(tab){["manage","categories","stats"].forEach(t=>{$("tab"+t[0].toUpperCase()+t.slice(1)).classList.toggle("hidden",t!==tab)});document.querySelectorAll(".tab-btn").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab))}

function preview(){const vf=$("videoFile").files[0],tf=$("thumbnailFile").files[0];if(state.previewUrl)URL.revokeObjectURL(state.previewUrl);$("previewBox").classList.remove("hidden");if(vf){state.previewUrl=URL.createObjectURL(vf);$("previewVideo").src=state.previewUrl;$("previewVideo").classList.remove("hidden")}else $("previewVideo").classList.add("hidden");if(tf){$("previewImage").src=URL.createObjectURL(tf);$("previewImage").classList.remove("hidden")}else $("previewImage").classList.add("hidden");if(!vf&&!tf)toast("Pilih video atau thumbnail untuk preview.")}

function init(){if(!ready())return;fetchAll();supabase.auth.getSession().then(async({data})=>{await checkAdmin(data.session);if(state.admin)$("adminCommentEntry").classList.remove("hidden")});supabase.auth.onAuthStateChange((_event,session)=>{setTimeout(()=>checkAdmin(session),0)})}

$("searchInput").addEventListener("input",renderVideos);
$("sortSelect").addEventListener("change",renderVideos);
$("clearFilters").addEventListener("click",()=>{$("searchInput").value="";$("sortSelect").value="newest";state.activeCategory="all";state.showFavorites=false;renderCategories();renderVideos()});
$("showFavorites").addEventListener("click",()=>{state.showFavorites=!state.showFavorites;$("showFavorites").textContent=state.showFavorites?"Show all videos →":"View favorites →";document.querySelector("#library").scrollIntoView({behavior:"smooth"});renderVideos()});
$("randomBtn").addEventListener("click",()=>{if(state.videos.length)openVideo(state.videos[Math.floor(Math.random()*state.videos.length)].id);else toast("Belum ada video.")});
$("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("bk3p_theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("bk3p_theme")==="light")document.body.classList.add("light");
$("adminOpen").addEventListener("click",openAdmin);
$("closeVideo").addEventListener("click",closeVideo);
$("videoModal").addEventListener("click",e=>{if(e.target===$("videoModal"))closeVideo()});
$("detailFavorite").addEventListener("click",()=>state.currentVideo&&toggleFavorite(state.currentVideo.id));
$("closeLogin").addEventListener("click",closeLogin);
$("closeAdmin").addEventListener("click",closeAdmin);
$("loginForm").addEventListener("submit",login);
$("videoForm").addEventListener("submit",saveVideo);
$("cancelEdit").addEventListener("click",resetEditor);
$("previewBtn").addEventListener("click",preview);
$("addComment").addEventListener("click",addComment);
$("categoryForm").addEventListener("submit",addCategory);
document.querySelectorAll(".tab-btn").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
$("mobileMenu").addEventListener("click",()=>document.querySelector(".desktop-nav").classList.toggle("mobile-visible"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeVideo();closeLogin();closeAdmin()}});
init();

})();
