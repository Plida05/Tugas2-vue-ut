# Aplikasi Stok dan Tracking Bahan Ajar UT (Tugas Praktik 2 STSI4209)

Proyek ini merupakan implementasi dari Tugas Praktik 2 STSI4209, yang berfokus pada penerapan konsep-konsep Javascript Framework Vue.js.

> [cite_start]**Tujuan Utama:** [cite: 4]
> Mahasiswa mampu mengimplementasikan konsep sistem perorganisasian kode Javascript Framework Vue.js untuk membangun antarmuka dan alur interaktif dari aplikasi pemesanan bahan ajar SITTA untuk sistem kebutuhan proses pemesanan dan distribusi bahan ajar di UT.

## 🚀 Deskripsi Tugas

[cite_start]Aplikasi ini adalah website sederhana yang dibuat untuk memenuhi kebutuhan pemesanan Bahan Ajar di Universitas Terbuka[cite: 12]. [cite_start]Aplikasi ini seluruhnya dibangun menggunakan Vue.js [cite: 13] dan tidak terhubung ke database. [cite_start]Semua data yang digunakan bersifat *dummy* dan bersumber dari file `.js`[cite: 13, 83].

## 💻 Teknologi yang Digunakan

* [cite_start]**Vue.js** (Framework utama) [cite: 2, 4, 13]
* HTML5
* [cite_start]CSS3 (Opsional) 
* JavaScript

## ✨ Fitur Utama

[cite_start]Aplikasi ini terdiri dari dua halaman utama yang wajib dikembangkan[cite: 14, 73, 75]:

### [cite_start]1. Halaman Stok Bahan Ajar [cite: 15]

[cite_start]Halaman ini menampilkan daftar stok bahan ajar untuk seluruh UT daerah[cite: 16].

* [cite_start]**Menampilkan Daftar Stok** [cite: 17] dengan kolom:
    * [cite_start]Kode Mata Kuliah/Nama Mata Kuliah [cite: 19]
    * [cite_start]Kategori Mata Kuliah [cite: 21]
    * [cite_start]UT-Daerah [cite: 22]
    * [cite_start]Lokasi Rak [cite: 24]
    * [cite_start]Jumlah Stok [cite: 26]
    * [cite_start]Jumlah Stok Safety [cite: 28]
    * [cite_start]Status [cite: 30]
    * [cite_start]Catatan [cite: 31]
* **Fitur CRUD**:
    * [cite_start]Terdapat fitur untuk **mengedit** stok data bahan ajar[cite: 33].
    * [cite_start]Terdapat fitur untuk **menambahkan data** bahan ajar baru melalui formulir dengan validasi sederhana[cite: 47].
* **Fitur Filter & Sort**:
    * [cite_start]Filter data stok [cite: 34] berdasarkan:
        * [cite_start]'UT-Daerah' [cite: 36]
        * [cite_start]'Kategori Mata Kuliah' [cite: 37]
    * [cite_start]Filter khusus untuk **Re-Order**: Menampilkan data di mana `Jumlah Stok < Stok Safety` atau `Jumlah Stok = 0`[cite: 38].
    * [cite_start]Sortir data [cite: 34] [cite_start]berdasarkan: Judul, Stok, dan Harga[cite: 39].
    * [cite_start]Terdapat tombol **Reset Filter**[cite: 39].
* **Fitur Interaktif**:
    * [cite_start]**Status Dinamis**[cite: 43]:
        * [cite_start]**Aman** (Hijau): Jika `Stok >= Safety Stok`[cite: 44].
        * [cite_start]**Menipis** (Orange): Jika `Stok < Safety Stok`[cite: 45].
        * [cite_start]**Kosong** (Merah): Jika `Stok = 0`[cite: 46].
    * [cite_start]**Dependent Options**: Filter 'Kategori Mata Kuliah' hanya akan muncul setelah filter 'UT-Daerah' dipilih[cite: 41, 42].

### [cite_start]2. Halaman Tracking Delivery Order (DO) [cite: 48]

[cite_start]Halaman ini berfungsi untuk melacak status pengiriman DO bahan ajar[cite: 50].

* [cite_start]**Tambah Input DO Baru**[cite: 51]: Terdapat fitur untuk menambahkan data *delivery order* baru dengan form yang berisi:
    * [cite_start]**Nomor DO**: Dibuat otomatis (Contoh: `DO2025-001`, `DO2025-002`, dst.)[cite: 52, 57, 58].
    * [cite_start]**NIM**: Diisi manual[cite: 59].
    * [cite_start]**Nama**: Diisi manual[cite: 60].
    * [cite_start]**Ekspedisi**: Pilihan (JNE Regular / JNE Express)[cite: 61].
    * [cite_start]**Paket Bahan Ajar**: Pilihan menggunakan `<select>`[cite: 62, 63].
    * [cite_start]**Detail Paket**: Setelah paket dipilih, detail isi paket akan otomatis muncul di bawahnya[cite: 64].
    * [cite_start]**Tanggal Kirim**: Bisa diisi manual atau mengambil waktu lokal[cite: 65].
    * [cite_start]**Total Harga**: Diambil otomatis dari data paket yang dipilih[cite: 66].

## 📂 Struktur Proyek

[cite_start]Struktur proyek yang disarankan dalam pengerjaan tugas ini adalah sebagai berikut [cite: 68-82]:
/tugas2-vue-ut/
│─ index.html
│─ stok.html
│─ tracking.html
│─ css/
│   └─ style.css
│─ js/
    ├─ stok-app.js
    └─ tracking-app.js
## ▶️ Cara Menjalankan

Karena proyek ini tidak menggunakan *build tools* (seperti Vue CLI atau Vite), Anda dapat menjalankannya dengan sangat mudah:

1.  *Clone* repositori ini:
    ```bash
    git clone [https://github.com/](https://github.com/)[NAMA_ANDA]/[NAMA_REPOSITORI_ANDA].git
    ```
2.  Buka folder proyek.
3.  Buka file `index.html` langsung di browser Anda.

---
