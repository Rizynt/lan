# Product Requirements Document (PRD)
## Website Edukasi Sejarah Indonesia: “Diplomasi dan Revolusi Fisik”

---

## 1. Ringkasan Eksekutif

**Diplomasi dan Revolusi Fisik** adalah website edukasi sejarah Indonesia berbasis web statis-interaktif (HTML, CSS, dan JavaScript) yang dirancang untuk membantu siswa-siswi SMA serta guru memahami perjuangan mempertahankan kemerdekaan Indonesia pasca-Proklamasi 1945. Website ini menggabungkan narasi sejarah yang akurat dan mudah dipahami dengan penyajian visual modern bertema hitam, cokelat, dan kuning, dilengkapi timeline interaktif, galeri dengan lightbox, serta animasi gulir (*scroll effect*) yang ringan.

---

## 2. Informasi Proyek

| Aspek | Keterangan |
| :--- | :--- |
| **Nama Produk** | Diplomasi dan Revolusi Fisik |
| **Target Pengguna** | Siswa/siswi SMA dan guru sejarah |
| **Jenis Website** | Dinamis di sisi klien (interaktif dengan JavaScript, tanpa backend) |
| **Teknologi Utama** | HTML5 semantik, CSS3 (Flexbox, Grid, Media Queries), Vanilla JavaScript |
| **Bahasa Konten** | Bahasa Indonesia formal yang disederhanakan agar mudah dipahami siswa SMA |
| **Tujuan Utama** | Menarik minat pembaca untuk menjelajahi materi dan memahami peran diplomasi serta revolusi fisik dalam mempertahankan kemerdekaan Indonesia |
| **Pembuat** | Zharif Asyam Ghani |
| **Lokasi Pembuat** | Semarang, Jawa Tengah (Ungaran, Kabupaten Semarang pada bagian detail kontak) |
| **Tahun Pembuatan** | 2026 |

---

## 3. Ruang Lingkup dan Batasan

### 3.1 Termasuk dalam Ruang Lingkup
- Penyajian materi edukasi sejarah periode 1945–1949 secara runtut dalam bentuk timeline interaktif.
- Lima halaman utama yang terhubung melalui navigasi bawah (*bottom navigation bar*).
- Fitur interaktif sisi klien: animasi *scroll reveal*, penanda menu aktif, modal *lightbox* pada galeri, dan validasi formulir kontak.
- Desain responsif untuk perangkat ponsel, tablet, dan desktop.

### 3.2 Batasan Proyek (Out of Scope)
- **Akurasi Sumber**: Dilarang memasukkan informasi atau klaim sejarah yang tidak didukung sumber sejarah Indonesia yang kredibel (seperti buku teks sejarah resmi Kemendikbudristek, arsip nasional, atau literatur sejarah yang terverifikasi).
- **Tanpa Fitur Backend/Komersial**: Tidak membuat fitur login, registrasi akun, basis data (*database*), penyimpanan server-side, ataupun fitur e-commerce.
- **Keterbacaan Bahasa**: Seluruh materi wajib menggunakan Bahasa Indonesia formal yang disederhanakan dan jelas untuk tingkat SMA.

---

## 4. Sistem Desain dan Tema Visual

### 4.1 Palet Warna (Hitam, Cokelat, Kuning Modern)
| Peran Warna | Contoh Kode Hex | Penggunaan |
| :--- | :--- | :--- |
| **Hitam Utama (Background)** | `#0F0D0B` | Latar belakang utama halaman dan overlay gelap gambar |
| **Hitam Sekunder (Permukaan)** | `#1A1613` | Latar belakang kartu materi, kotak timeline, dan navigasi bawah |
| **Cokelat Tua** | `#3E2723` | Garis batas kartu (*border*), gradasi latar, elemen pemisah |
| **Cokelat Hangat** | `#6D4C41` | Aksen sekunder, latar belakang badge periode/tahun |
| **Kuning Aksen Utama** | `#F5B700` | Menu aktif di navigasi bawah, titik timeline, tombol CTA utama, highlight kata kunci |
| **Kuning Hover / Terang** | `#FFD54F` | Status *hover* tombol/tautan dan sorotan judul penting |
| **Teks Utama** | `#F5F0E6` | Teks isi materi dan judul pada latar gelap (kontras tinggi) |
| **Teks Sekunder** | `#C7BEB3` | Caption gambar, subjudul, dan teks pendukung |

