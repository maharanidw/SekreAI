# SekreAI (Asisten Administrasi & Dokumen Kegiatan)

![SekreAI](./SekreAI.png)

SekreAI adalah platform asisten penulisan administrasi dan draf penunjang kegiatan (MICE/Event) bagi organisasi, kepanitiaan, dan staf administrasi di Indonesia. Sistem ini dirancang untuk menyederhanakan birokrasi, menghemat waktu panitia, serta memastikan rincian teknis tidak terlewatkan.

---

## 🚀 Tiga Mode Pembuatan Dokumen (Generation Modes)

SekreAI dirancang agar tetap tangguh dalam berbagai situasi koneksi dengan menyediakan tiga tingkatan mode operasional:

1. **Gemini Mode (Mode Utama)**
   * **Deskripsi:** Beroperasi penuh menggunakan SDK resmi Google GenAI (`@google/genai`) dengan model canggih Gemini.
   * **Fungsi:** Menghasilkan draf proposal, rencana waktu (timeline), alokasi deskripsi kerja (jobdesk), kalkulasi anggaran (RAB), dan lembar evaluasi (critical checklist) secara kontekstual, kreatif, dan spesifik sesuai detail deskripsi acara yang Anda cantumkan.
   * **Syarat:** Memerlukan konfigurasi `GEMINI_API_KEY` di rahasia lingkungan (Secrets).

2. **Mode Offline (Mode Standar Luring)**
   * **Deskripsi:** Sistem pengaman otomatis (fallback) apabila koneksi API terputus, kunci API habis kuota, atau belum terkonfigurasi.
   * **Fungsi:** Mengompilasi template standar baku berkualitas tinggi yang teruji secara instan di sisi klien. Teks draf digenerasikan menggunakan logika dinamis internal SekreAI dan ditandai dengan banner peringatan agar pengguna menyempurnakannya secara manual.
   * **Mengapa Mode ini Ada?** Untuk menjamin agar panitia acara tidak terhambat sama sekali saat dikejar tenggat waktu (deadline) meskipun konektivitas internet/API terganggu.

3. **Mode Demo (Mode Simulasi Ekspres)**
   * **Deskripsi:** Menampilkan simulasi draf utuh siap pakai berdasarkan contoh proyek riil (misalnya kustomisasi Acara Seminar Teknologi/Wirausaha Mahasiswa atau Workshop Data Science).
   * **Fungsi:** Memudahkan pengguna baru untuk mempelajari kapabilitas SekreAI serta mengunduh hasil contoh draf instan tanpa proses mengetik sama sekali.

---

## 🛠️ Fitur & Kelebihan Baru (SekreAI Premium Suite)

* **Interactive Rich-Text Editor (Integrasi Tiptap):** Menggantikan tampilan teks statis pada draf Proposal dan LPJ dengan Editor Tiptap interaktif. Pengguna bisa melakukan pemformatan teks tebal (*bold*), miring (*italic*), poin list, dan heading secara langsung. Hasil edit langsung disinkronkan ke React state dan disimpan otomatis ke `localStorage`.
* **Dynamic Expense Tracker & BKU (Bendahara Workspace):** Fitur pelacak keuangan aktif pada tab RAB untuk bendahara panitia.
  * Mencatat arus kas masuk (*inflows*) dan kas keluar (*outflows*) secara langsung.
  * Visualisasi diagram alokasi biaya melingkar (*Pie Chart*) dan grafik perbandingan antara Estimasi RAB vs Realisasi Pengeluaran Kas (*Double Bar Chart*) menggunakan `recharts`.
  * Pencatatan Buku Kas Umum (BKU) interaktif untuk melacak riwayat kas panitia secara transparan.
* **B&W Times Exporters (Cetak Formal A4):** Sistem ekspor berkualitas cetak tinggi untuk PDF dan Word dengan standar administrasi kemahasiswaan Indonesia:
  * Menggunakan tipografi serif klasik (*Times New Roman/Times*) berwarna hitam-putih.
  * Kop Surat formal (Kepala Surat) bergaris ganda yang otomatis membungkus judul panjang (*split text wrapping*).
  * Halaman tanda tangan (*Lembar Pengesahan*) dengan tata letak grid rapi dan garis bawah nama dinamis yang menyesuaikan dengan panjang nama ketua/sekretaris/pembina secara presisi.
  * Penomoran halaman otomatis pada PDF dan file Word berekstensi `.doc` dengan format formal.
* **Figma HTML Exporter (High-Fidelity Mockup):** Tombol ekspor khusus untuk menyalin struktur HTML dashboard lengkap dengan *computed styles* yang di-inline-kan secara rekursif oleh sistem. Fungsi ini secara cerdas menerjemahkan CSS Grid menjadi Flexbox agar kompatibel dengan plugin Figma (*HTML to Design*), mempertahankan warna visual (tidak memudar akibat CSS variables), dan menyembunyikan elemen tidak aktif secara presisi.
* **Desain Responsif & Ramah Seluler (Mobile View optimization):** 
  * Pengelompokan aksi ekspor di bawah satu tombol dropdown **"Ekspor"** pada layar mobile untuk mencegah kepadatan bar tombol.
  * Label tombol responsif dan adaptasi padding pratinjau dokumen dari statis `p-10` menjadi dinamis (`p-5 sm:p-10 md:p-14`) agar lembar tidak tertekan pada layar ponsel.
  * Auto-close menu sidebar saat pengguna memilih aksi (seperti pembuatan dokumen baru atau mengubah pengaturan) di perangkat seluler.
* **Cek Kesiapan Listrik & Sarana Venue:** Checklist taktis dengan 8 parameter utama tempat (Stopkontak, Kabel Roll, Proyektor, Sound System, Mic, Internet, Backup Power, Operator) yang otomatis menyelaraskan draf kebutuhan logistik pada proposal.
* **Validasi Input & Banner Interaktif:** Kotak peringatan merah yang hanya muncul setelah elemen kehilangan fokus (*touched*), serta banner rangkuman eror interaktif yang bisa diklik untuk memindahkan fokus dan menggulirkan halaman secara otomatis ke kolom input terkait.

---

## ⚙️ Variabel Lingkungan (Environment Variables)

Aplikasi ini menggunakan variabel lingkungan berikut untuk mengelola akses API rahasia Anda secara aman di sisi server:

```env
# Kunci rahasia API Google Gemini untuk melayani penyusunan dokumen berbasis AI (Server-Side)
GEMINI_API_KEY=your_gemini_api_key_here
```

*Catatan Keamanan: Kunci API Gemini diproses murni di sisi backend (`server.ts`) dan tidak pernah dikirimkan atau diekspos secara langsung ke browser pengguna.*

---

## 🏃 Cara Menjalankan Aplikasi Secara Lokal

### Prasyarat
* Node.js (versi 18 ke atas) v20 direkomendasikan.
* NPM terpasang.

### Langkah-Langkah:
1. Pasang seluruh pustaka kebutuhan dependensi pengembang:
   ```bash
   npm install
   ```
2. Buat berkas `.env` baru di folder utama dan sertakan kunci API Gemini:
   ```env
   GEMINI_API_KEY=AIzaSy...
   ```
3. Jalankan server pengembangan lokal (Vite + Express):
   ```bash
   npm run dev
   ```
4. Buka tautan luar yang terbit di konsol Anda (biasanya `http://localhost:3000`).

---

SekreAI dirancang dengan dedikasi tinggi untuk mendukung produktivitas kerja ormawa dan administrasi kepanitiaan di Indonesia secara jujur, efektif, dan andal!
