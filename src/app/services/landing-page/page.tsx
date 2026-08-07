"use client";

import Link from "next/link";

export default function LandingPageService() {
  // 1. Data Kenapa Harus Landing Page
  const reasons = [
    { 
      title: "Meningkatkan Konversi", 
      icon: "🎯", 
      desc: "Bidik konsumen dengan kategori spesifik seperti demografi, minat, dan lokasi. Target lebih presisi untuk konversi yang meroket." 
    },
    { 
      title: "Efektivitas Iklan Maksimal", 
      icon: "📈", 
      desc: "Landing page adalah senjata utama saat Anda menjalankan kampanye iklan di Google Ads, Facebook Ads, Instagram, maupun TikTok Ads." 
    },
    { 
      title: "Database Konsumen", 
      icon: "📊", 
      desc: "Pemasangan pixel & kode tracking memudahkan Anda merekam data audiens dan melakukan retargeting iklan di kemudian hari." 
    },
    { 
      title: "Online Non-Stop 24/7", 
      icon: "🌍", 
      desc: "Mesin pencetak uang Anda tak pernah tidur. Bisnis beroperasi serba otomatis dan dapat diakses dari seluruh dunia kapan pun." 
    },
    { 
      title: "Edukasi Prospek Otomatis", 
      icon: "🤖", 
      desc: "Biar Landing Page yang bercerita. Tak perlu repot menjelaskan detail produk yang sama berulang kali lewat chat manual." 
    },
  ];

  // 2. Data Keuntungan Toekang Digital
  const advantages = [
    { 
      title: "EXPERT TEAM", 
      desc: "Digarap langsung oleh praktisi berpengalaman di bidang IT, Digital Marketing, dan pengembangan Startup Bisnis." 
    },
    { 
      title: "HYPER-FOCUS DESIGN", 
      desc: "Struktur visual didesain menggunakan ilmu psikologi marketing agar pengunjung fokus menekan tombol CTA Anda." 
    },
    { 
      title: "FOLLOW-UP ENGINE", 
      desc: "Terintegrasi sistem tracking data (Behavior, Interest, Demography) untuk mem-follow up prospek secara otomatis lewat iklan." 
    },
    { 
      title: "SEO ON-PAGE READY", 
      desc: "Konfigurasi standar SEO Google agar Landing Page Anda tetap ramah mesin pencari dan mudah diindeks." 
    },
    { 
      title: "PREMIUM COPYWRITING", 
      desc: "Bonus teknik penulisan (copywriting) yang menghipnotis, disesuaikan dengan gaya bahasa target market bisnis Anda." 
    },
  ];

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#B80B38] to-[#800726] py-20 lg:py-28 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[30rem] h-[30rem] bg-amber-400/15 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-bold text-xs uppercase tracking-widest shadow-xl">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Pro Business Solution
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.1]">
              LANDING PAGE <br/>
              <span className="text-amber-300 relative inline-block mt-3">
                OPTIMIZATION
                <span className="absolute bottom-1 left-0 w-full h-2 sm:h-3 bg-amber-300/30 rounded-full"></span>
              </span>
            </h1>
            
            <p className="text-white/85 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Ubah klik menjadi pelanggan. Solusi layanan desain dan optimasi Landing Page berkonversi tinggi untuk meroketkan omset bisnis Anda.
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-center mt-12 lg:mt-0">
            <div className="w-full max-w-[350px] sm:max-w-[450px] relative z-10 transform hover:scale-105 transition-transform duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" 
                 alt="Landing Page Optimization" 
                 className="w-full h-auto rounded-[2rem] border-[10px] border-slate-900/90 object-cover aspect-[4/3] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
               />
               <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-tr from-amber-500 to-amber-300 rounded-3xl shadow-2xl flex items-center justify-center text-5xl animate-bounce" style={{ animationDuration: '3s' }}>🚀</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEFINISI & ILUSTRASI LANDING PAGE (Clean Corporate Style) */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Teks Penjelasan (Kiri) */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[#B80B38] font-bold text-sm uppercase tracking-widest mb-2">
              <span className="w-8 h-[2px] bg-[#B80B38] hidden lg:block"></span>
              Fondasi Digital Marketing
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Apa Itu <br className="hidden lg:block"/><span className="text-[#B80B38]">Landing Page?</span>
            </h2>
            
            <div className="space-y-4 text-slate-600 font-medium text-base sm:text-lg leading-relaxed text-justify lg:text-left">
              <p>
                Secara sederhana, Landing Page adalah <strong className="text-slate-900">brosur digital bisnis Anda</strong>. Bedanya dengan website biasa, Landing Page didesain fokus pada satu halaman spesifik tanpa menu navigasi yang membingungkan.
              </p>
              <p>
                Tujuan utamanya hanya satu: menggiring pengunjung untuk melakukan tindakan (Call To Action), seperti menghubungi kontak bisnis Anda, mengisi form pemesanan, atau membeli produk secara langsung.
              </p>
            </div>

            {/* Note Box */}
            <div className="mt-8 bg-white border border-slate-200 border-l-4 border-l-[#B80B38] p-5 sm:p-6 rounded-r-xl shadow-sm text-left">
              <p className="text-slate-700 font-medium text-sm md:text-base leading-relaxed">
                <strong className="text-slate-900 block mb-1">💡 Senjata Rahasia:</strong> 
                Halaman ini akan memancarkan potensi maksimalnya ketika dipadukan dengan kampanye iklan berbayar seperti Google Ads, Facebook Ads, atau TikTok Ads.
              </p>
            </div>
          </div>

          {/* Ilustrasi Browser Mockup (Kanan - Clean & Realistic) */}
          <div className="relative w-full max-w-xl mx-auto lg:mx-0">
            {/* Dekorasi kotak abu-abu di belakang */}
            <div className="absolute -inset-4 bg-slate-200/50 rounded-3xl transform rotate-3 z-0 hidden sm:block"></div>
            
            <div className="relative z-10 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
              
              {/* Header Browser (Minimalist Grey) */}
              <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-slate-200">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="mx-auto bg-white px-8 lg:px-16 py-1.5 rounded-md shadow-sm border border-slate-200 text-[10px] sm:text-xs text-slate-400 flex items-center gap-2">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                  toekangdigital.id/promo
                </div>
              </div>

              {/* Konten Gambar Placeholder (Bisa kamu ganti nanti dengan desain landing page asli) */}
              <div className="bg-slate-100 relative aspect-[4/3] sm:aspect-video overflow-hidden group">
                 <img 
                   src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200" 
                   alt="Contoh Anatomi Landing Page" 
                   className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent pointer-events-none"></div>
              </div>

            </div>
          </div>
          
        </div>
      </section>

      {/* 3. KENAPA HARUS LANDING PAGE (Grid Card Interaktif) */}
      <section className="py-24 bg-white border-y border-slate-100 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Kenapa Bisnis Anda Harus <br className="hidden md:block" /> Membuat <span className="text-[#B80B38]">Landing Page?</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, i) => (
              <div key={i} className="group bg-[#FEF5E4]/50 hover:bg-[#B80B38] p-8 lg:p-10 rounded-[2rem] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(184,11,56,0.4)] border border-amber-100/50 hover:border-[#B80B38] flex flex-col cursor-default">
                <div className="w-16 h-16 bg-white group-hover:bg-white/20 rounded-2xl flex items-center justify-center text-3xl mb-8 shadow-sm transition-colors">
                  <span className="group-hover:scale-125 transition-transform duration-300">{reason.icon}</span>
                </div>
                <h4 className="font-black text-2xl text-slate-900 group-hover:text-white mb-4 transition-colors">{reason.title}</h4>
                <p className="text-slate-600 group-hover:text-white/90 font-medium leading-relaxed transition-colors">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KEUNTUNGAN MENGGUNAKAN SOLUSI KAMI (List Eksklusif) */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-3">Keuntungan Menggunakan</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#B80B38]">
            Solusi Pembuatan Landing Page <br/> Dari Kami?
          </h2>
        </div>

        <div className="space-y-6">
          {advantages.map((adv, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-start gap-6 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-[#B80B38] hover:shadow-lg transition-all duration-300 group">
              <div className="shrink-0 w-14 h-14 rounded-full bg-slate-50 group-hover:bg-[#B80B38] flex items-center justify-center transition-colors border border-slate-100 group-hover:border-[#B80B38]">
                <span className="text-[#B80B38] group-hover:text-white font-black text-xl transition-transform group-hover:rotate-12">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </span>
              </div>
              <div className="pt-2">
                <h4 className="font-black text-xl text-slate-900 mb-2 uppercase tracking-wide group-hover:text-[#B80B38] transition-colors">{adv.title}</h4>
                <p className="text-slate-600 font-medium leading-relaxed text-base md:text-lg">{adv.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA SECTION (Voucher Sultan) */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[0] h-[0] border-l-[40px] border-r-[40px] border-t-[40px] border-l-transparent border-r-transparent border-t-[#FEF5E4]" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#B80B38] to-amber-400 rounded-[3rem] blur-[50px] opacity-30 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none"></div>

            <div className="relative bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-slate-700 rounded-[3rem] p-10 md:p-16 text-center shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#B80B38] via-amber-400 to-[#B80B38]"></div>
              
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tight">
                Siap Melipatgandakan <br className="hidden md:block" />
                <span className="text-amber-400">Konversi Bisnis Anda?</span>
              </h2>
              
              <p className="text-slate-300 font-medium mb-12 text-lg md:text-xl max-w-2xl mx-auto">
                Jangan biarkan traffic iklan Anda terbuang sia-sia. Mulai bangun Landing Page berkinerja tinggi bersama ahlinya sekarang juga.
              </p>

              <button className="bg-gradient-to-r from-[#B80B38] to-[#ff1e56] hover:from-[#96092e] hover:to-[#B80B38] text-white font-black px-8 md:px-12 py-5 rounded-2xl shadow-[0_10px_20px_-5px_rgba(184,11,56,0.6)] transition-all duration-300 hover:-translate-y-2 hover:scale-105 uppercase tracking-widest text-sm md:text-base border border-[#ff1e56]/30 flex items-center justify-center gap-3 mx-auto">
                <span>Hubungi Kami Sekarang Juga</span>
                <span className="text-xl">➔</span>
              </button>
              <p className="text-amber-400/80 font-bold text-sm mt-6 uppercase tracking-widest">Untuk Penawaran Harga Terbaik</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}