### 4.2 Tipografi
- **Judul & Display (Serif/Display)**: Font bernuansa sejarah modern yang tegas dan elegan (contoh: `Playfair Display` atau `Merriweather`, fallback `Georgia, serif`). Digunakan pada judul halaman (`h1`), judul peristiwa timeline (`h2`, `h3`), dan kutipan sejarah.
- **Isi Materi (Sans-Serif)**: Font bersih dengan tingkat keterbacaan tinggi di layar (contoh: `Plus Jakarta Sans` atau `Inter`, fallback `system-ui, sans-serif`). Digunakan pada paragraf materi, caption, label navigasi, dan formulir.

### 4.3 Komponen Visual dan Animasi
- **Kartu Materi**: Latar gelap/cokelat tua dengan sudut membulat lembut, border tipis cokelat, dan garis aksen kuning saat di-*hover*.
- **Garis Timeline**: Garis vertikal/terstruktur berwarna cokelat dengan penanda (*node*) berwarna kuning yang aktif/menyala bertahap saat di-scroll.
- **Overlay Gambar**: Gambar latar dan banner menggunakan overlay gelap (`linear-gradient`) agar teks di atasnya tetap jelas terbaca.
- **Animasi**: Efek *fade-in*, *slide-up*, dan *hover* halus menggunakan CSS Transitions dan JavaScript `IntersectionObserver`. Animasi ringan, tidak berlebihan, dan menghormati preferensi aksesibilitas `prefers-reduced-motion`.

### 4.4 Responsivitas
- **Ponsel** (`< 640px`): Tata letak 1 kolom, ukuran font judul menyesuaikan layar kecil, navigasi bawah kompak dengan ikon/label ringkas agar tidak meluber.
- **Tablet** (`640px – 1024px`): Grid galeri 2 kolom, tata letak kartu adaptif.
- **Desktop** (`> 1024px`): Kontainer terpusat maksimal `1140px–1200px`, grid galeri 3–4 kolom, timeline dua sisi atau terstruktur lebar.

---

## 5. Navigasi dan Tata Letak Global

### 5.1 Navigasi Bawah (*Bottom Sidebar / Bottom Navigation Bar*)
- **Posisi**: Menempel tetap (*fixed*) di bagian bawah layar (`bottom: 0`), **bukan** di sisi kiri atau kanan.
- **Visibilitas**: Tetap terlihat saat pengguna melakukan scroll di seluruh halaman.
- **Item Menu**:
  1. **Beranda** (`index.html`)
  2. **Diplomasi** (`diplomasi.html`)
  3. **Revolusi Fisik** (`revolusi-fisik.html`)
  4. **Galeri** (`galeri.html`)
  5. **Kontak** (`kontak.html`)
- **Indikator Aktif**: Halaman yang sedang dibuka wajib ditandai dengan warna **kuning** (`#F5B700`) pada ikon/teks dan/atau indikator garis aktif.
- **Ruang Aman Konten**: Seluruh halaman wajib memiliki `padding-bottom` yang memadai (misalnya `90px–110px`) pada elemen `<main>` atau `<footer>` agar konten dan footer paling bawah tidak pernah tertutup oleh navigasi bawah.

### 5.2 Footer Global
Setiap halaman memiliki `<footer>` yang konsisten berisi:
- Nama pembuat: **Zharif Asyam Ghani**
- Lokasi: **Semarang, Jawa Tengah**
- Tahun pembuatan: **2026**
- Keterangan singkat hak cipta/edukasi website.

---

## 6. Spesifikasi Detail Per Halaman

### 6.1 Halaman Beranda (`index.html`)
- **Hero / Header**:
  - Menampilkan judul utama website: **“Diplomasi dan Revolusi Fisik”**.
  - Subjudul ringkas yang mengajak siswa dan guru menjelajahi sejarah mempertahankan kemerdekaan Indonesia.
  - Gambar hero bertema perjuangan kemerdekaan dengan overlay gelap.
