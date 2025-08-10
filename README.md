# Website Perusahaan: Teknologi Kawasan Abadi

Situs web profesional yang dibuat dengan Vite, React, dan Tailwind CSS.

## Cara Menjalankan Proyek

1.  **Install Dependencies:**
    Buka terminal di direktori proyek dan jalankan perintah berikut untuk menginstal semua paket yang diperlukan.
    ```bash
    npm install
    ```

2.  **Jalankan Development Server:**
    Setelah instalasi selesai, jalankan perintah berikut untuk memulai server pengembangan lokal.
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:5173`.

3.  **Build untuk Produksi:**
    Untuk membuat versi produksi yang siap di-deploy, jalankan:
    ```bash
    npm run build
    ```
    Hasil build akan tersedia di direktori `dist`. Direktori ini siap untuk di-deploy ke Netlify atau host statis lainnya.

## Deployment ke GitHub

Berikut adalah langkah-langkah untuk mengunggah proyek ini ke repositori GitHub baru.

1.  **Inisialisasi Git:**
    ```bash
    git init
    ```

2.  **Tambahkan Semua File:**
    ```bash
    git add .
    ```

3.  **Buat Commit Pertama:**
    ```bash
    git commit -m "Initial commit: Website Teknologi Kawasan Abadi"
    ```

4.  **Tambahkan Remote Repository:**
    Gantilah `<username>` dan `<repository-name>` dengan nama pengguna dan nama repositori GitHub Anda.
    ```bash
    git remote add origin https://github.com/<username>/<repository-name>.git
    ```

5.  **Push ke GitHub:**
    ```bash
    git push -u origin main
    ```
