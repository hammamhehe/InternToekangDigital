"use client";

import React from "react";

export default function CompleteMetaAdsMarketingPage() {
  const manfaatList = [
    {
      no: "01",
      title: "Jangkauan Luas Tanpa Batas",
      desc: "Menembus batasan geografis secara instan. Menghubungkan bisnis Anda langsung dengan jutaan calon pembeli potensial di seluruh penjuru Jakarta hingga skala nasional.",
      icon: "🌐",
      tag: "Global Reach",
      badgeColor: "bg-blue-500/10 text-blue-600 border-blue-200",
      accentBg: "from-blue-500/20 via-transparent to-transparent",
      span: "md:col-span-3"
    },
    {
      no: "02",
      title: "Targeting Super Spesifik",
      desc: "Bidik audiens berdasarkan demografi presisi, ketertarikan (minat), serta kebiasaan belanja mereka di media sosial secara akurat.",
      icon: "🎯",
      tag: "Laser-Targeted",
      badgeColor: "bg-rose-500/10 text-rose-600 border-rose-200",
      accentBg: "from-rose-500/20 via-transparent to-transparent",
      span: "md:col-span-3"
    },
    {
      no: "03",
      title: "Efisiensi Budget Maksimal",
      desc: "Setiap rupiah yang Anda keluarkan bekerja optimal. Anda bebas menentukan batasan anggaran harian tanpa biaya tersembunyi.",
      icon: "💰",
      tag: "High ROI",
      badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
      accentBg: "from-emerald-500/20 via-transparent to-transparent",
      span: "md:col-span-2"
    },
    {
      no: "04",
      title: "Pengukuran Kinerja Real-Time",
      desc: "Pantau pergerakan data impresi, jumlah klik, hingga konversi penjualan secara transparan langsung lewat dashboard analitik Meta.",
      icon: "📊",
      tag: "Data Driven",
      badgeColor: "bg-purple-500/10 text-purple-600 border-purple-200",
      accentBg: "from-purple-500/20 via-transparent to-transparent",
      span: "md:col-span-2"
    },
    {
      no: "05",
      title: "Interaksi Dua Arah",
      desc: "Membangun hubungan erat dengan calon pelanggan lewat kolom komentar, pesan langsung (DM), hingga konversi instan ke WhatsApp.",
      icon: "💬",
      tag: "High Engagement",
      badgeColor: "bg-pink-500/10 text-pink-600 border-pink-200",
      accentBg: "from-pink-500/20 via-transparent to-transparent",
      span: "md:col-span-2"
    },
    {
      no: "06",
      title: "Fleksibilitas Strategi Tinggi",
      desc: "Iklan kurang maksimal? Optimasi kreatif, ubah salinan iklan (copywriting), atau geser target pasar Anda kapan saja dengan sangat mudah.",
      icon: "⚡",
      tag: "Agile Scaling",
      badgeColor: "bg-amber-500/10 text-amber-600 border-amber-200",
      accentBg: "from-amber-500/20 via-transparent to-transparent",
      span: "md:col-span-2"
    },
    {
      no: "07",
      title: "Dominasi Brand Awareness",
      desc: "Buat produk Anda selalu membekas di ingatan konsumen dengan tayang konsisten di beranda utama Facebook & Instagram mereka.",
      icon: "🚀",
      tag: "Top of Mind",
      badgeColor: "bg-violet-500/10 text-violet-600 border-violet-200",
      accentBg: "from-violet-500/20 via-transparent to-transparent",
      span: "md:col-span-2"
    },
    {
      no: "08",
      title: "Eksistensi Digital Kuat",
      desc: "Pastikan bisnis Anda selalu selangkah lebih maju dibanding kompetitor dengan hadir di pusat keramaian ekosistem digital terbesar.",
      icon: "🏢",
      tag: "Always Active",
      badgeColor: "bg-indigo-500/10 text-indigo-600 border-indigo-200",
      accentBg: "from-indigo-500/20 via-transparent to-transparent",
      span: "md:col-span-2"
    },
    {
      no: "09",
      title: "Adaptif Terhadap Tren",
      desc: "Ubah materi iklan dengan cepat mengikuti momentum tren viral terbaru agar relevansi produk Anda selalu terjaga dengan baik.",
      icon: "🔄",
      tag: "Trend Responsive",
      badgeColor: "bg-teal-500/10 text-teal-600 border-teal-200",
      accentBg: "from-teal-500/20 via-transparent to-transparent",
      span: "md:col-span-4"
    },
  ];

  return (
    <div className="w-full bg-[#FAFAFA] text-slate-800 antialiased selection:bg-rose-100 selection:text-rose-900">
      
      {/* =========================================================================
          PART 1: HERO SECTION
         ========================================================================= */}
      <section className="relative bg-[#B90E39] text-white py-24 overflow-hidden flex items-center border-t border-white/10">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-600/10 to-transparent blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-30%] left-[-10%] w-[600px] h-[600px] rounded-full bg-black/20 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-8 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase tracking-widest text-amber-300 shadow-sm">
                🚀 Meta Ads Performance Solutions
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-yellow-100 to-amber-300">
                JASA IKLAN FACEBOOK <br /> INSTAGRAM ADS
              </h1>
              
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                <span className="text-[11px] font-bold px-3 py-1 bg-black/30 rounded-full border border-white/10">💰 Murah</span>
                <span className="text-[11px] font-bold px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">🛡️ Tepat Sasaran</span>
                <span className="text-[11px] font-bold px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30">⭐ Profesional</span>
              </div>

              <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-xl font-light">
                Solusi layanan iklan <span className="font-semibold text-white">Facebook</span> and <span className="font-semibold text-white">Instagram Ads</span>. Kami meriset data dan membuatkan konten kreatif inovatif guna menarik klik audiens yang <span className="font-semibold text-amber-300">tertarget secara spesifik</span> untuk melesatkan pertumbuhan bisnis Anda.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end w-full">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center group">
                <div className="absolute inset-12 rounded-full bg-purple-500/10 blur-2xl group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
                
                <div className="absolute top-6 left-12 w-12 h-12 bg-gradient-to-br from-amber-300 to-yellow-400 rounded-full shadow-lg flex items-center justify-center text-xl transform -rotate-12 animate-bounce" style={{ animationDuration: '4s' }}>
                  🚀
                </div>
                <div className="absolute top-12 right-10 w-10 h-10 bg-gradient-to-tr from-pink-500 to-rose-500 rounded-xl shadow-lg flex items-center justify-center text-lg transform rotate-12">
                  ❤️
                </div>
                <div className="absolute bottom-10 left-8 w-10 h-10 bg-gradient-to-br from-amber-300 to-yellow-500 rounded-full shadow-lg flex items-center justify-center text-xl">
                  📈
                </div>

                <div className="relative w-56 h-40 bg-gradient-to-b from-indigo-600 to-indigo-800 rounded-[24px] p-4 shadow-2xl border-t-2 border-indigo-400 flex flex-col items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                  <h3 className="text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white to-indigo-200">
                    META ADS
                  </h3>
                  <div className="w-10 h-0.5 bg-amber-400 rounded-full mt-1" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          PART 2: CONTENT SECTION (FIXED: PERBAIKAN TOTAL LAYOUT STICKY)
         ========================================================================= */}
      <section className="py-24 bg-[#F4F4F6] border-b border-slate-200 relative">
        {/* KUNCI UTAMA: Menggunakan items-stretch agar tinggi kolom kanan sama dengan kiri */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* SISI KIRI: Konten Panjang */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Opsi Alur Remote */}
            <div className="space-y-6">
              <span className="text-xs font-bold text-[#B90E39] bg-rose-50 border border-rose-200/60 px-3 py-1 rounded-md uppercase tracking-wider inline-block shadow-sm">
                💼 Fleksibilitas Tanpa Batas
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Kerja Cepat Secara <span className="text-[#B90E39]">Remote & Profesional</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-light">
                Kami menyediakan Jasa Iklan Facebook Instagram ads terpercaya untuk area Jakarta, Bogor, Depok, Tangerang, Bekasi, hingga Karawang. Seluruh koordinasi, riset audience, penentuan target, hingga review laporan dapat dieksekusi secara remote lewat video meeting berkala untuk menghemat waktu Anda.
              </p>

              {/* Alur Langkah */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative">
                {[
                  { step: "01", title: "Virtual Consultation", desc: "Menganalisa target buyer persona dan model bisnis lewat Zoom meeting.", icon: "💻" },
                  { step: "02", title: "Creative & Asset Setup", desc: "Penyusunan materi desain, ad-copywriting kreatif, serta pembuatan Landing Page.", icon: "🎨" },
                  { step: "03", title: "Monitoring & Report", desc: "Iklan diaktifkan, dipantau harian, dan dilaporkan secara berkala.", icon: "📊" },
                ].map((item, i) => (
                  <div key={i} className="relative bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-slate-300 hover:shadow-md transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-lg shadow-inner mb-3 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-black text-[#B90E39]/80 tracking-widest font-mono uppercase">Langkah {item.step}</span>
                    <h4 className="font-extrabold text-slate-900 text-sm mt-1">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1.5 font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento Grid Manfaat */}
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">
                  Mengapa Harus Menggunakan <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B90E39] to-rose-600">Facebook & Instagram Ads?</span>
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm font-light">
                  Beriklan di platform raksasa Meta memberikan keunggulan kompetitif yang terukur untuk pertumbuhan omzet bisnis Anda:
                </p>
              </div>

              {/* Grid Bento */}
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                {manfaatList.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`group relative bg-white p-6 rounded-3xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between overflow-hidden ${item.span}`}
                  >
                    <div className={`absolute top-0 left-0 w-32 h-32 bg-gradient-to-br ${item.accentBg} rounded-br-full blur-xl opacity-50 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none`} />

                    <div className="space-y-4 relative z-10">
                      <div className="flex items-center justify-between">
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shadow-xs ${item.badgeColor}`}>
                          {item.icon}
                        </span>
                        <span className="text-xs font-black tracking-wider text-slate-300 font-mono">
                          {item.no}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight leading-snug">
                            {item.title}
                          </h4>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold tracking-wider uppercase border ${item.badgeColor}`}>
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed font-light">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* SISI KANAN: TERKUNCI STICKY TANPA DELAY */}
          <div className="lg:col-span-4 w-full relative">
            <div className="lg:sticky lg:top-8 space-y-6">
              
              {/* Flyer 1: Jasa Strategis Meta Ads */}
              <div className="bg-gradient-to-br from-[#EA8923] to-[#D45934] text-white p-6 rounded-[2rem] shadow-xl border border-amber-600/20 space-y-5 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-xl" />
                <div className="text-center">
                  <span className="text-[9px] font-black tracking-widest bg-black/15 px-3 py-1 rounded-full text-amber-200">OFFICIAL PARTNER</span>
                  <h3 className="text-xl font-black mt-2 tracking-tight uppercase">JASA STRATEGIS META ADS</h3>
                </div>
                <p className="text-xs text-amber-50 leading-relaxed text-center font-light">
                  Platform Meta menjangkau lebih dari 130 Juta pengguna aktif di Indonesia. Iklan Anda akan otomatis tayang di Instagram, Facebook, & Messenger secara presisi.
                </p>
                
                <div className="bg-black/10 p-4 rounded-2xl border border-white/5 space-y-3">
                  <h5 className="text-[10px] font-black text-amber-200 uppercase tracking-widest text-center">🎯 Alur Kampanye Anda</h5>
                  <div className="space-y-3 text-[11px] font-light">
                    {[
                      { step: "1", title: "Budgeting", desc: "Atur budget efisien minim risiko." },
                      { step: "2", title: "Assesment & Analisa", desc: "Riset segmentasi pembeli potensial." },
                      { step: "3", title: "Creative Setup", desc: "Desain konten visual & copywriting." },
                      { step: "4", title: "Running & Optimasi", desc: "Aktivasi serta monitoring berkala." },
                      { step: "5", title: "Data Report", desc: "Evaluasi data performa transparan." }
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start">
                        <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-bold shrink-0">{step.step}</span>
                        <div>
                          <span className="font-bold text-white block text-xs">{step.title}</span>
                          <span className="text-amber-100/80 text-[10px]">{step.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 bg-[#E51D24] hover:bg-red-600 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95 border-b-4 border-red-800">
                  KONSULTASI GRATIS
                </button>
              </div>

              {/* Flyer 2: Fasilitas Tambahan */}
              <div className="bg-[#0A1128] text-white p-6 md:p-8 rounded-[2rem] shadow-xl border border-slate-800 space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                  <span className="text-3xl p-3 bg-slate-900 rounded-2xl w-fit">🎁</span>
                  <div>
                    <h4 className="text-xs font-mono text-sky-400 font-bold uppercase tracking-widest">All-In-One Benefits</h4>
                    <h3 className="text-lg font-extrabold text-slate-100">Fasilitas Tambahan Kami</h3>
                  </div>
                </div>
                
                <p className="text-sm text-slate-300 leading-relaxed font-light border-l-2 border-sky-500 pl-4">
                  Kami tidak hanya menyalakan iklan, kami merancang strategi konversi secara menyeluruh.
                </p>
                
                <div className="grid grid-cols-2 gap-3 text-center">
                  {["DATA RISET", "COPYWRITING", "LANDING PAGE", "DATA REPORT"].map((label, idx) => (
                    <div 
                      key={idx} 
                      className="p-4 bg-slate-900/50 hover:bg-slate-800 rounded-xl border border-slate-700/50 transition-all cursor-default"
                    >
                      <span className="text-[10px] sm:text-xs font-black text-slate-200 tracking-wider">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          PART 3: FAKTOR BIAYA IKLAN
         ========================================================================= */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
              💸 Transparansi Budget Kampanye
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Bagaimana Rincian Biaya <br />
              <span className="text-[#B90E39]">Iklan Meta Ditentukan?</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-light">
              Sistem periklanan Facebook & Instagram Ads menggunakan mekanisme **Lelang Real-Time**. Meskipun Anda memegang kendali penuh atas limit anggaran harian, efektivitas biaya kampanye Anda akan sangat bergantung pada 5 elemen penentu berikut:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="group bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-xl font-bold font-sans">01</span>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-blue-500 uppercase bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">Objective</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">Tujuan Kampanye Iklan</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                  Sistem lelang menyesuaikan target sasaran Anda. Iklan yang mengarah langsung ke konversi pembelian (*Purchase*) memerlukan algoritma khusus dibandingkan promosi tingkat kunjungan atau tayangan video biasa.
                </p>
              </div>
            </div>

            <div className="group bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-rose-300 hover:shadow-2xl hover:shadow-rose-500/5 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center text-xl font-bold font-sans">02</span>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-rose-500 uppercase bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100">Demographic</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-rose-600 transition-colors">Segmentasi Target Pasar</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                  Membidik target pasar yang terlalu luas di Jakarta akan memperketat kompetisi lelang. Dengan memfokuskan parameter minat (*Interest*) audiens yang tepat sasaran, alokasi budget akan jauh lebih efisien.
                </p>
              </div>
            </div>

            <div className="group bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-amber-300 hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center text-xl font-bold font-sans">03</span>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-amber-500 uppercase bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100">Momentum</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">Waktu & Pola Musiman</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                  Siklus persaingan lelang dapat melonjak pada jam sibuk, libur akhir pekan, atau selama festival belanja tertentu (misalnya Harbolnas). Pemilihan jadwal yang strategis memegang andil penting dalam kontrol biaya harian.
                </p>
              </div>
            </div>

            <div className="group bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 flex flex-col justify-between lg:col-span-1 md:col-span-2">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-xl font-bold font-sans">04</span>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-emerald-500 uppercase bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">Quality Score</span>
                </div>
                <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">Skor Relevansi Iklan</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                  Algoritma Meta memprioritaskan iklan dengan konten menarik yang disukai pemirsa. Desain visual estetik dikombinasikan dengan interaksi positif audiens membuat biaya per klik (CPC) Anda menjadi jauh lebih hemat.
                </p>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-[#0A1128] to-[#121F48] text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between lg:col-span-2 md:col-span-2">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl">📊</span>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-amber-300 uppercase bg-white/10 px-2.5 py-1 rounded-md border border-white/10">Full Dashboard Access</span>
                </div>
                <h4 className="text-lg font-extrabold text-white">Pantau Metrik Real-Time Melalui Ads Manager</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  Kami memandu Anda dalam mengatur anggaran harian serta limit kampanye (*Daily Budget Cap*) agar pengeluaran budget dapat terpantau transparan melalui metrik CPC (Cost Per Click) maupun CPM (Cost Per Impression) tanpa risiko boncos.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs font-mono text-slate-400">Toekang Digital Advertising</span>
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1">Efisien & Terarah ⚡</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          PART 4: INFOGRAFIS AGENSI
         ========================================================================= */}
      <section className="py-24 bg-[#FAFAFA] border-t border-slate-200 px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-lg overflow-hidden flex flex-col items-center justify-center min-h-[350px]">
          
          <div className="text-center space-y-4">
            <div className="text-slate-300 text-5xl">🖼️</div>
            <p className="text-slate-400 text-sm font-medium tracking-wide">
              [ Tempatkan Gambar / Infografis Banner Anda di Sini ]
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}