- **Pengantar Singkat & Navigasi Cepat**:
  - Ringkasan singkat mengenai dua jalur perjuangan mempertahankan kemerdekaan Indonesia: jalur diplomasi (perundingan) dan revolusi fisik (perjuangan bersenjata).
  - Dua tombol CTA menonjol dengan aksen kuning:
    - Tombol menuju halaman **Diplomasi** (`diplomasi.html`).
    - Tombol menuju halaman **Revolusi Fisik** (`revolusi-fisik.html`).
- **Profil Pembuat**:
  - Kartu profil menampilkan:
    - **Nama**: Zharif Asyam Ghani
    - **Foto Profil**: Foto pembuat (dengan `alt` text yang jelas)
    - **Sekolah/Institusi**: *[Diisi nama sekolah/institusi pembuat]*
    - **Lokasi**: Semarang, Jawa Tengah
    - **Deskripsi Singkat**: Perkenalan singkat pembuat dan tujuan pembuatan website edukasi ini.
- **Pratinjau Timeline Sejarah**:
  - Ringkasan visual 4–5 tonggak peristiwa penting (1945–1949) yang mengarahkan pembaca untuk membaca detail lengkapnya di halaman Diplomasi dan Revolusi Fisik.

---

### 6.2 Halaman Diplomasi (`diplomasi.html`)
- **Pengantar Materi Diplomasi**:
  - **Pengertian**: Penjelasan mengenai arti diplomasi dalam konteks perjuangan mempertahankan kemerdekaan Indonesia (1945–1949).
  - **Latar Belakang & Tujuan**: Mengapa Indonesia menempuh jalur perundingan dan tujuan yang ingin dicapai (pengakuan kedaulatan secara *de facto* dan *de jure*, menghentikan agresi militer, memperoleh dukungan internasional).
  - **Peran Tokoh**: Gambaran peran tokoh-tokoh kunci diplomasi Indonesia (seperti Soekarno, Mohammad Hatta, Sutan Sjahrir, Agus Salim, Amir Sjarifuddin, Mohammad Roem, dan lainnya).
  - **Hasil, Dampak, Kelebihan, dan Kekurangan**: Ringkasan objektif mengenai efektivitas jalur diplomasi (kelebihan: menekan korban jiwa, membangun simpati dunia dan PBB; kekurangan: wilayah RI sempat menyempit akibat garis demarkasi dan ketidakpuasan sebagian pihak).
- **Timeline Detail dan Runtut**:
  Materi disusun secara kronologis dalam timeline interaktif yang mencakup **7 peristiwa utama**:
  1. **Proklamasi Kemerdekaan 1945** (17 Agustus 1945)
  2. **Perundingan Linggarjati** (1946–1947)
  3. **Perjanjian Renville** (1948)
  4. **Agresi Militer Belanda I dan II** (1947 dan 1948)
  5. **Perjanjian Roem–Royen** (1949)
  6. **Konferensi Meja Bundar (KMB)** (1949)
  7. **Pengakuan Kedaulatan Indonesia** (27 Desember 1949)
- **Struktur Wajib Setiap Item Peristiwa**:
  Setiap peristiwa pada timeline wajib memuat elemen terstruktur berikut:
  - Tahun / tanggal pelaksanaan
  - Latar belakang peristiwa
  - Jalannya peristiwa secara singkat dan runtut
  - Isi pokok perjanjian *(khusus peristiwa perundingan/perjanjian)*
  - Tokoh-tokoh yang terlibat (pihak Indonesia maupun Belanda/internasional)
  - Hasil peristiwa
  - Dampak bagi perjuangan kemerdekaan Indonesia

---

### 6.3 Halaman Revolusi Fisik (`revolusi-fisik.html`)
- **Pengantar Revolusi Fisik**:
  - **Pengertian Revolusi Fisik**: Penjelasan perjuangan bersenjata dan perlawanan rakyat secara langsung untuk mempertahankan kemerdekaan Indonesia dari upaya penjajahan kembali oleh Sekutu/NICA-Belanda.
  - **Perbedaan Diplomasi dan Revolusi Fisik**: Tabel atau kartu perbandingan yang jelas (metode, tokoh/pelaku, kelebihan, risiko, dan bagaimana keduanya saling melengkapi).
- **Fokus Utama: Peristiwa Bandung Lautan Api**:
  - Penjelasan kunci bahwa peristiwa **Bandung Lautan Api terjadi pada 24 Maret 1946** sebagai upaya strategis Tentara Republik Indonesia (TRI) dan rakyat untuk **mencegah wilayah Bandung Selatan digunakan sebagai markas atau basis strategis pasukan Sekutu dan NICA**.
