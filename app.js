
(() => {
  "use strict";

  const cfg = window.BK3P_CONFIG || {};

  const configured =
    cfg.SUPABASE_URL &&
    !cfg.SUPABASE_URL.includes("YOUR-PROJECT") &&
    cfg.SUPABASE_ANON_KEY &&
    !cfg.SUPABASE_ANON_KEY.includes("YOUR_");

  const supabase = configured && window.supabase
    ? window.supabase.createClient(
        cfg.SUPABASE_URL,
        cfg.SUPABASE_ANON_KEY,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        }
      )
    : null;

  const $ = id => document.getElementById(id);

  const state = {
    videos: [],
    adminVideos: [],
    categories: [],
    activeCategory: "all",
    currentPage: 1,
    perPage: 10,
    favorites: new Set(
      JSON.parse(localStorage.getItem("bk3p_favorites") || "[]")
    ),
    history: JSON.parse(
      localStorage.getItem("bk3p_history") || "[]"
    ),
    admin: false,
    user: null,
    currentVideo: null,
    editing: false,
    previewUrl: null,
    previewThumbUrl: null,
    showFavorites: false,
    adminSearch: "",
    adminFilter: "all",
    modalStack: []
  };

  const esc = s =>
    String(s ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const fmt = n =>
    new Intl.NumberFormat("id-ID").format(Number(n || 0));

  const dateLabel = s =>
    s
      ? new Date(s).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric"
        })
      : "-";

  function toast(msg) {
    if (!$("toast")) return;

    $("toast").textContent = msg;
    $("toast").classList.remove("hidden");

    setTimeout(() => {
      $("toast")?.classList.add("hidden");
    }, 2600);
  }

  function setMessage(id, msg, ok = false) {
    const el = $(id);
    if (!el) return;

    el.textContent = msg;
    el.classList.toggle("success", ok);
  }

  function loader(on, msg = "Memuat...") {
    $("globalLoader")?.classList.toggle("hidden", !on);

    if ($("loaderText")) {
      $("loaderText").textContent = msg;
    }
  }

  function storageUrl(bucket, path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;

    return supabase
      ? supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl
      : "";
  }

  function videoUrl(v) {
    return v.video_url || storageUrl("videos", v.video_path);
  }

  function thumbUrl(v) {
    return v.thumbnail_url || storageUrl("thumbnails", v.thumbnail_path);
  }

  function ready() {
    if (!supabase) {
      if ($("videoGrid")) {
        $("videoGrid").innerHTML = `
          <div class="loading-card">
            <b>Supabase belum dikonfigurasi.</b>
            <span>Periksa config.js dan pengaturan Supabase.</span>
          </div>
        `;
      }

      return false;
    }

    return true;
  }

  // =====================================
  // NAVIGASI MODAL / TOMBOL BACK
  // =====================================

  function showModal(id) {
    const modal = $(id);
    if (!modal || !modal.classList.contains("hidden")) return;

    history.pushState(
      { bk3pModal: id },
      "",
      location.pathname + location.search + "#" + id
    );

    state.modalStack.push(id);

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function hideModal(id, fromBack = false) {
    const modal = $(id);

    if (!modal || modal.classList.contains("hidden")) return;

    const topModal =
      state.modalStack[state.modalStack.length - 1];

    if (!fromBack && topModal === id) {
      history.back();
      return;
    }

    modal.classList.add("hidden");

    state.modalStack = state.modalStack.filter(
      modalId => modalId !== id
    );

    if (id === "videoModal") {
      $("videoPlayer")?.pause();
      $("videoPlayer")?.removeAttribute("src");
      $("videoPlayer")?.load();

      state.currentVideo = null;
    }

    const anotherOpen = [
      "videoModal",
      "loginModal",
      "adminModal"
    ].some(mid =>
      $(mid) && !$(mid).classList.contains("hidden")
    );

    if (!anotherOpen) {
      document.body.style.overflow = "";
    }
  }

  window.addEventListener("popstate", () => {
    const topModal =
      state.modalStack[state.modalStack.length - 1];

    if (topModal) {
      hideModal(topModal, true);
    }
  });

  // =====================================
  // VIDEO PUBLIK
  // =====================================

  async function fetchAll() {
    if (!ready()) return;

    const [v, c] = await Promise.all([
      supabase
        .from("videos")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false }),

      supabase
        .from("categories")
        .select("id,name")
        .order("name")
    ]);

    if (v.error) {
      console.error(v.error);
      toast("Gagal memuat video.");
      return;
    }

    state.videos = v.data || [];
    state.categories = c.data || [];

    renderCategories();
    renderVideos();
    updateStats();
  }

  function renderCategories() {
    if (!$("categoryRow")) return;

    $("categoryRow").innerHTML =
      '<button class="chip ' +
      (state.activeCategory === "all" ? "active" : "") +
      '" data-category="all">Semua</button>' +

      state.categories.map(c => `
        <button
          class="chip ${
            state.activeCategory === c.id ? "active" : ""
          }"
          data-category="${esc(c.id)}"
        >${esc(c.name)}</button>
      `).join("");

    $("categoryRow").querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => {
        state.activeCategory = b.dataset.category;
        state.currentPage = 1;

        renderCategories();
        renderVideos();
      });
    });

    if ($("videoCategory")) {
      $("videoCategory").innerHTML =
        '<option value="">Tanpa kategori</option>' +
        state.categories.map(c => `
          <option value="${esc(c.id)}">${esc(c.name)}</option>
        `).join("");
    }
  }

  function filteredVideos() {
    let list = [...state.videos];

    const q = $("searchInput")?.value.trim().toLowerCase() || "";
    const sort = $("sortSelect")?.value || "newest";

    if (state.activeCategory !== "all") {
      list = list.filter(v =>
        v.category_id === state.activeCategory
      );
    }

    if (state.showFavorites) {
      list = list.filter(v => state.favorites.has(v.id));
    }

    if (q) {
      list = list.filter(v =>
        [v.title, v.caption, v.description].some(x =>
          (x || "").toLowerCase().includes(q)
        )
      );
    }

    if (sort === "popular") {
      list.sort((a, b) =>
        Number(b.views || 0) - Number(a.views || 0)
      );
    }

    if (sort === "oldest") {
      list.sort((a, b) =>
        new Date(a.created_at) - new Date(b.created_at)
      );
    }

    if (sort === "newest") {
      list.sort((a, b) =>
        new Date(b.created_at) - new Date(a.created_at)
      );
    }

    return list;
  }

  // =====================================
  // PAGINATION
  // =====================================

  function renderPagination(totalPages) {
    let pagination = $("videoPagination");

    if (!pagination && $("videoGrid")) {
      pagination = document.createElement("div");
      pagination.id = "videoPagination";
      pagination.className = "pagination";
      $("videoGrid").insertAdjacentElement("afterend", pagination);
    }

    if (!pagination) return;

    if (totalPages <= 1) {
      pagination.innerHTML = "";
      pagination.classList.add("hidden");
      return;
    }

    pagination.classList.remove("hidden");

    const current = state.currentPage;
    const start = Math.max(1, current - 2);
    const end = Math.min(totalPages, start + 4);
    const pageStart = Math.max(1, end - 4);

    let buttons = `
      <button
        type="button"
        data-page="${current - 1}"
        ${current === 1 ? "disabled" : ""}
        aria-label="Halaman sebelumnya"
      >‹</button>
    `;

    if (pageStart > 1) {
      buttons += `
        <button type="button" data-page="1">1</button>
        ${pageStart > 2 ? '<span class="pagination-dots">…</span>' : ""}
      `;
    }

    for (let page = pageStart; page <= end; page++) {
      buttons += `
        <button
          type="button"
          data-page="${page}"
          class="${page === current ? "active" : ""}"
          ${page === current ? 'aria-current="page"' : ""}
        >${page}</button>
      `;
    }

    if (end < totalPages) {
      buttons += `
        ${end < totalPages - 1 ? '<span class="pagination-dots">…</span>' : ""}
        <button type="button" data-page="${totalPages}">
          ${totalPages}
        </button>
      `;
    }

    buttons += `
      <button
        type="button"
        data-page="${current + 1}"
        ${current === totalPages ? "disabled" : ""}
        aria-label="Halaman berikutnya"
      >›</button>
    `;

    pagination.innerHTML = `
      ${buttons}
      <div class="pagination-info">
        Halaman ${current} dari ${totalPages}
      </div>
    `;

    pagination.querySelectorAll("[data-page]").forEach(button => {
      button.addEventListener("click", () => {
        const page = Number(button.dataset.page);

        if (
          !Number.isInteger(page) ||
          page < 1 ||
          page > totalPages ||
          page === state.currentPage
        ) return;

        state.currentPage = page;
        renderVideos();

        $("library")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    });
  }

  // =====================================
  // RENDER VIDEO
  // =====================================

  function renderVideos() {
    if (!$("videoGrid")) return;

    const list = filteredVideos();
    const totalPages = Math.ceil(list.length / state.perPage);

    if (state.currentPage > totalPages) {
      state.currentPage = Math.max(1, totalPages);
    }

    if (state.currentPage < 1) {
      state.currentPage = 1;
    }

    const startIndex = (state.currentPage - 1) * state.perPage;
    const pageVideos = list.slice(
      startIndex,
      startIndex + state.perPage
    );

    if ($("resultCount")) {
      $("resultCount").textContent =
        `${list.length} video` +
        (state.showFavorites ? " · Favorit" : "") +
        (list.length
          ? ` · Menampilkan ${startIndex + 1}–${Math.min(
              startIndex + state.perPage,
              list.length
            )}`
          : "");
    }

    $("emptyState")?.classList.toggle(
      "hidden",
      list.length !== 0
    );

    $("videoGrid").innerHTML = pageVideos.map(v => {
      const t = thumbUrl(v);

      const cat =
        state.categories.find(c => c.id === v.category_id)?.name ||
        "Tanpa kategori";

      const saved = state.favorites.has(v.id);

      return `
        <article
          class="video-card"
          data-id="${esc(v.id)}"
          tabindex="0"
        >
          <div class="thumb-wrap">
            ${
              t
                ? `<img loading="lazy" src="${esc(t)}" alt="${esc(v.title)}">`
                : '<div class="thumb-placeholder">BK3P ✦</div>'
            }

            <span class="card-category">${esc(cat)}</span>

            <button
              class="bookmark ${saved ? "saved" : ""}"
              data-fav="${esc(v.id)}"
              aria-label="Simpan favorit"
            >
              ${saved ? "♥" : "♡"}
            </button>

            <div class="play-overlay"><span>▶</span></div>
          </div>

          <div class="card-body">
            <h3 class="card-title">${esc(v.title)}</h3>

            <p class="card-caption">
              ${esc(v.caption || v.description || "Belum ada caption.")}
            </p>

            <div class="card-meta">
              <span>▶ ${fmt(v.views)} kali ditonton</span>
              <span>${dateLabel(v.created_at)}</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    renderPagination(totalPages);

    $("videoGrid").querySelectorAll(".video-card").forEach(card => {
      card.addEventListener("click", e => {
        if (e.target.closest("[data-fav]")) return;
        openVideo(card.dataset.id);
      });

      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openVideo(card.dataset.id);
        }
      });
    });

    $("videoGrid").querySelectorAll("[data-fav]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.fav);
      });
    });
  }

  function updateStats() {
    if ($("totalCount")) {
      $("totalCount").textContent = fmt(state.videos.length);
    }
  }

  // =====================================
  // FAVORIT
  // =====================================

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
    } else {
      state.favorites.add(id);
    }

    localStorage.setItem(
      "bk3p_favorites",
      JSON.stringify([...state.favorites])
    );

    renderVideos();

    if (state.currentVideo?.id === id) {
      updateDetailFavorite();
    }
  }

  function updateDetailFavorite() {
    const b = $("detailFavorite");
    if (!b) return;

    const saved =
      state.currentVideo &&
      state.favorites.has(state.currentVideo.id);

    b.classList.toggle("saved", !!saved);

    b.innerHTML =
      (saved ? "♥" : "♡") +
      `<span>${saved ? "Tersimpan" : "Simpan favorit"}</span>`;
  }

  // =====================================
  // PEMUTAR VIDEO
  // =====================================

  async function openVideo(id) {
    const v =
      state.videos.find(x => x.id === id) ||
      state.adminVideos.find(x => x.id === id);

    if (!v) return;

    state.currentVideo = v;

    const player = $("videoPlayer");

    if (player) {
      player.pause();
      player.src = videoUrl(v);
      player.load();
    }

    if ($("detailTitle")) {
      $("detailTitle").textContent = v.title;
    }

    if ($("detailCategory")) {
      $("detailCategory").textContent =
        state.categories.find(c => c.id === v.category_id)?.name ||
        "VIDEO";
    }

    if ($("detailCaption")) {
      $("detailCaption").textContent = v.caption || "";
    }

    if ($("detailDescription")) {
      $("detailDescription").textContent =
        v.description || "Belum ada deskripsi.";
    }

    updateDetailFavorite();

    showModal("videoModal");

    state.history = [
      id,
      ...state.history.filter(x => x !== id)
    ].slice(0, 100);

    localStorage.setItem(
      "bk3p_history",
      JSON.stringify(state.history)
    );

    renderComments(id);

    if (supabase && v.published) {
      supabase.rpc("increment_video_view", {
        video_id: id
      }).then(({ error }) => {
        if (!error) {
          v.views = Number(v.views || 0) + 1;
          updateStats();
          renderVideos();
        }
      });
    }
  }

  function closeVideo() {
    hideModal("videoModal");
  }

  // =====================================
  // KOMENTAR
  // =====================================

  async function renderComments(id) {
    if (!supabase || !$("commentList")) return;

    $("commentList").innerHTML =
      '<div class="no-comments">Memuat komentar...</div>';

    const { data, error } = await supabase
      .from("comments")
      .select("id,body,created_at")
      .eq("video_id", id)
      .order("created_at", { ascending: true });

    if (error) {
      $("commentList").innerHTML =
        '<div class="no-comments">Komentar belum dapat dimuat.</div>';
      return;
    }

    const rows = data || [];

    if ($("commentCount")) {
      $("commentCount").textContent =
        `${rows.length} komentar`;
    }

    $("commentList").innerHTML = rows.length
      ? rows.map(c => `
          <div class="comment-item">
            <b>✦ Admin</b>
            <p>${esc(c.body)}</p>
            <small>${dateLabel(c.created_at)}</small>
          </div>
        `).join("")
      : '<div class="no-comments">Belum ada komentar.</div>';

    $("adminCommentEntry")?.classList.toggle(
      "hidden",
      !state.admin
    );
  }

  async function addComment() {
    const body = $("commentInput")?.value.trim();

    if (!body || !state.currentVideo || !state.admin) return;

    const { error } = await supabase
      .from("comments")
      .insert({
        video_id: state.currentVideo.id,
        body
      });

    if (error) {
      toast("Gagal menambahkan komentar.");
      return;
    }

    $("commentInput").value = "";

    renderComments(state.currentVideo.id);
    toast("Komentar berhasil ditambahkan.");
  }

  // =====================================
  // LOGIN ADMIN
  // =====================================

  async function checkAdmin(session) {
    state.user = session?.user || null;
    state.admin = false;

    if (!state.user || !supabase) {
      if ($("adminOpen")) {
        $("adminOpen").textContent = "▣ Admin";
      }

      $("adminCommentEntry")?.classList.add("hidden");
      return false;
    }

    const { data, error } = await supabase
      .from("admins")
      .select("user_id")
      .eq("user_id", state.user.id)
      .maybeSingle();

    if (error) {
      console.error("ADMIN ERROR:", error);
      toast("Gagal memeriksa akses admin.");
      return false;
    }

    state.admin = !!data;

    if ($("adminOpen")) {
      $("adminOpen").textContent = state.admin
        ? "▣ Dashboard"
        : "▣ Admin";
    }

    $("adminCommentEntry")?.classList.toggle(
      "hidden",
      !state.admin
    );

    return state.admin;
  }

  async function openAdmin() {
    if (!ready()) return;

    if (state.admin) {
      showModal("adminModal");
      await refreshAdmin();
    } else {
      showModal("loginModal");
    }
  }

  function closeLogin() {
    hideModal("loginModal");
  }

  function closeAdmin() {
    hideModal("adminModal");
  }

  async function login(e) {
    e.preventDefault();

    setMessage("loginMessage", "Sedang memeriksa akun...");

    const { data, error } = await supabase.auth
      .signInWithPassword({
        email: $("adminEmail").value,
        password: $("adminPassword").value
      });

    if (error) {
      setMessage(
        "loginMessage",
        "Login gagal. Periksa email dan kata sandi."
      );
      return;
    }

    const allowed = await checkAdmin(data.session);

    if (!allowed) {
      await supabase.auth.signOut();

      setMessage(
        "loginMessage",
        "Akun ini tidak terdaftar sebagai admin."
      );

      return;
    }

    $("loginModal")?.classList.add("hidden");

    const index = state.modalStack.lastIndexOf("loginModal");

    if (index !== -1) {
      state.modalStack[index] = "adminModal";
    } else {
      state.modalStack.push("adminModal");
    }

    history.replaceState(
      { bk3pModal: "adminModal" },
      "",
      location.pathname + location.search + "#adminModal"
    );

    $("adminModal")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    $("loginForm")?.reset();
    setMessage("loginMessage", "");

    await refreshAdmin();
  }

  async function logout() {
    if (!confirm("Yakin ingin keluar dari akun admin?")) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
      toast("Gagal logout.");
      return;
    }

    state.admin = false;
    state.user = null;
    state.adminVideos = [];

    hideModal("adminModal", true);

    if ($("adminOpen")) {
      $("adminOpen").textContent = "▣ Admin";
    }

    toast("Berhasil logout.");
  }

  // =====================================
  // DASHBOARD ADMIN
  // =====================================

  async function refreshAdmin() {
    if (!state.admin) return;

    await Promise.all([
      loadAdminVideos(),
      loadAdminCategories(),
      loadStats()
    ]);
  }

  async function loadAdminVideos() {
    if (!state.admin) return;

    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);

      if ($("adminVideoList")) {
        $("adminVideoList").textContent =
          "Gagal memuat daftar video.";
      }

      return;
    }

    state.adminVideos = data || [];

    renderAdminVideos();
  }

  function renderAdminVideos() {
    const box = $("adminVideoList");
    if (!box) return;

    let rows = [...state.adminVideos];

    if (state.adminFilter === "published") {
      rows = rows.filter(v => v.published);
    }

    if (state.adminFilter === "draft") {
      rows = rows.filter(v => !v.published);
    }

    if (state.adminSearch) {
      rows = rows.filter(v =>
        (v.title || "").toLowerCase()
          .includes(state.adminSearch.toLowerCase())
      );
    }

    if ($("adminVideoCount")) {
      $("adminVideoCount").textContent =
        `${rows.length} video`;
    }

    box.innerHTML = `
      <div class="admin-tools">
        <input
          id="adminSearchInput"
          placeholder="Cari video admin..."
          value="${esc(state.adminSearch)}"
        >

        <select id="adminFilter">
          <option value="all">Semua video</option>
          <option value="published">Sudah tayang</option>
          <option value="draft">Draf</option>
        </select>
      </div>

      ${
        rows.length
          ? rows.map(v => {
              const cat =
                state.categories.find(c =>
                  c.id === v.category_id
                )?.name || "Tanpa kategori";

              return `
                <div class="admin-video-row">
                  <img
                    src="${esc(thumbUrl(v))}"
                    alt=""
                    onerror="this.style.display='none'"
                  >

                  <div>
                    <b>${esc(v.title)}</b>
                    <small>
                      ${esc(cat)} · ${fmt(v.views)} kali ditonton ·
                      ${v.published ? "Tayang" : "Draf"}
                    </small>
                  </div>

                  <div class="row-actions">
                    <button data-edit="${esc(v.id)}">
                      Edit
                    </button>

                    <button data-publish="${esc(v.id)}">
                      ${v.published ? "Jadikan draf" : "Terbitkan"}
                    </button>

                    <button
                      class="delete-btn"
                      data-delete="${esc(v.id)}"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              `;
            }).join("")
          : '<div class="muted">Video tidak ditemukan.</div>'
      }
    `;

    const search = $("adminSearchInput");

    search?.addEventListener("input", e => {
      state.adminSearch = e.target.value;
      const pos = e.target.selectionStart;

      renderAdminVideos();

      $("adminSearchInput")?.focus();
      $("adminSearchInput")?.setSelectionRange(pos, pos);
    });

    if ($("adminFilter")) {
      $("adminFilter").value = state.adminFilter;

      $("adminFilter").addEventListener("change", e => {
        state.adminFilter = e.target.value;
        renderAdminVideos();
      });
    }

    box.querySelectorAll("[data-edit]").forEach(b => {
      b.addEventListener("click", () =>
        editVideo(b.dataset.edit)
      );
    });

    box.querySelectorAll("[data-delete]").forEach(b => {
      b.addEventListener("click", () =>
        deleteVideo(b.dataset.delete)
      );
    });

    box.querySelectorAll("[data-publish]").forEach(b => {
      b.addEventListener("click", () =>
        togglePublish(b.dataset.publish)
      );
    });
  }

  async function togglePublish(id) {
    const video = state.adminVideos.find(v => v.id === id);

    if (!video || !state.admin) return;

    const next = !video.published;

    const { error } = await supabase
      .from("videos")
      .update({ published: next })
      .eq("id", id);

    if (error) {
      toast("Gagal mengubah status video.");
      return;
    }

    toast(next ? "Video berhasil diterbitkan." : "Video dijadikan draf.");

    await fetchAll();
    await refreshAdmin();
  }

  function editVideo(id) {
    const v = state.adminVideos.find(x => x.id === id);
    if (!v) return;

    state.editing = true;

    $("editingId").value = v.id;
    $("videoTitle").value = v.title;
    $("videoCaption").value = v.caption || "";
    $("videoDescription").value = v.description || "";
    $("videoCategory").value = v.category_id || "";

    $("videoFileHint").textContent =
      "Kosongkan jika tidak ingin mengganti video.";

    $("formTitle").textContent = "Edit video";
    $("publishBtn").textContent = "Simpan perubahan ↗";

    $("cancelEdit").classList.remove("hidden");

    $("videoForm").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function clearPreviewUrls() {
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl);
      state.previewUrl = null;
    }

    if (state.previewThumbUrl) {
      URL.revokeObjectURL(state.previewThumbUrl);
      state.previewThumbUrl = null;
    }
  }

  function resetEditor() {
    state.editing = false;

    clearPreviewUrls();

    $("videoForm")?.reset();

    if ($("editingId")) {
      $("editingId").value = "";
    }

    if ($("formTitle")) {
      $("formTitle").textContent = "Unggah video baru";
    }

    if ($("publishBtn")) {
      $("publishBtn").textContent = "Terbitkan video ↗";
    }

    if ($("videoFileHint")) {
      $("videoFileHint").textContent =
        "Pilih video dari perangkat. Saat edit, kosongkan jika tidak ingin mengganti.";
    }

    $("cancelEdit")?.classList.add("hidden");
    $("previewBox")?.classList.add("hidden");

    $("previewVideo")?.removeAttribute("src");
    $("previewImage")?.removeAttribute("src");

    setMessage("uploadMessage", "");
  }

  async function uploadFile(file, bucket) {
    const ext = (file.name.split(".").pop() || "bin")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    const path =
      `${state.user.id}/${crypto.randomUUID()}.${ext}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type || undefined
      });

    if (error) throw error;

    return path;
  }

  async function saveVideo(e) {
    e.preventDefault();

    if (!state.admin) return;

    const id = $("editingId").value;
    const title = $("videoTitle").value.trim();

    if (!title) return;

    const videoFile = $("videoFile").files[0];
    const thumbFile = $("thumbnailFile").files[0];

    if (!id && !videoFile) {
      setMessage(
        "uploadMessage",
        "Pilih file video terlebih dahulu."
      );
      return;
    }

    loader(true, "Sedang mengunggah video...");

    try {
      let video_path;
      let thumbnail_path;

      if (videoFile) {
        video_path = await uploadFile(videoFile, "videos");
      }

      if (thumbFile) {
        thumbnail_path = await uploadFile(
          thumbFile,
          "thumbnails"
        );
      }

      const existing = state.adminVideos.find(v => v.id === id);

      const payload = {
        title,
        caption: $("videoCaption").value.trim(),
        description: $("videoDescription").value.trim(),
        category_id: $("videoCategory").value || null,
        published: existing ? existing.published : true
      };

      if (video_path) payload.video_path = video_path;
      if (thumbnail_path) payload.thumbnail_path = thumbnail_path;

      let result;

      if (id) {
        result = await supabase
          .from("videos")
          .update(payload)
          .eq("id", id);
      } else {
        result = await supabase
          .from("videos")
          .insert({
            ...payload,
            video_path
          });
      }

      if (result.error) throw result.error;

      setMessage("uploadMessage", "Berhasil disimpan!", true);

      resetEditor();

      await fetchAll();
      await refreshAdmin();

      toast("Video berhasil disimpan.");

    } catch (err) {
      console.error(err);

      setMessage(
        "uploadMessage",
        "Gagal menyimpan: " +
        (err.message || "Periksa Storage dan kebijakan akses.")
      );

    } finally {
      loader(false);
    }
  }

  async function deleteVideo(id) {
    if (!state.admin) return;

    if (!confirm("Yakin ingin menghapus video ini?")) return;

    const { data: v } = await supabase
      .from("videos")
      .select("video_path,thumbnail_path")
      .eq("id", id)
      .single();

    const { error } = await supabase
      .from("videos")
      .delete()
      .eq("id", id);

    if (error) {
      toast("Gagal menghapus video.");
      return;
    }

    const paths = [];

    if (v?.video_path) {
      paths.push({
        bucket: "videos",
        path: v.video_path
      });
    }

    if (v?.thumbnail_path) {
      paths.push({
        bucket: "thumbnails",
        path: v.thumbnail_path
      });
    }

    for (const x of paths) {
      await supabase.storage
        .from(x.bucket)
        .remove([x.path]);
    }

    await fetchAll();
    await refreshAdmin();

    toast("Video berhasil dihapus.");
  }

  // =====================================
  // KATEGORI
  // =====================================

  async function loadAdminCategories() {
    const { data, error } = await supabase
      .from("categories")
      .select("id,name")
      .order("name");

    if (error) {
      toast("Gagal memuat kategori.");
      return;
    }

    state.categories = data || [];

    renderCategories();

    if (!$("adminCategoryList")) return;

    $("adminCategoryList").innerHTML =
      state.categories.map(c => `
        <div class="admin-category-row">
          <span>${esc(c.name)}</span>
          <button data-catdelete="${esc(c.id)}">
            Hapus
          </button>
        </div>
      `).join("") ||
      '<div class="muted">Belum ada kategori.</div>';

    $("adminCategoryList")
      .querySelectorAll("[data-catdelete]")
      .forEach(b => {
        b.addEventListener("click", async () => {
          if (!confirm("Yakin ingin menghapus kategori ini?")) return;

          const { error } = await supabase
            .from("categories")
            .delete()
            .eq("id", b.dataset.catdelete);

          if (error) {
            toast("Kategori gagal dihapus.");
            return;
          }

          await fetchAll();
          await refreshAdmin();

          toast("Kategori berhasil dihapus.");
        });
      });
  }

  async function addCategory(e) {
    e.preventDefault();

    if (!state.admin) return;

    const name = $("newCategory").value.trim();
    if (!name) return;

    const { error } = await supabase
      .from("categories")
      .insert({ name });

    if (error) {
      toast("Gagal menambahkan kategori.");
      return;
    }

    $("categoryForm").reset();

    await fetchAll();
    await refreshAdmin();

    toast("Kategori berhasil ditambahkan.");
  }

  // =====================================
  // STATISTIK ADMIN
  // =====================================

  async function loadStats() {
    const { data, error } = await supabase
      .from("videos")
      .select("id,title,views,published");

    if (error) return;

    const rows = data || [];

    const { count } = await supabase
      .from("comments")
      .select("*", {
        count: "exact",
        head: true
      });

    if ($("statVideos")) {
      $("statVideos").textContent = fmt(rows.length);
    }

    if ($("statViews")) {
      $("statViews").textContent = fmt(
        rows.reduce(
          (a, v) => a + Number(v.views || 0),
          0
        )
      );
    }

    if ($("statComments")) {
      $("statComments").textContent = fmt(count || 0);
    }

    if ($("topVideos")) {
      $("topVideos").innerHTML =
        [...rows]
          .sort((a, b) =>
            Number(b.views || 0) - Number(a.views || 0)
          )
          .slice(0, 8)
          .map(v => `
            <div class="top-video-row">
              <b>${esc(v.title)}</b>
              <span>${fmt(v.views)} kali ditonton</span>
            </div>
          `)
          .join("") ||
        '<div class="muted">Belum ada data.</div>';
    }
  }

  function showTab(tab) {
    ["manage", "categories", "stats"].forEach(t => {
      const el = $("tab" + t[0].toUpperCase() + t.slice(1));

      el?.classList.toggle("hidden", t !== tab);
    });

    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle(
        "active",
        b.dataset.tab === tab
      );
    });
  }

  // =====================================
  // PREVIEW VIDEO DAN THUMBNAIL
  // =====================================

  function preview() {
    const vf = $("videoFile")?.files[0];
    const tf = $("thumbnailFile")?.files[0];

    clearPreviewUrls();

    if (!vf && !tf) {
      $("previewBox")?.classList.add("hidden");
      toast("Pilih video atau thumbnail untuk pratinjau.");
      return;
    }

    $("previewBox")?.classList.remove("hidden");

    if (vf) {
      state.previewUrl = URL.createObjectURL(vf);

      $("previewVideo").src = state.previewUrl;
      $("previewVideo").classList.remove("hidden");
    } else {
      $("previewVideo")?.classList.add("hidden");
      $("previewVideo")?.removeAttribute("src");
    }

    if (tf) {
      state.previewThumbUrl = URL.createObjectURL(tf);

      $("previewImage").src = state.previewThumbUrl;
      $("previewImage").classList.remove("hidden");
    } else {
      $("previewImage")?.classList.add("hidden");
      $("previewImage")?.removeAttribute("src");
    }
  }

  // =====================================
  // INISIALISASI
  // =====================================

  async function init() {
    if (!ready()) return;

    await fetchAll();

    const { data } = await supabase.auth.getSession();

    await checkAdmin(data.session);

    supabase.auth.onAuthStateChange(
      (_event, session) => {
        setTimeout(() => checkAdmin(session), 0);
      }
    );
  }

  // =====================================
  // EVENT LISTENER
  // =====================================

  $("searchInput")?.addEventListener("input", () => {
    state.currentPage = 1;
    renderVideos();
  });

  $("sortSelect")?.addEventListener("change", () => {
    state.currentPage = 1;
    renderVideos();
  });

  $("clearFilters")?.addEventListener("click", () => {
    if ($("searchInput")) $("searchInput").value = "";
    if ($("sortSelect")) $("sortSelect").value = "newest";

    state.activeCategory = "all";
    state.showFavorites = false;
    state.currentPage = 1;

    if ($("showFavorites")) {
      $("showFavorites").textContent = "Lihat favorit →";
    }

    renderCategories();
    renderVideos();
  });

  $("showFavorites")?.addEventListener("click", () => {
    state.showFavorites = !state.showFavorites;
    state.currentPage = 1;

    $("showFavorites").textContent =
      state.showFavorites
        ? "Tampilkan semua video →"
        : "Lihat favorit →";

    document.querySelector("#library")
      ?.scrollIntoView({ behavior: "smooth" });

    renderVideos();
  });

  $("randomBtn")?.addEventListener("click", () => {
    if (state.videos.length) {
      const v = state.videos[
        Math.floor(Math.random() * state.videos.length)
      ];

      openVideo(v.id);
    } else {
      toast("Belum ada video.");
    }
  });

  $("themeToggle")?.addEventListener("click", () => {
    document.body.classList.toggle("light");

    localStorage.setItem(
      "bk3p_theme",
      document.body.classList.contains("light")
        ? "light"
        : "dark"
    );
  });

  if (localStorage.getItem("bk3p_theme") === "light") {
    document.body.classList.add("light");
  }

  $("adminOpen")?.addEventListener("click", openAdmin);

  $("closeVideo")?.addEventListener("click", closeVideo);

  $("videoModal")?.addEventListener("click", e => {
    if (e.target === $("videoModal")) closeVideo();
  });

  $("detailFavorite")?.addEventListener("click", () => {
    if (state.currentVideo) {
      toggleFavorite(state.currentVideo.id);
    }
  });

  $("closeLogin")?.addEventListener("click", closeLogin);
  $("closeAdmin")?.addEventListener("click", closeAdmin);

  $("loginForm")?.addEventListener("submit", login);
  $("videoForm")?.addEventListener("submit", saveVideo);

  $("cancelEdit")?.addEventListener("click", resetEditor);
  $("previewBtn")?.addEventListener("click", preview);
  $("addComment")?.addEventListener("click", addComment);

  $("categoryForm")?.addEventListener("submit", addCategory);

  document.querySelectorAll(".tab-btn").forEach(b => {
    b.addEventListener("click", () => {
      showTab(b.dataset.tab);
    });
  });

  // Tidak ada menu hamburger atau fitur game.

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;

    const topModal =
      state.modalStack[state.modalStack.length - 1];

    if (topModal) {
      hideModal(topModal);
    }
  });

  init();

})();
