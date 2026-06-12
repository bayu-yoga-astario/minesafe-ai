# 🏔️ MineSafe AI

Sistem **MineSafe AI** adalah dashboard web modern untuk **manajemen keamanan pertambangan**. Dibangun dengan **HTML, CSS, dan JavaScript (vanilla)**, aplikasi ini menampilkan antarmuka (UI) bergaya **Glassmorphism**, responsif, dan dilengkapi mikro‑animasi yang membuat pengalaman pengguna terasa premium.

## ✨ Fitur Utama

| No | Fitur | Penjelasan |
|---|-------|------------|
| 🔐 | **Login sederhana** | Pengguna masuk dengan NIK (atau username) yang disimpan di `localStorage`. |
| 📊 | **Dashboard interaktif** | Menampilkan statistik armada, status geofence, notifikasi keselamatan, dan visualisasi data menggunakan chart ringan. |
| 🚚 | **Manajemen Armada** | Lihat, tambah, edit, dan hapus data kendaraan & driver secara real‑time. |
| 📍 | **Geofence Management** | Buat, ubah, dan monitor area geofence (polygon) dengan tampilan peta sederhana. |
| 🛡️ | **Safety Analytics** | Grafik tren kecelakaan, laporan pelanggaran, dan heatmap risiko. |
| 📋 | **Riwayat Aktivitas** | Timeline interaktif yang mencatat semua aksi penting (login, perubahan status, dll.). |
| 👤 | **Profil Pengguna** | Edit nama, email, dan nomor telepon lewat modal; perubahan disimpan di `localStorage`. |
| 🎨 | **Desain premium** | UI Glassmorphism, dark‑mode, animasi hover, dan transisi halus. |
| 🛠️ | **Arsitektur modular** | Semua modul berada di dalam objek `window.MineSafe`, memudahkan penambahan halaman atau integrasi API. |

## 💻 Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3 (custom, tema Glassmorphism), JavaScript ES6 (tanpa framework).
- **Icon & Font:** Font Awesome 6, Google Fonts **Outfit** & **Inter**.
- **Server lokal:** Dijalankan menggunakan `http-server` (Node) atau server Apache/XAMPP.
- **Versi:** Diuji pada Windows 10/11 dengan XAMPP 8.x.

## 🚀 Cara Instalasi & Menjalankan

1. **Pastikan XAMPP aktif** (Apache & MySQL).  
2. **Letakkan folder proyek** `MineSafe AI` di dalam `c:\xampp\htdocs\`.  
3. **Buka terminal** (PowerShell) dan arahkan ke folder proyek:  

   ```powershell
   cd "c:\xampp\htdocs\MineSafe AI"
