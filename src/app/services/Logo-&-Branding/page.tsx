"use client";

export default function LogoBrandingPage() {
  // Data Keuntungan Sisi Kiri dengan Ikon Spesifik
  const keuntunganKiri = [
    { 
      title: "Solusi Konseptual", 
      desc: "Tak perlu pusing cari ide desain dan konten. Kami racik dari nol.",
      color: "hover:border-red-500/40 hover:shadow-red-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
    },
    { 
      title: "Tim Profesional", 
      desc: "Dikerjakan secara komprehensif oleh desainer expert berpengalaman.",
      color: "hover:border-amber-500/40 hover:shadow-amber-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    },
    { 
      title: "Meningkatkan Engagement", 
      desc: "Terbukti efektif menaikkan interaksi audiens dan konversi penjualan.",
      color: "hover:border-emerald-500/40 hover:shadow-emerald-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
    },
    { 
      title: "Efisiensi Biaya", 
      desc: "Alokasi biaya operasional SDM jauh lebih efektif dan hemat.",
      color: "hover:border-blue-500/40 hover:shadow-blue-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    }
  ];

  // Data Keuntungan Sisi Kanan dengan Ikon Spesifik
  const keuntunganKanan = [
    { 
      title: "Menghemat Waktu", 
      desc: "Menghemat waktu berharga Anda agar bisa fokus penuh ekspansi bisnis.",
      color: "hover:border-purple-500/40 hover:shadow-purple-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    { 
      title: "Karakter Unik", 
      desc: "Desain khas dan otentik, disesuaikan dengan DNA asli bisnis Anda.",
      color: "hover:border-pink-500/40 hover:shadow-pink-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
    },
    { 
      title: "Branding Authority", 
      desc: "Meningkatkan kredibilitas identitas perusahaan di mata publik.",
      color: "hover:border-indigo-500/40 hover:shadow-indigo-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
    },
    { 
      title: "Pilar Utama Produk", 
      desc: "Menjadi unsur pondasi paling vital dalam strategi promosi produk.",
      color: "hover:border-teal-500/40 hover:shadow-teal-500/10",
      icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
    }
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <header className="relative bg-[#B90E39] text-white py-20 lg:py-24 overflow-hidden flex items-center">
        <div className="absolute top-[-30%] left-[-20%] w-[700px] h-[700px] rounded-full bg-gradient-to-br from-white/10 to-transparent blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-black/40 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* SISI KIRI: TEXT IDENTITY */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-widest text-amber-300 shadow-sm">
                ⚡ Premium Creative Studio
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight uppercase">
                LOGO DESAIN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-400">
                  PRO SOLUTION
                </span>
              </h1>
              <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-xl font-light">
                Solusi layanan pembuatan logo profesional, meningkatkan <span className="font-semibold text-amber-300">brand identity</span> perusahaan atau product Anda ke level tertinggi.
              </p>
            </div>

            {/* SISI KANAN: PALET LUKIS DIGITAL */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] flex items-center justify-center">
                <div className="absolute inset-8 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
                <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-spin" style={{ animationDuration: '45s' }} />
                
                <div className="relative w-64 h-64 sm:w-76 sm:h-76 md:w-85 md:h-85 bg-gradient-to-tr from-white/20 via-white/10 to-transparent backdrop-blur-2xl border border-white/30 rounded-[60px] shadow-2xl flex items-center justify-center overflow-hidden transform hover:scale-105 transition-transform duration-500">
                  <svg className="w-56 h-56 text-white drop-shadow-2xl" viewBox="0 0 100 100" fill="none">
                    <path d="M 22 45 C 15 15, 52 8, 82 20 C 98 32, 92 72, 72 88 C 48 102, 26 80, 22 45 Z" fill="rgba(255, 255, 255, 0.07)" stroke="url(#hero_palette_grad)" strokeWidth="2.5" />
                    <ellipse cx="36" cy="42" rx="6" ry="8" fill="#B90E39" stroke="white" strokeWidth="1.5" opacity="0.4" />
                    <circle cx="58" cy="24" r="5" fill="#FBBF24" className="animate-pulse" />
                    <circle cx="76" cy="34" r="5" fill="#10B981" />
                    <circle cx="82" cy="54" r="5" fill="#38BDF8" />
                    <circle cx="72" cy="74" r="5" fill="#EC4899" />
                    <circle cx="52" cy="82" r="5" fill="#8B5CF6" />
                    <path d="M 28 82 L 62 48" stroke="white" strokeWidth="3" strokeLinecap="round" />
                    <path d="M 62 48 L 66 44" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
        
        {/* FIX ERROR: Dibungkus dengan <svg> yang disembunyikan */}
        <svg width="0" height="0" className="absolute hidden">
          <defs>
            <linearGradient id="hero_palette_grad" x1="22" y1="8" x2="72" y2="88" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.4" stopColor="#FBBF24" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </header>

      {/* BACKGROUND UTAMA BAWAH (#FEF5E4) */}
      <main className="bg-[#FEF5E4] text-slate-800 pb-28">
        
        {/* 2. SECTION: DESAIN LOGO PROFESIONAL */}
        <section className="py-20 max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-[#B90E39] tracking-wider uppercase mb-5">
            DESAIN LOGO PROFESIONAL
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-4xl mx-auto font-medium mb-12">
            Solusi pembuatan logo baru dari Toekang Digital untuk keperluan identitas perusahaan, identitas produk, maupun logo untuk kampanye iklan tertentu bagi perusahaan maupun institusi. Logo yang kami kembangkan memiliki ciri khas sangat cocok sekali menjadi sarana untuk promosi secara efektif dan efisien.
          </p>

          {/* VISUAL MOCKUP REALISTIS */}
          <div className="w-full max-w-2xl mx-auto relative mt-4">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-30">
              <span className="bg-[#B90E39] text-white text-[11px] font-black px-8 py-2.5 rounded-full shadow-lg tracking-widest uppercase">
                BRAND VISUALIZATION
              </span>
            </div>
            
            <div className="w-full bg-slate-100 rounded-3xl border border-slate-200 p-6 md:p-10 shadow-xl flex flex-col items-center justify-center min-h-[340px] relative overflow-hidden">
              <div className="relative w-full max-w-md bg-slate-900 aspect-[16/10] rounded-2xl p-3 shadow-2xl border-4 border-slate-800 flex items-center justify-center">
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-slate-700 rounded-full" />
                
                <div className="w-full h-full bg-white rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:14px_14px] opacity-60" />
                  <svg className="w-24 h-24 text-slate-800 relative z-10" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="55" r="28" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
                    <path d="M 50 20 L 78 80 H 62 L 50 52 L 38 80 H 22 Z" fill="#B90E39" />
                    <path d="M 50 20 L 78 80 L 22 80 Z" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="20" y1="52" x2="80" y2="52" stroke="#64748B" strokeWidth="1" />
                  </svg>
                  <span className="absolute bottom-2 right-3 font-mono text-[9px] text-slate-400 font-bold">Grid V.2.6</span>
                </div>
              </div>

              <div className="absolute bottom-4 left-6 md:left-14 w-48 sm:w-56 aspect-[3.5/2] bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-xl shadow-2xl p-4 border border-white/10 transform -rotate-3 hover:rotate-0 transition-transform duration-300 flex flex-col justify-between z-20">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 bg-[#B90E39] rounded-md flex items-center justify-center font-black text-[7px]">A</div>
                    <span className="text-[9px] font-bold tracking-widest uppercase">AMPLIFY CO.</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-glow" />
                </div>
                <div>
                  <h5 className="text-[10px] font-bold tracking-wide">Corporate Identity Card</h5>
                  <p className="text-[8px] text-slate-400 font-mono">Premium Logo Implementation</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SECTION: KEUNTUNGAN MENGGUNAKAN (NEXT-GEN CYBER TRIPLE LAYOUT) */}
        <section className="py-16 max-w-7xl mx-auto px-6 border-t border-slate-300/30">
          
          <div className="text-center space-y-2 mb-20">
            <h4 className="text-[#B90E39] text-xs font-black tracking-widest uppercase bg-red-100/50 px-4 py-1.5 rounded-full inline-block border border-red-200/40">
              ⚡ WHY CHOOSE US
            </h4>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight uppercase">
              SOLUSI PEMBUATAN LOGO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B90E39] to-red-600">DARI KAMI?</span>
            </h2>
          </div>

          {/* MASTER 3-COLUMN ULTRA MODERN DISPLAY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
            
            {/* KOLOM KIRI: POIN 1 - 4 */}
            <div className="lg:col-span-4 space-y-6">
              {keuntunganKiri.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`group relative bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200/60 p-5 shadow-sm transition-all duration-300 flex items-start gap-4 ${item.color} hover:-translate-y-1 hover:shadow-lg`}
                >
                  {/* Floating Number Tag */}
                  <span className="absolute top-2 right-3 text-[10px] font-mono font-bold text-slate-300 group-hover:text-[#B90E39]/40 transition-colors">
                    #0{idx + 1}
                  </span>

                  {/* Icon Box Dinamis */}
                  <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 shrink-0 shadow-inner group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {item.icon}
                  </div>
                  
                  <div className="space-y-1 pr-4">
                    <h3 className="text-sm font-black text-slate-800 tracking-wide group-hover:text-[#B90E39] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* KOLOM TENGAH: PANGGUNG 3D ORBIT CYBER DOCK */}
            <div className="lg:col-span-4 flex justify-center py-8 lg:py-0">
              <div className="w-full max-w-[300px] aspect-square bg-white rounded-[56px] shadow-2xl border border-white p-6 flex flex-col items-center justify-center relative group overflow-hidden">
                
                {/* Layer Orbit Belakang (Putar Kanan) */}
                <div className="absolute inset-4 rounded-[44px] border border-dashed border-red-200/50 group-hover:rotate-90 transition-transform duration-1000 ease-in-out pointer-events-none" />
                
                {/* Layer Orbit Tengah (Putar Kiri / Reverse) */}
                <div className="absolute inset-8 rounded-[36px] border border-dotted border-slate-300 animate-spin group-hover:scale-105 pointer-events-none" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
                
                {/* Inti Dashboard Lingkaran SVG */}
                <div className="relative z-10 w-40 h-40 flex items-center justify-center">
                  <div className="absolute inset-2 rounded-full bg-red-500/5 blur-xl group-hover:bg-red-500/10 transition-colors" />
                  
                  <svg className="w-full h-full drop-shadow-xl transform group-hover:scale-105 transition-transform duration-500" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="42" stroke="#F1F5F9" strokeWidth="6" />
                    <circle cx="50" cy="50" r="42" stroke="#B90E39" strokeWidth="6" strokeDasharray="260" strokeDashoffset="65" strokeLinecap="round" className="transform -rotate-90 origin-center" />
                    
                    {/* Efek Titik Simpul Cybernetic */}
                    <circle cx="50" cy="8" r="4" fill="#FBBF24" className="animate-ping" />
                    <circle cx="50" cy="8" r="2.5" fill="#FBBF24" />
                    
                    {/* Icon Centang Bold Premium */}
                    <path d="M 36 53 L 46 63 L 66 41" stroke="#B90E39" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                
                {/* Badge Identitas Modern Bawah */}
                <div className="mt-4 relative z-10 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-black tracking-widest text-[#B90E39] uppercase bg-red-50 px-3.5 py-1.5 rounded-full border border-red-100/70 shadow-sm group-hover:bg-[#B90E39] group-hover:text-white transition-all duration-300">
                    CORE HUB
                  </span>
                  <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-wider">SYSTEM ACTIVE</span>
                </div>
              </div>
            </div>

            {/* KOLOM KANAN: POIN 5 - 8 */}
            <div className="lg:col-span-4 space-y-6">
              {keuntunganKanan.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`group relative bg-white/75 backdrop-blur-md rounded-2xl border border-slate-200/60 p-5 shadow-sm transition-all duration-300 flex items-start gap-4 ${item.color} hover:-translate-y-1 hover:shadow-lg`}
                >
                  {/* Floating Number Tag */}
                  <span className="absolute top-2 right-3 text-[10px] font-mono font-bold text-slate-300 group-hover:text-[#B90E39]/40 transition-colors">
                    #0{idx + 5}
                  </span>

                  {/* Icon Box Dinamis */}
                  <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 shrink-0 shadow-inner group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {item.icon}
                  </div>
                  
                  <div className="space-y-1 pr-4">
                    <h3 className="text-sm font-black text-slate-800 tracking-wide group-hover:text-[#B90E39] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {item.desc}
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