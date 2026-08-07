"use client";

import Link from "next/link";
import { useState } from "react";
// Import component Tim Pro kamu di sini jika diperlukan, contoh:
// import TimProCTA from "@/components/TimProCTA"; 

export default function PortofolioPage() {
  const [activeTab, setActiveTab] = useState("Sosial Media");

  const tabs = ["Sosial Media", "Website Development", "Branding & Logo", "Digital Ads"];

  // Placeholder Unsplash untuk meniru tampilan grid desain feed Instagram/Website
  // Kamu bisa menggantinya dengan URL aset gambar aslimu nanti.
  const portfolioImages = [
    "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600",
    "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=600",
    "https://images.unsplash.com/photo-1611162618071-b39a2ec055ce?q=80&w=600",
    "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=600",
    "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=600",
    "https://images.unsplash.com/photo-1611162618071-b39a2ec055ce?q=80&w=600",
    "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600",
    "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=600",
    "https://images.unsplash.com/photo-1611162618071-b39a2ec055ce?q=80&w=600",
  ];

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* 1. HERO & CINEMATIC VIDEO SHOWCASE */}
      <section className="relative bg-gradient-to-b from-[#B80B38] to-[#800726] pt-24 pb-40 px-4 sm:px-6 lg:px-12 overflow-hidden">
        {/* Dekorasi Background Cahaya */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-40 -left-20 w-[30rem] h-[30rem] bg-amber-400/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Karya & <span className="text-amber-300">Portofolio</span> Kami
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-12 leading-relaxed">
            Lihat langsung kualitas dari setiap karya yang kami buat. Mulai dari video promosi, desain website, hingga pengelolaan sosial media profesional.
          </p>
          
          {/* Video Wrapper (Cinematic Dark Mode) */}
          <div className="relative max-w-4xl mx-auto bg-[#0f172a] rounded-[2rem] p-2 md:p-3 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10 transform hover:scale-[1.02] transition-transform duration-700">
             {/* Aksen Lampu di Atas Video Frame */}
             <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent blur-[2px] opacity-70"></div>
             
             <div className="aspect-video rounded-[1.5rem] overflow-hidden relative bg-black">
                {/* Embed YouTube */}
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/TO4tnMUp3ng?si=cOYFh0IA_qDkKEsw&rel=0&modestbranding=1" 
                  title="Portofolio Jasa Video Promosi Solo" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                  className="w-full h-full object-cover"
                ></iframe>
             </div>
          </div>
        </div>
      </section>

      {/* 2. PORTOFOLIO TABS & GRID (Floating UI) */}
      <section className="pb-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto -mt-20 relative z-20">
        
        {/* Tab Navigation (Pill Style) */}
        <div className="bg-white p-2 rounded-2xl shadow-[0_10px_20px_-10px_rgba(0,0,0,0.1)] border border-slate-100 max-w-3xl mx-auto flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 mb-16 relative backdrop-blur-md">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 w-full sm:w-auto ${
                activeTab === tab 
                ? "bg-gradient-to-r from-[#B80B38] to-[#800726] text-white shadow-md transform scale-100" 
                : "text-slate-500 hover:bg-slate-50 hover:text-[#B80B38] scale-95 hover:scale-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Title Indicator */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#B80B38] uppercase tracking-widest">{activeTab}</h2>
          <div className="w-16 h-1.5 bg-amber-400 mx-auto rounded-full mt-4" />
        </div>

        {/* Grid Images Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {portfolioImages.map((img, index) => (
            <div key={index} className="group relative aspect-square bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 cursor-pointer transform transition-all duration-500 hover:-translate-y-2">
              <img 
                src={img} 
                alt={`${activeTab} Portfolio ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold tracking-wider px-6 py-3 rounded-full opacity-0 transform translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100 shadow-xl">
                  Lihat Detail
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-20">
          <button className="bg-white border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-black px-12 py-4 rounded-xl shadow-lg transition-all duration-300 uppercase tracking-widest text-sm flex items-center gap-3 mx-auto group">
            <span>Dan Masih Banyak Lainnya</span>
            <span className="transform group-hover:rotate-180 transition-transform duration-500">▼</span>
          </button>
        </div>
      </section>

      {/* Panggil komponen TimProCTA di sini jika belum terpasang di layout.tsx */}
      {/* <TimProCTA /> */}

    </div>
  );
}