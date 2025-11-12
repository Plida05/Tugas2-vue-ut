# Aplikasi Stok dan Tracking Bahan Ajar UT (Tugas Praktik 2 STSI4209)

Proyek ini merupakan implementasi dari Tugas Praktik 2 STSI4209, yang berfokus pada penerapan konsep-konsep Javascript Framework Vue.js.

> **Tujuan Utama:**
> Mahasiswa mampu mengimplementasikan konsep sistem perorganisasian kode Javascript Framework Vue.js untuk membangun antarmuka dan alur interaktif dari aplikasi pemesanan bahan ajar SITTA untuk sistem kebutuhan proses pemesanan dan distribusi bahan ajar di UT.

## 💻 Teknologi yang Digunakan

* **Vue.js** (Framework utama)
* HTML5
* CSS3 (Opsional)
* JavaScript

## ✨ Fitur Utama

Aplikasi ini terdiri dari dua halaman utama yang wajib dikembangkan:

### 1. Halaman Stok Bahan Ajar

Halaman ini menampilkan daftar stok bahan ajar untuk seluruh UT daerah.

* **Menampilkan Daftar Stok** dengan kolom:
    * Kode Mata Kuliah/Nama Mata Kuliah
    * Kategori Mata Kuliah
    * UT-Daerah
    * Lokasi Rak
    * Jumlah Stok
    * Jumlah Stok Safety
    * Status
    * Catatan
* **Fitur CRUD**:
    * Terdapat fitur untuk **mengedit** stok data bahan ajar.
    * Terdapat fitur untuk **menambahkan data** bahan ajar baru melalui formulir dengan validasi sederhana.
* **Fitur Filter & Sort**:
    * Filter data stok berdasarkan:
        * 'UT-Daerah'
        * 'Kategori Mata Kuliah'
    * Filter khusus untuk **Re-Order**: Menampilkan data di mana `Jumlah Stok < Stok Safety` atau `Jumlah Stok = 0`.
    * Sortir data berdasarkan: Judul, Stok, dan Harga.
    * Terdapat tombol **Reset Filter**.
* **Fitur Interaktif**:
    * **Status Dinamis**:
        * **Aman** (Hijau): Jika `Stok >= Safety Stok`.
        * **Menipis** (Orange): Jika `Stok < Safety Stok`.
        * **Kosong** (Merah): Jika `Stok = 0`.
    * **Dependent Options**: Filter 'Kategori Mata Kuliah' hanya akan muncul setelah filter 'UT-Daerah' dipilih.

### 2. Halaman Tracking Delivery Order (DO)

Halaman ini berfungsi untuk melacak status pengiriman DO bahan ajar.

* **Tambah Input DO Baru**: Terdapat fitur untuk menambahkan data *delivery order* baru dengan form yang berisi:
    * **Nomor DO**: Dibuat otomatis (Contoh: `DO2025-001`, `DO2025-002`, dst.).
    * **NIM**: Diisi manual.
    * **Nama**: Diisi manual.
    * **Ekspedisi**: Pilihan (JNE Regular / JNE Express).
    * **Paket Bahan Ajar**: Pilihan menggunakan `<select>`.
    * **Detail Paket**: Setelah paket dipilih, detail isi paket akan otomatis muncul di bawahnya.
    * **Tanggal Kirim**: Bisa diisi manual atau mengambil waktu lokal.
    * **Total Harga**: Diambil otomatis dari data paket yang dipilih.

## 📂 Struktur Proyek

Struktur proyek yang disarankan dalam pengerjaan tugas ini adalah sebagai berikut:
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
