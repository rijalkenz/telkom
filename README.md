# Rifki Afrizal — Personal Digital CV

Portofolio pribadi mahasiswa D4 Teknik Telekomunikasi, Politeknik Negeri Semarang. Tema Dark Premium × Modern Technology menggunakan charcoal, aksen mint/teal, tipografi editorial, foto profil asli, dan ilustrasi teknis berbasis SVG.

## Isi dan teknologi

- HTML5: Profile, About Me, Education, Skills, Experience, Projects, Certificates, Contact.
- CSS3: layout responsif, tema gelap/terang, animasi ringan, serta tata letak cetak.
- JavaScript: navigasi mobile, filter 10 proyek, dialog detail proyek, penyimpanan preferensi tema, dan pemuatan data profil.
- SVG: ilustrasi konseptual orisinal; bukan screenshot praktikum atau hasil pengukuran.
- AI-assisted development: ChatGPT, melalui prompt dan iterasi pengguna (Vibe Coding).
- Static front-end: tanpa backend, API key, atau dependency eksternal.

## Menjalankan website

Ekstrak ZIP dan buka `index.html` menggunakan browser. Alternatif: dari folder proyek, jalankan `python -m http.server 8000`, lalu buka `http://localhost:8000`.

## Struktur file

```text
index.html          Struktur dan konten website
styles.css          Desain, tema dan responsivitas
profile.js          Foto, kontak dan daftar sertifikasi
script.js           Interaksi dan detail proyek
assets/mark.svg     Favicon
assets/profile.webp Foto profil yang dipotong untuk tampilan website
README.md           Dokumentasi
```

## Verifikasi sebelum publikasi

- Informasi riwayat pendidikan, kemampuan, organisasi, proyek dan sertifikasi bersumber dari CV pengguna. Foto, AirNav Indonesia (CNS), Bilbina Store, RASA STORE (ZeusX), dan kontak berasal dari informasi tambahan pengguna.
- Magang AirNav Indonesia Cabang Semarang pada unit CNS: 2 Februari–31 Juli 2026, kegiatan monitoring CNS. Bilbina Store didirikan pada 2024. Data ini berasal dari konfirmasi pengguna. Penerbit dan tautan bukti sertifikat belum tersedia; tidak dikarang. Foto kegiatan magang, sertifikat, dan dokumentasi proyek tidak disertakan sesuai pilihan pengguna. Daftar sertifikasi memuat judul pelatihan sesuai CV, bukan klaim lulus ujian sertifikasi profesi CCNA.
- Tautan eksternal mengikuti URL yang diberikan atau username GitHub; pastikan dapat diakses sebelum publikasi.
- Tidak menyertakan NIM atau PDF CV asli karena repository akan bersifat publik. Nomor WhatsApp dan Instagram dicantumkan atas permintaan pengguna; keduanya dapat dilihat publik. Jangan menambahkan password, API key, alamat rumah, maupun dokumen sensitif.
- Tombol Simpan CV membuka dialog cetak browser, pilih Save as PDF untuk menyimpan salinan web.

## Publikasi GitHub (Public)

1. Masuk ke GitHub menggunakan akun `rijalkenz`.
2. Buat repository baru bernama `personal-digital-cv` dan pilih **Public**.
3. Pilih Add file > Upload files. Unggah isi folder proyek yang sudah diekstrak, termasuk folder `assets`; jangan mengunggah ZIP. Pastikan `index.html` berada di root repository.
4. Klik Commit changes.

Alternatif menggunakan Git dari folder proyek yang belum menjadi repository:

```bash
git init
git add .
git commit -m "Initial Personal Digital CV"
git branch -M main
git remote add origin https://github.com/rijalkenz/personal-digital-cv.git
git push -u origin main
```

Jika repository sudah ada atau sudah berisi commit, sesuaikan langkah dengan status repository.

## Deployment Vercel

1. Masuk ke Vercel dengan akun GitHub.
2. Buat project baru dan import repository `personal-digital-cv`.
3. Pilih konfigurasi Other / tanpa framework. Root directory adalah folder berisi index.html, build command tidak diperlukan.
4. Klik Deploy. Uji URL `.vercel.app` di desktop dan HP.
5. Pastikan website dan repository dapat diakses tanpa login.

Belum ada repository atau deployment yang dibuat oleh paket ini. Nama menu dapat berubah; ikuti UI GitHub dan Vercel.

## Pengumpulan

- Nama lengkap dan NIM pada formulir pengumpulan, bukan website publik.
- Link website Vercel yang sudah aktif.
- Link repository GitHub Public yang sudah aktif.
- Aplikasi AI Coding: ChatGPT (pastikan diterima dosen; tambahkan nama tool lain hanya jika benar-benar digunakan).

## Vibe Coding — jejak iterasi

1. Membuat website Personal Digital CV dengan HTML5, CSS3 dan JavaScript, responsif dan interaktif; menggabungkan Dark Premium dan Modern Technology.
2. Melengkapi foto profil, sekolah, pengalaman AirNav/CNS, InoSakti, Bilbina Store, skills, proyek dan sertifikasi berdasarkan data serta CV yang diberikan pengguna.
3. Menyiapkan filter proyek, dialog detail, tema terang/gelap, navigasi mobile dan tata letak cetak; memeriksa ulang responsivitas dan data publik.

4. Memperbarui periode dan kegiatan magang AirNav/CNS serta tahun pendirian Bilbina Store berdasarkan konfirmasi pengguna.

5. Mengembalikan ukuran panel profil besar dan mengganti foto profil dengan foto terbaru dari pengguna.

6. Menambahkan kontak WhatsApp, Instagram, dan pengalaman perdagangan digital RASA STORE di ZeusX. Periode RASA STORE belum diberikan sehingga tidak dicantumkan.

7. Mengembalikan foto profil pertama (kemeja putih) dengan mempertahankan panel profil besar dan seluruh pembaruan kontak serta bisnis.

Simpan percakapan/prompt dan screenshot proses pengembangan apabila diperlukan dosen.
