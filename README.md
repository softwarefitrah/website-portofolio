# Website Portofolio — Fitra

Website portofolio satu halaman (single-page) yang dibuat dengan **HTML, CSS, dan JavaScript murni** — tanpa framework, tanpa build tool. Cukup buka `index.html` di browser.

## Struktur folder

```
Web site PORTO/
├── index.html          # Seluruh isi halaman
├── css/
│   └── style.css       # Semua tampilan & warna
├── js/
│   └── main.js         # Menu mobile, filter karya, animasi, form
├── assets/
│   ├── favicon.svg     # Ikon tab browser
│   ├── cv.pdf          # (tambahkan sendiri) CV untuk tombol unduh
│   └── img/            # (tambahkan sendiri) foto & thumbnail karya
└── README.md
```

## Cara melihat website

1. Buka folder ini di File Explorer.
2. Klik dua kali `index.html` — website terbuka di browser.

> Untuk pengalaman terbaik saat edit, gunakan **VS Code** + ekstensi **Live Server**, lalu klik "Go Live".

## Bagian yang perlu Anda ganti

Cari komentar `<!-- GANTI ... -->` di `index.html`, lalu ubah:

| Bagian | Lokasi | Yang diganti |
|---|---|---|
| Nama & judul tab | `<title>` dan `<h1>` | "Fitra" → nama Anda |
| Foto profil | section `#about` | ganti `div.photo-placeholder` dengan `<img src="assets/img/foto.jpg" alt="Foto ...">` |
| Bio & fakta | section `#about` | teks deskripsi dan daftar `facts` |
| Karya | section `#works` | judul, deskripsi, tag, dan link tiap kartu |
| Kontak | section `#contact` | email, LinkedIn, GitHub, Instagram |
| Email form | `js/main.js` baris `const YOUR_EMAIL` | email tujuan form |
| CV | `assets/cv.pdf` | taruh file PDF CV Anda |

### Menambah karya baru

Bagian karya **sengaja dikosongkan** — tidak ada karya contoh/palsu.

Di dalam `#worksGrid` (file `index.html`) sudah tersedia **template kartu** yang dibungkus
komentar HTML. Cara memakainya:

1. Hapus tanda `<!--` dan `-->` di sekitar template tersebut.
2. Duplikat blok `<article class="work-card reveal" data-cat="code"> ... </article>`
   untuk setiap karya baru.
3. Ubah judul, deskripsi, tag, dan link.
4. Nilai `data-cat` yang tersedia: `code`, `design`, `media`, `academic`.

Saat karya pertama ditambahkan, filter dan pesan "Karya sedang disiapkan" otomatis
menyesuaikan (diatur oleh `js/main.js`).

> Butuh section "Karya Unggulan"? Template aslinya ada di riwayat Git, commit `c22e376`.

### Menambah pencapaian

Bagian **Pencapaian** juga sengaja dikosongkan. Di `#credentials` (`index.html`)
tersedia template `<ul class="timeline">` dan `<figure class="testimonial">` yang
dibungkus komentar HTML.

1. Hapus `<!--` dan `-->` di sekitar template.
2. Duplikat `<li>` untuk setiap pengalaman/sertifikat/prestasi.
3. Testimoni opsional — hapus bagian `figure` jika tidak digunakan.

Saat bagian pencapaian masih kosong, tampilannya otomatis satu kolom penuh.

### Mengganti warna

Buka `css/style.css`, ubah variabel di bagian `:root`:

```css
--accent: #0e7c66;       /* warna utama */
--accent-soft: #e3f2ee;  /* warna latar lembut */
--bg: #fbfaf7;           /* latar halaman */
```

## Upload ke GitHub (pertama kali)

```bash
git add .
git commit -m "Website portofolio pertama"
git branch -M main
git remote add origin https://github.com/softwarefitrah/NAMA-REPO.git
git push -u origin main
```

## Publikasi gratis (GitHub Pages)

1. Buka repo di GitHub → **Settings** → **Pages**.
2. Bagian *Source* pilih **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)` → **Save**.
4. Tunggu 1–2 menit, website aktif di:
   `https://softwarefitrah.github.io/NAMA-REPO/`

## Alur update setelah perubahan

```bash
git add .
git commit -m "Update: jelaskan perubahan"
git push
```

Website di GitHub Pages otomatis diperbarui dalam ~1 menit.

## Checklist sebelum dibagikan

- [ ] Ganti semua teks contoh ("Fitra", "email@contoh.com", dll.)
- [ ] Tambahkan foto profil & thumbnail karya asli
- [ ] Buat file `cv.pdf`
- [ ] Cek tampilan di HP (lebar 375px)
- [ ] Kompres gambar ke format WebP (max ~200 KB)

## Keamanan

- **2FA GitHub wajib aktif** di https://github.com/settings/security — ini perlindungan terpenting.
- Website ini statis (tanpa server/database), sehingga celah seperti SQL injection atau remote code execution tidak berlaku.
- `Content-Security-Policy` dan `Referrer-Policy` dipasang lewat `<meta>` karena GitHub Pages tidak mendukung header HTTP custom.
- File `/.well-known/security.txt` berisi kontak untuk melaporkan celah keamanan.
- Saat mengisi email asli di bagian kontak, pertimbangkan memakai **Formspree** agar alamat email tidak mudah dipanen bot spam.
- Jangan pernah menyimpan token/API key/password di dalam folder ini (semua file terlihat publik).
- Folder proyek sebaiknya disimpan di luar OneDrive agar sinkronisasi tidak merusak folder `.git`.

