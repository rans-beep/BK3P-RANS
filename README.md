# BK3P JIRRR — Futuristic Video Space

Website galeri video publik dengan dashboard admin khusus. Frontend statis cocok untuk GitHub Pages; autentikasi, database, dan file video menggunakan Supabase.

## Fitur
- Pengunjung tidak perlu login: melihat video yang dipublikasikan, memutar video, caption, deskripsi, dan komentar.
- Hanya admin yang di-allowlist dapat upload, edit, publish, hapus video, thumbnail, kategori, dan komentar.
- Grid video, pencarian judul/caption/deskripsi, kategori, urut terbaru/populer, bookmark favorit, surprise me.
- Riwayat tontonan dan favorit disimpan lokal di browser pengunjung.
- Statistik penayangan dan panel admin.
- Preview file video/thumbnail sebelum publish.
- Dark/light mode.
- Responsive untuk HP dan desktop.

## A. Siapkan Supabase
1. Buat project di https://supabase.com/.
2. Buka SQL Editor, buat query baru, salin seluruh isi `supabase/schema.sql`, lalu Run.
3. Buka Project Settings > API. Salin Project URL dan anon/public key (atau publishable key).
4. Edit `config.js`:
   - `SUPABASE_URL`: Project URL.
   - `SUPABASE_ANON_KEY`: anon/public key atau publishable key.
   - Jangan pernah gunakan `service_role` / secret key di browser atau GitHub.
5. Di Supabase > Authentication > Providers, pastikan Email provider aktif.
6. Di Authentication > Settings, matikan public sign-ups (Disable signups) agar pengunjung tidak dapat membuat akun sendiri.
7. Di Authentication > Users, pilih Add user / Create new user, buat akun admin dengan email dan password yang kuat.
8. Salin UUID user tersebut. Buka SQL Editor dan jalankan:
   ```sql
   insert into public.admins (user_id)
   values ('UUID-USER-ADMIN-DARI-AUTH-USERS');
   ```
   Jangan masukkan akun pengunjung ke tabel `admins`. Tidak ada halaman registrasi di website.
9. Pastikan email admin terverifikasi bila project mewajibkan verifikasi email.

## B. Deploy ke GitHub Pages
1. Buat repository GitHub baru. Untuk GitHub Pages Free, gunakan repository Public.
2. Upload seluruh isi folder ini (bukan folder pembungkusnya): `index.html`, `style.css`, `config.js`, `app.js`, `README.md`, dan folder `supabase/`.
3. Buka Settings > Pages.
4. Build and deployment: Deploy from a branch; Branch `main`; Folder `/ (root)`, lalu Save.
5. Tunggu deployment selesai. URL biasanya `https://USERNAME.github.io/NAMA-REPO/`.

## C. Uji sebelum dibagikan
- Buka URL publik di jendela incognito: halaman video harus bisa dibuka tanpa login.
- Coba login dengan email admin: dashboard harus muncul.
- Coba akun non-admin: meskipun autentikasi berhasil, dashboard dan operasi admin tetap ditolak.
- Upload satu video MP4 kecil dan thumbnail, publish, lalu cek dari jendela incognito.
- Pastikan pengunjung dapat membaca komentar tetapi tidak melihat kontrol untuk menambah komentar.

## Keamanan penting
- Keamanan tidak bergantung pada menyembunyikan tombol di UI. Semua izin database dan Storage ditegakkan oleh Supabase Row Level Security (RLS) dan Storage policies.
- `admins` adalah allowlist berbasis `auth.users.id`. Client tidak diberi policy insert/update/delete untuk tabel admins.
- Komentar dapat dibaca publik, tetapi insert/update/delete hanya admin.
- Video/thumbnail pada bucket publik dapat ditonton publik; upload/update/delete hanya admin.
- Anon/publishable key memang boleh berada di frontend jika RLS dikonfigurasi benar. `service_role` key tidak boleh dipublikasikan.
- Matikan sign-up publik dan buat akun admin secara manual dari dashboard Supabase.
- URL file video publik bisa dibagikan; ini sesuai tujuan galeri publik. Jangan unggah materi privat/sensitif.
- Hitungan view memakai RPC publik sederhana; angka dapat dimanipulasi lewat request otomatis dan bukan metrik analitik anti-fraud.
- Riwayat dan bookmark disimpan di localStorage perangkat/browser masing-masing, bukan disinkronkan antar perangkat.
- Batas upload bucket video di schema adalah 500 MiB. Untuk file sangat besar atau jaringan tidak stabil, implementasikan resumable/TUS upload. Periksa juga batas project Supabase dan bandwidth/egress plan.

## Catatan implementasi
- Website memakai Supabase JS v2 dari CDN dan Google Fonts dari CDN, sehingga memerlukan internet.
- File upload memakai bucket `videos` dan `thumbnails`.
- Video MP4 H.264/AAC paling kompatibel lintas browser.
- Saat menghapus video, aplikasi juga mencoba menghapus objek Storage setelah record database dihapus.
- Sebelum produksi, lakukan pengujian policy pada project Supabase sendiri. Jangan menonaktifkan RLS untuk mengatasi error.

## Struktur
```
index.html
style.css
config.js
app.js
README.md
supabase/
  schema.sql
```
