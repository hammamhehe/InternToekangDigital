# 🚀 Toekang Digital (TDg) - Company Profile & CMS Dashboard

Proyek ini adalah sistem berbasis web untuk **Toekang Digital (Digital Agency)**, yang mencakup halaman publik komprehensif (Company Profile, Portofolio, Pricing, Blog) serta Pusat Kendali Admin (Content Management System) kustom.

## 🛠️ Tech Stack (Teknis)
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Database & Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Rich Text Editor:** React Quill
- **Deployment:** Vercel (Rencana)

## ✨ Fitur Utama
1. **Public Website Terintegrasi:** Halaman pendaratan agensi profesional yang mencakup informasi "Tentang Kami", detail Layanan (Social Media Management, Web Dev, dll), Portofolio, Katalog Harga (Pricing), dan FAQ.
2. **Dynamic Blog System:** Halaman daftar artikel (`/blog`) dengan fitur filter kategori & *Load More*, serta halaman baca artikel dinamis (`/blog/[slug]`) untuk kebutuhan edukasi dan SEO.
3. **Global Call to Action (CTA):** Sistem CTA "Tim Pro" yang konsisten dan terintegrasi untuk mendorong konversi pengunjung menjadi klien.
4. **Admin Dashboard Berkeamanan Tinggi:** Dilindungi oleh Supabase Auth. Hanya admin yang memiliki sesi valid yang dapat mengakses rute `/dashboard`.
5. **CRUD Artikel Blog:** Tulis, edit, dan hapus artikel langsung menggunakan *Rich Text Editor* beserta unggah gambar *cover* otomatis ke Supabase Storage.
6. **Manajemen Logo Klien:** Unggah dan hapus logo mitra bisnis untuk ditampilkan sebagai *social proof* di halaman beranda.
7. **Modern UI/UX:** *Sidebar* responsif (hamburger menu di HP), *custom modal* untuk konfirmasi hapus/logout (tanpa *alert* bawaan browser), dan tipografi konten yang elegan.

## 🔄 Alur Sistem (Flow)
- **Alur Pengunjung (Public):** 
  Membuka Beranda -> Mengeksplorasi katalog Layanan & Pricing -> Melihat bukti hasil kerja di Portofolio -> Membaca wawasan industri di Blog -> Menghubungi tim untuk konsultasi via tombol CTA.
- **Alur Admin (Private):** 
  Membuka `/login` -> Memasukkan email & password -> Diarahkan ke `/dashboard` -> Mengelola Logo Klien atau Artikel Blog -> Logout melalui *custom modal*.

## 🔑 Kredensial Uji Coba (Testing)
Untuk keperluan pengujian *dashboard* admin di tahap pengembangan, silakan gunakan kredensial berikut:
- **Halaman Login:** `/login`
- **Email:** `kabew@tdg.com`
- **Password:** `000000`

## 💻 Cara Menjalankan Secara Lokal (Local Development)
1. Clone repositori ini.
2. Jalankan `npm install` untuk mengunduh semua dependensi.
3. Pastikan *Environment Variables* (variabel lingkungan) Supabase sudah terpasang di file `.env.local`:
   ```text
   NEXT_PUBLIC_SUPABASE_URL=url_supabase_kamu
   NEXT_PUBLIC_SUPABASE_ANON_KEY=anon_key_supabase_kamu