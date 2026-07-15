"use client";

import { useState } from "react";

export default function VideoPromotionsPage() {
  const [activeTab, setActiveTab] = useState("all");

  // 💡 SUDAH DIUPDATE: Menggunakan ID Video dari link yang kamu berikan
  const YOUTUBE_VIDEO_ID = "k9oYTufPcqg"; 

  // 1. Data Jenis Layanan Video (List tanda panah merah)
  const jenisLayanan = [
    { title: "Video Explainer", desc: "Pembuatan video explainer 2D untuk kebutuhan Anda" },
    { title: "Video Produk / Jasa", desc: "Pembuatan video promosi untuk produk / jasa Anda" },
    { title: "Video Ads", desc: "Pembuatan video untuk kebutuhan Advertising Anda" },
    { title: "Video Profile", desc: "Pembuatan video profile untuk pribadi ataupun bisnis Anda" },
    { title: "Video Promosi Custom", desc: "Pembuatan video promosi custom sesuai kebutuhan Anda" },
  ];

  // 2. Data Manfaat Profesional (3 Kolom Icon Bulat Oranye)
  const manfaatProfesional = [
    {
      title: "Meningkatkan Awareness",
      desc: "Promosi Anda berpotensi viral dengan menggunakan video marketing.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      )
    },
    {
      title: "Meningkatkan Konversi",
      desc: "Meningkatkan konversi penjualan Anda karena pesan Iklan Anda mudah dipahami oleh konsumen.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      title: "Lebih Menarik",
      desc: "Iklan menggunakan video jauh lebih menarik dibanding hanya tulisan dan gambar.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    }
  ];

  return (
    <>
      {/* 1. HERO SECTION CLEAN & MODERN (BACKGROUND #B90E39) */}
      <header className="relative bg-[#B90E39] text-white pt-20 pb-16 md:pt-24 md:pb-20 overflow-hidden flex items-center min-h-[65vh]">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-black/20 blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* SISI KIRI: TEKS UTAMA */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-amber-300 text-xs font-bold uppercase tracking-widest shadow-inner animate-pulse">
                ✨ Jasa Video Promosi Pembuat Dampak
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-[1.2] tracking-tight">
                Bikin Orang Jatuh Cinta <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
                  Sama Brand Kamu
                </span> <br />
                Lewat Video Powerful!
              </h1>
              
              <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl font-light">
                Optimalkan citra produk atau perusahaan Anda. Tingkatkan interaksi seperti <span className="font-semibold text-white">like, love, komentar, dan follower</span> secara organik demi membangun kedekatan customer yang loyal.
              </p>
            </div>

            {/* SISI KANAN: CLAPPERBOARD MODEREN */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
              <div className="relative p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center group">
                <div className="absolute inset-4 rounded-full border border-dashed border-white/10 group-hover:scale-105 transition-transform duration-700" />
                
                <div className="w-48 h-36 bg-slate-900 rounded-2xl shadow-2xl border-2 border-slate-800 flex flex-col overflow-hidden transform -rotate-6 group-hover:rotate-0 transition-transform duration-500 z-10">
                  <div className="h-8 bg-slate-800 border-b-2 border-slate-900 flex items-center justify-around overflow-hidden">
                    {[...Array(6)].map((_, idx) => (
                      <div key={idx} className="w-3 h-10 bg-white transform -rotate-45 opacity-70" />
                    ))}
                  </div>
                  <div className="p-3 flex flex-col justify-between flex-1 text-left font-mono text-[8px] text-slate-400">
                    <div>
                      <p className="text-amber-400 font-bold text-[9px]">PRODUCTION</p>
                      <p className="mt-0.5">SCENE: <span className="text-white font-bold">01</span> &nbsp; TAKE: <span className="text-white font-bold">03</span></p>
                    </div>
                    <div className="border-t border-slate-800 pt-1.5 flex justify-between items-center">
                      <p className="text-[8px]">TOEKANG DIGITAL</p>
                      <span className="w-5 h-5 rounded-full bg-[#B90E39] text-white flex items-center justify-center text-[9px] font-bold">▶</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* BACKGROUND UTAMA BAWAH FULL KREM #FEF5E4 */}
      <main className="bg-[#FEF5E4] text-slate-800 pb-20">
        
        {/* VIDEO PLAYER UTAMA (AMBIL FORMAT EMBED LANGSUNG DENGAN ID BARU) */}
        <section className="pt-12 max-w-4xl mx-auto px-6">
          <div className="w-full rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-slate-900 aspect-video transform hover:scale-[1.01] transition-transform duration-500">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
              title="Portofolio Utama Jasa Video Promosi"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* 2. SECTION LAYANAN & PERTANYAAN */}
        <section className="py-16 max-w-4xl mx-auto px-6 space-y-20">
          
          {/* BAGIAN GIMMICK: VIDEO PROMOSI SENDIRI */}
          <div className="text-center space-y-6">
            <div className="space-y-1">
              <p className="text-[#B90E39] text-xs md:text-sm font-black uppercase tracking-widest">ANDA YAKIN AKAN MEMBUAT</p>
              <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                Video promosi <span className="text-[#B90E39]">SENDIRI?</span>
              </h2>
            </div>
            
            {/* VECTOR CODE STUDIO WORKSPACE */}
            <div className="flex justify-center py-2">
              <div className="w-64 h-48 bg-slate-900 rounded-2xl border-4 border-slate-800 shadow-xl relative flex flex-col overflow-hidden p-3 group">
                <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#B90E39]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <div className="w-20 h-2 bg-slate-800 rounded ml-2" />
                </div>
                <div className="flex-1 bg-slate-950 rounded-lg relative overflow-hidden flex items-center justify-center border border-slate-800">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#B90E39]/10 to-transparent animate-pulse" />
                  <svg className="w-12 h-12 text-[#B90E39] animate-bounce duration-1000" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72V10.5Z" />
                  </svg>
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[8px] font-mono text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> REC 00:24
                  </div>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="h-2 bg-[#B90E39]/30 rounded w-full relative overflow-hidden">
                    <div className="absolute inset-y-0 left-4 w-24 bg-[#B90E39] rounded animate-pulse" />
                  </div>
                  <div className="h-1.5 bg-amber-400/20 rounded w-4/5 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-12 w-16 bg-amber-400 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BAGIAN LIST: STOP SCROLL, START WATCH */}
          <div className="space-y-8 bg-white/30 backdrop-blur-sm p-6 md:p-10 rounded-3xl border border-white/60 shadow-sm">
            <div className="text-center space-y-3">
              <h3 className="text-xl md:text-3xl font-black text-[#B90E39] leading-tight">
                Stop Scroll, Start Watch — Videomu Harus Bisa Bikin Orang Berhenti & Lihat!
              </h3>
              <p className="text-slate-600 text-xs md:text-sm font-semibold">
                Berikut beberapa video promosi yang kami kerjakan:
              </p>
            </div>

            {/* List Layanan Video */}
            <div className="max-w-2xl mx-auto space-y-4 pt-4">
              {jenisLayanan.map((item, index) => (
                <div key={index} className="flex gap-4 items-start group">
                  <div className="w-5 h-5 rounded-full bg-[#B90E39] text-white flex items-center justify-center text-[10px] font-bold shadow-sm shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    ➔
                  </div>
                  <div className="text-left">
                    <h4 className="font-extrabold text-slate-900 text-sm md:text-base leading-none">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-xs md:text-sm font-medium mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BAGIAN 3 KOLOM MANFAAT PROFESIONAL */}
          <div className="space-y-12 pt-4">
            <div className="flex flex-col items-center gap-1">
              <h3 className="text-center text-lg md:text-2xl font-black text-slate-800 tracking-wide uppercase">
                MENGAPA HARUS VIDEO PROMOSI PROFESIONAL?
              </h3>
              <div className="w-16 h-1 bg-[#B90E39] rounded-full" />
            </div>

            {/* Grid 3 Kolom Icon Bulat Oranye */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {manfaatProfesional.map((manfaat, idx) => (
                <div key={idx} className="flex flex-col items-center space-y-4 p-4 rounded-2xl hover:bg-white/40 transition-colors duration-300">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/20 transform hover:rotate-12 transition-transform duration-300">
                    {manfaat.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[#B90E39] font-black text-sm md:text-base tracking-tight">
                      {manfaat.title}
                    </h4>
                    <p className="text-slate-600 text-[11px] md:text-xs leading-relaxed font-semibold max-w-xs mx-auto">
                      {manfaat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>
      </main>
    </>
  );
}