- **Timeline Detail dan Runtut Bandung Lautan Api**:
  Disusun secara kronologis mencakup:
  - **Latar Belakang & Penyebab**: Kedatangan pasukan Sekutu (Brigade MacDonald) dan NICA ke Bandung, pembagian wilayah Bandung Utara dan Selatan, serta ultimatum Sekutu agar TRI dan rakyat mengosongkan Bandung Selatan.
  - **Kronologi Peristiwa**: Rangkaian kejadian sebelum, saat hari-H (24 Maret 1946), proses evakuasi warga, hingga pembakaran bangunan strategis dan gedung-gedung penting oleh pejuang serta rakyat.
  - **Alasan Bandung Dibakar**: Penjelasan taktik bumi hangus agar infrastruktur tidak dimanfaatkan Sekutu/NICA.
  - **Tokoh yang Terlibat**: Seperti Kolonel A.H. Nasution, Mohammad Toha, Mohammad Ramdan, Mayor Rukana, dan pejuang/rakyat Bandung.
  - **Dampak Peristiwa**: Dampak militer, sosial, pengungsian warga, dan lahirnya lagu perjuangan *Halo, Halo Bandung*.
  - **Nilai Sejarah dan Pelajaran**: Semangat rela berkorban, persatuan rakyat dan tentara, strategi pertahanan, serta keteladanan bagi generasi muda saat ini.

---

### 6.4 Halaman Galeri (`galeri.html`)
- **Konten Visual Sejarah**:
  Menampilkan koleksi foto atau ilustrasi sejarah (dengan sumber/atribusi yang jelas dan bebas pelanggaran hak cipta atau aset edukasi terverifikasi) untuk topik:
  - Proklamasi Kemerdekaan 1945
  - Perundingan Linggarjati
  - Perjanjian Renville
  - Konferensi Meja Bundar (KMB)
  - Peristiwa Bandung Lautan Api
  - Tokoh-tokoh sejarah diplomasi dan revolusi fisik
  - Peta wilayah/perubahan batas wilayah Indonesia (Linggarjati, Garis Van Mook/Renville, RIS)
  - Monumen peringatan (misalnya Monumen Bandung Lautan Api, Tugu Proklamasi)
- **Tata Letak & Interaksi**:
  - Grid responsif (1 kolom di ponsel, 2 kolom di tablet, 3–4 kolom di desktop).
  - Setiap item gambar wajib memiliki **caption singkat** yang informatif.
  - Setiap tag `<img>` wajib memiliki **`alt` text** yang deskriptif untuk aksesibilitas.
  - **Efek Hover**: Zoom halus pada gambar serta tampilan overlay/aksen kuning.
  - **Lightbox Interaktif**: Saat gambar diklik, tampilkan modal layar penuh dengan gambar diperbesar, judul/caption lengkap, tombol tutup (`×`), klik area gelap untuk menutup, tombol `Escape` keyboard, serta navigasi gambar sebelumnya/berikutnya (opsional sebagai nilai tambah).

---

### 6.5 Halaman Kontak (`kontak.html`)
- **Profil Pembuat**:
  - **Nama**: Zharif Asyam Ghani
  - **Lokasi**: Ungaran, Semarang, Jawa Tengah
  - **Deskripsi Singkat**: Informasi singkat mengenai pembuat website, latar belakang pembuatan proyek edukasi sejarah, serta ajakan bagi siswa dan guru untuk memberi masukan atau pertanyaan terkait materi.
- **Formulir Kontak**:
  - Field input wajib:
    1. **Nama** (teks, wajib diisi)
    2. **Email** (email, wajib diisi dengan format valid)
    3. **Subjek** (teks, wajib diisi)
    4. **Pesan** (textarea, wajib diisi)
  - Tombol kirim dengan gaya aksen kuning.
- **Validasi JavaScript**:
  - Memeriksa kelengkapan seluruh field dan format email yang valid sebelum pengiriman.
  - Jika ada data kosong atau format email salah: tampilkan **pesan error** yang jelas di samping/bawah field terkait atau di area notifikasi formulir.
  - Jika seluruh data valid: tampilkan **pesan sukses** konfirmasi bahwa pesan telah berhasil dikirim (simulasi sisi klien tanpa reload halaman) dan bersihkan isi formulir.

