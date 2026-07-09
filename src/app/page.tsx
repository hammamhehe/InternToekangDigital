"use client";

import { useState } from "react";

export default function Home() {
  const [bukaKontak, setBukaKontak] = useState(false);
  const menuAktif = "Beranda";

  return (
    <div className="min-h-screen bg-[#FEF5E4] text-slate-900 font-sans selection:bg-[#B80B38]/10 selection:text-[#B80B38] antialiased">
      {/* 1. ULTRA-CLEAN NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#B80B38] text-white shadow-md backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-12 h-20 flex justify-between items-center">
          {/* Kiri: Logo */}
          <div className="text-xl font-black tracking-tight flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>toekang</span>
            <span className="font-light opacity-90">digital</span>
          </div>

          {/* Kanan: Menu Navigasi */}
          <div className="hidden md:flex items-center space-x-10 text-xs font-bold uppercase tracking-widest">
            {["Beranda", "Tentang Kami", "Service", "Portofolio", "Mitra", "Blog"].map((menu) => {
              const isAktif = menu === menuAktif;
              return (
                <span key={menu} className={`relative cursor-pointer py-2 transition-all duration-300 group flex flex-col items-center ${isAktif ? "text-amber-300 font-black" : "hover:text-amber-300 opacity-80"}`}>
                  {menu}
                  <span className={`absolute bottom-0 h-[2px] bg-amber-300 transition-transform duration-300 ${isAktif ? "w-full scale-x-100" : "w-full scale-x-0 group-hover:scale-x-100"}`} />
                </span>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION DENGAN GAMBAR NYATA SEBAGAI BACKGROUND */}
      {/* Menggunakan background-image langsung di container utama */}
      <main
        className="relative bg-cover bg-center bg-no-repeat min-h-[85vh] flex items-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop')`,
        }}
      >
        {/* Lapisan gradasi agar foto menyatu lembut dengan warna dasar krem (#FEF5E4) dan teks tetap kontras */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FEF5E4] via-[#FEF5E4]/95 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FEF5E4] via-transparent to-transparent z-10" />

        {/* Konten Utama di Atas Background */}
        <div className="max-w-7xl mx-auto px-12 w-full relative z-20 py-20">
          <div className="max-w-3xl space-y-8">
            {/* Judul Utama */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.15] tracking-tight">
              Partner Tepat Untuk <br />
              <span className="text-[#B80B38]">Marketing Digital</span> <br />
              dan Bisnismu!
            </h1>

            {/* Sub-judul Bold */}
            <p className="text-xl font-extrabold text-slate-800 leading-relaxed">Dapatkan Pelayanan Terbaik Dari Tim SPESIALIS Kami Sebagai Mitra Professional untuk Pertumbuhan Bisnismu Yang Berkesinambungan.</p>

            {/* Deskripsi Panjang */}
            <p className="text-slate-600 text-lg leading-relaxed font-normal max-w-2xl">
              Toekang Digital Adalah Agensi Digital Yang Bergerak Di Bidang Jasa Pembuatan Website, Aplikasi Mobile, Social Media Marketing, Digital Ads, Logo Dan Branding, dengan tim{" "}
              <span className="font-bold text-[#B80B38]">SPESIALIS</span> yang siap bantu wujudkan suksesnya bisnis kamu di dunia online.
            </p>

            {/* Tombol CTA */}
            <div className="pt-2">
              <button
                onClick={() => setBukaKontak(true)}
                className="w-full sm:w-auto bg-[#B80B38] hover:bg-[#96092e] text-white font-bold text-sm uppercase tracking-widest px-12 py-5 rounded-xl shadow-xl shadow-[#B80B38]/20 transition-all duration-300 transform hover:-translate-y-1"
              >
                {bukaKontak ? "✓ Permintaan Terkirim" : "Mulai Konsultasi Gratis"}
              </button>
            </div>

            {/* Notifikasi Pop-up */}
            {bukaKontak && (
              <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xl max-w-md animate-fade-in">
                <p className="text-[#B80B38] font-bold text-base">🎉 Halo Hammam!</p>
                <p className="text-sm text-slate-600 mt-1 font-medium leading-relaxed">
                  Permintaan konsultasi Anda sudah divalidasi. Tim <span className="font-bold">SPESIALIS</span> kami akan segera menghubungi Anda melalui WhatsApp.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
