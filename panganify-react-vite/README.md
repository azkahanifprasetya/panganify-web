# Panganify V4.2 — Landing Page Statis + Bagan Organisasi

React + Vite. Desain premium V4 dipertahankan dengan kartu foto studio setengah badan untuk 7 anggota, berurutan Mentor, Supervisor, CEO, CMO, CFO, CTO, COO. Bagan bertingkat: Mentor dan Supervisor sejajar, CEO di tengah, serta CMO, CFO, CTO, COO sebagai tim di bawah CEO. Pada layar lebar keempat jabatan dihubungkan dengan garis; pada layar kecil kartu tampil dalam grid responsif dengan label hubungan yang tetap jelas. Tidak ada login, dashboard, backend, API, atau database. Konten dibaca langsung dari file lokal.

## Menjalankan
Gunakan Node.js 22.13 atau lebih baru. Buka folder yang berisi package.json lalu jalankan:

```sh
npm install
npm run dev
```

Buka alamat Local dari terminal. Build: `npm run build`. Preview build lokal: `npm run preview`.

## Edit konten
- Nama, jabatan, foto pengurus dan fitur: `src/data.js`.
- Profil, visi, misi, FAQ, logo, teks utama: `src/contentDefaults.js`.
- Simpan foto di `public/team/`, lalu isi properti `photo` misalnya `/team/ceo.webp`.
- CSS: `src/styles.css`.

## Upgrade dari V4.1
Cadangkan project lama. Ganti src/components/Team.jsx dan src/styles.css; foto studio dan data dari V4.1 tetap sama.

## Upgrade dari V4
Cadangkan project. Salin folder public/team, kemudian ganti src/data.js, src/components/Team.jsx, src/styles.css, package.json, dan README.md. Tidak perlu mengaktifkan admin atau backend.

## Upgrade dari V3/V3.1
Cadangkan project lama (terutama public, data.js, storage/content.json dan .env secara privat). Data yang sebelumnya disimpan melalui admin tidak otomatis dipindahkan ke versi statis; salin konten publik yang ingin dipertahankan secara manual. Jangan salin data akun atau cookie.
Hentikan kedua terminal. Ganti folder src lama dengan src dari paket ini (jangan sekadar merge). Ganti package.json, vite.config.js dan README.md. Hapus folder server, railway.toml, README-ADMIN.md, PANDUAN-UPDATE.txt, dan .env.example lama jika ada. Setelah backup aman, keluarkan .env dan storage dari project aktif. Pertahankan .git, aset public yang telah diubah, serta aturan .gitignore untuk rahasia. Jalankan npm install lalu npm run dev; hanya satu terminal.

## Hosting
Gunakan hasil build `dist` di hosting statis. Jika menggunakan service backend lama, ubah konfigurasi hosting agar tidak lagi menjalankan npm start dari V3. Nonaktifkan service backend lama setelah versi statis berhasil diakses; hapus variabel admin yang tidak diperlukan dan cadangkan data volume sebelum menghapusnya. Jangan mengubah aplikasi asli panganify.web.app.

## Foto tim
Foto tim sudah diproses dari foto referensi yang diberikan menggunakan AI, dengan latar studio abu-abu netral dan framing setengah badan. Foto dikompresi menjadi WebP agar ringan. Periksa kembali kesesuaian wajah, pose, dan atribut pakaian sebelum publikasi.

Data anggota ditentukan oleh array `team` di `src/data.js`; kelompok dan urutan bagan ditentukan di `src/components/Team.jsx`. Setiap anggota memiliki satu foto dalam `public/team/`:
- mentor.webp — Mentor
- supervisor.webp — Supervisor
- ceo.webp — CEO
- cmo.webp — CMO
- cfo.webp — CFO
- cto.webp — CTO
- coo.webp — COO
