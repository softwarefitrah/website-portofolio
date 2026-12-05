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

Salin satu blok `<article class="work-card reveal" data-cat="code"> ... </article>`
di dalam `#worksGrid`, lalu ubah isinya. Nilai `data-cat` yang tersedia:
`code`, `design`, `media`, `academic`.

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