---

## 7. Kebutuhan Teknis dan Arsitektur File

### 7.1 Struktur Direktori Proyek
```text
/
├── index.html              # Halaman Beranda
├── diplomasi.html          # Halaman Materi Diplomasi
├── revolusi-fisik.html     # Halaman Materi Revolusi Fisik & Bandung Lautan Api
├── galeri.html             # Halaman Galeri Sejarah + Lightbox
├── kontak.html             # Halaman Profil & Formulir Kontak
├── css/
│   ├── style.css           # Variabel warna, tipografi, layout global, navigasi bawah, footer
│   ├── components.css      # Kartu materi, timeline, tombol, modal lightbox, form
│   └── responsive.css      # Media queries ponsel, tablet, desktop
├── js/
│   ├── main.js             # Inisialisasi global, penanda menu aktif, scroll animation
│   ├── lightbox.js         # Logika modal lightbox pada halaman galeri
│   └── contact.js          # Logika validasi dan feedback formulir kontak
└── assets/
    └── images/             # Aset gambar sejarah teroptimasi (WebP/JPEG/PNG) & foto profil
```

### 7.2 Standar Kode dan Performa
- **HTML Semantik**: Menggunakan `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, dan `<footer>` secara tepat.
- **CSS Terstruktur**: Menggunakan CSS Custom Properties (`:root`) untuk konsistensi warna hitam, cokelat, dan kuning.
- **JavaScript Modular & Bersih**: Tidak ada error atau warning pada Developer Console di seluruh halaman. Memastikan event listener hanya dijalankan pada elemen yang ada di halaman aktif (mencegah `null` reference error).
- **Optimasi Gambar**:
  - Kompresi ukuran file gambar (disarankan format `.webp` atau `.jpg` terkompresi) agar loading tetap cepat.
  - Gunakan atribut `loading="lazy"` untuk gambar di bawah *fold* (terutama di galeri dan timeline panjang).

---

## 8. Kriteria Selesai (Acceptance Criteria)

Website dinyatakan selesai dan memenuhi syarat apabila seluruh poin berikut terpenuhi:

1. **Navigasi Bawah Berfungsi**: Semua 5 halaman dapat diakses lewat menu navigasi di bagian bawah layar, tetap terlihat saat di-scroll, konten tidak tertutup menu bawah, dan halaman aktif ditandai warna kuning.
2. **Kelengkapan Materi Diplomasi**: Definisi, latar belakang, tujuan, peran tokoh, hasil, dampak, kelebihan, kekurangan, serta seluruh 7 peristiwa timeline dijelaskan secara akurat, runtut, dan detail (tahun, latar belakang, jalannya peristiwa, isi perjanjian, tokoh, hasil, dampak).
3. **Kelengkapan Materi Revolusi Fisik**: Definisi, perbedaan dengan diplomasi, dan timeline Bandung Lautan Api (24 Maret 1946) lengkap mencakup alasan pembakaran, tokoh, kronologi, dampak, nilai sejarah, dan pelajaran.
4. **Galeri dan Lightbox Berfungsi**: Grid gambar responsif, semua gambar memiliki `alt` text dan caption singkat, efek hover berjalan halus, serta lightbox dapat dibuka dan ditutup dengan baik.
5. **Formulir Kontak Valid**: Validasi JavaScript menampilkan pesan error saat input belum lengkap/salah format dan menampilkan pesan sukses saat valid.
6. **Animasi Scroll Berjalan Halus**: Teks, judul, gambar, kartu materi, dan item timeline muncul bertahap saat di-scroll tanpa mengganggu keterbacaan.
7. **Konsistensi Desain & Responsivitas**: Tema hitam, cokelat, dan kuning konsisten di seluruh halaman; tampilan rapi di ponsel, tablet, dan desktop.
8. **Profil & Footer Lengkap**: Profil Zharif Asyam Ghani (Semarang / Ungaran, Jawa Tengah) tampil sesuai spesifikasi di Beranda dan Kontak; Footer di semua halaman mencantumkan nama pembuat, lokasi, dan tahun pembuatan.
9. **Kualitas Teknis**: HTML semantik valid, gambar teroptimasi, dan tidak ada error JavaScript di console browser.
