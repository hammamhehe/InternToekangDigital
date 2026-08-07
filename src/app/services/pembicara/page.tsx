"use client";

import React from "react";

export default function PembicaraDigitalMarketingPage() {
  return (
    <div className="w-full bg-[#FAFAFA] text-slate-800 antialiased selection:bg-rose-100 selection:text-rose-900">
      
      {/* =========================================================================
          PART 1: HERO SECTION (Gbr Sedang/Pas & Lebih Rapi)
         ========================================================================= */}
      <section className="relative bg-[#B90E39] text-white py-20 overflow-hidden flex items-center border-t border-white/10">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-600/10 to-transparent blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-30%] left-[-10%] w-[600px] h-[600px] rounded-full bg-black/20 blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Teks Hero */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase tracking-widest text-amber-300 shadow-sm">
                🎙️ Professional Speaker & Workshop
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-yellow-100 to-amber-300">
                Pembicara Workshop <br /> Digital Marketing Profesional <br />
                <span className="text-white text-xl sm:text-2xl font-bold normal-case tracking-normal block mt-1 opacity-90">
                  dari Toekang Digital
                </span>
              </h1>
              
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                <span className="text-[11px] font-bold px-3 py-1 bg-black/30 rounded-full border border-white/10">📈 Aplikatif</span>
                <span className="text-[11px] font-bold px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">💡 Solutif</span>
                <span className="text-[11px] font-bold px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30">⭐ Berpengalaman</span>
              </div>

              <p className="text-white/85 text-xs sm:text-sm leading-relaxed max-w-xl font-light">
                Kunci Sukses Bisnis di Era Online. Dapatkan kurikulum materi eksklusif berbasis studi kasus riil lapangan untuk mencetak tim pemasaran yang adaptif dan siap mendominasi pasar digital.
              </p>
            </div>

            {/* Kolom Kanan: Gambar Pembicara (Ukuran Proporsional & Pas) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
              <div className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-900/40 border-4 border-white/30 group transition-all duration-300 hover:border-white/50 hover:shadow-rose-950/20">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 pointer-events-none" />
                <img 
                  src="/services/pembicara/pelatihan.jpg" 
                  alt="Pembicara Workshop Digital Marketing Profesional" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = document.createElement('div');
                      fallback.className = "absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center space-y-2 font-sans";
                      fallback.innerHTML = `<span class="text-5xl animate-bounce">👨‍💼</span><span class="text-xs font-black tracking-wider text-amber-300 uppercase">[ FOTO PEMBICARA ]</span>`;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          PART 2: CONTENT SECTION (MENGAPA TOEKANG DIGITAL & KOMITMEN)
         ========================================================================= */}
      <section className="py-24 bg-[#FAF6F0] border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-24">
          
          {/* Header Visi Misi Tengah */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Mengapa <span className="text-[#B90E39]">Toekang Digital?</span>
            </h2>
            <div className="w-12 h-1 bg-[#B90E39] mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
              Visi Kami Adalah Untuk Menjadi Perusahaan Digital dan IT Terbaik Bertaraf Nasional dan Internasional. 
              Misi Kami Memberikan Pelayanan dan Solusi Terbaik Kepada Klien Secara Berkesinambungan. 
              Menciptakan produk-produk berkualitas dan inovatif sesuai perkembangan iptek.
            </p>
          </div>

          {/* Blok Komitmen Kami */}
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-center space-y-3 max-w-2xl mx-auto relative">
              {/* TULISAN PELAYANAN: Diperkecil, diperjelas warnanya agar kontras */}
              <span className="text-xs font-black tracking-widest text-[#B90E39] uppercase bg-rose-100/85 px-3.5 py-1.5 rounded-md inline-block shadow-sm">
                Pelayanan & Dedikasi
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
                Komitmen Kami Untuk Anda
              </h3>
              <div className="w-16 h-0.5 bg-[#B90E39] mx-auto mt-2" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal pt-2">
                Dengan menghadirkan pembicara workshop digital marketing yang berpengalaman, Toekang Digital memastikan setiap sesi workshop berjalan dengan kualitas terbaik:
              </p>
            </div>

            {/* Alternating Flowing Timeline */}
            <div className="relative border-l-2 border-dashed border-rose-300/80 ml-4 md:ml-32 space-y-12">
              
              {/* Item 1 */}
              <div className="relative pl-8 md:pl-12 group transition-all duration-300 hover:translate-x-1">
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-[#B90E39] text-[#B90E39] flex items-center justify-center font-black text-xs shadow-md group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  01
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#B90E39] bg-rose-100/70 px-2.5 py-1 rounded-full tracking-wider animate-pulse">
                    ⚡ INTERACTIVE SYSTEM
                  </span>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-[#B90E39] transition-colors duration-200">Interaktif</h4>
                  <p className="text-sm text-slate-600 max-w-xl leading-relaxed italic">
                    “Bukan hanya sekadar teori satu arah, melainkan sesi interaktif yang penuh dengan studi kasus nyata di lapangan.”
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="relative pl-8 md:pl-12 group transition-all duration-300 hover:translate-x-1">
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-[#B90E39] text-[#B90E39] flex items-center justify-center font-black text-xs shadow-md group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  02
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#B90E39] bg-rose-100/70 px-2.5 py-1 rounded-full tracking-wider">
                    🤖 MODERN UPDATE
                  </span>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-[#B90E39] transition-colors duration-200">Up to Date</h4>
                  <p className="text-sm text-slate-600 max-w-xl leading-relaxed italic">
                    “Mengikuti tren industri paling mutakhir seperti AI Marketing, TikTok Ads, serta optimasi ekosistem media sosial terkini.”
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative pl-8 md:pl-12 group transition-all duration-300 hover:translate-x-1">
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-[#B90E39] text-[#B90E39] flex items-center justify-center font-black text-xs shadow-md group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  03
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#B90E39] bg-rose-100/70 px-2.5 py-1 rounded-full tracking-wider">
                    🛠️ HANDS-ON PRACTICE
                  </span>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-[#B90E39] transition-colors duration-200">Praktis</h4>
                  <p className="text-sm text-slate-600 max-w-xl leading-relaxed italic">
                    “Peserta tidak hanya mendengarkan, melainkan langsung praktek membuat konten, merancang iklan, hingga melakukan analisis data real-time.”
                  </p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="relative pl-8 md:pl-12 group transition-all duration-300 hover:translate-x-1">
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white border-2 border-[#B90E39] text-[#B90E39] flex items-center justify-center font-black text-xs shadow-md group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  04
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-[#B90E39] bg-rose-100/70 px-2.5 py-1 rounded-full tracking-wider">
                    🎯 TARGET ORIENTED
                  </span>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-[#B90E39] transition-colors duration-200">Relevan</h4>
                  <p className="text-sm text-slate-600 max-w-xl leading-relaxed italic">
                    “Materi dirancang agar adaptif dan sesuai kebutuhan UMKM, startup, korporasi besar, serta selalu fleksibel mengikuti perkembangan zaman.”
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          PART 3: TIM PENGAJAR
         ========================================================================= */}
      <section className="py-24 bg-[#FAFAFA] border-b border-slate-200 relative">
        <div className="max-w-5xl mx-auto px-6 space-y-16">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold px-3 py-1 bg-rose-50 text-[#B90E39] rounded-full uppercase tracking-widest">
              Expert Instructors
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Siapa Pengajarnya?
            </h2>
            <div className="w-12 h-0.5 bg-[#B90E39] mx-auto" />
          </div>

          {/* Stacked Cards Pengajar ke Bawah */}
          <div className="space-y-8 max-w-3xl mx-auto">
            
            {/* Pengajar 1: Dhanny Ardiansyah */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.02)] border border-slate-100 hover:border-slate-200/80 flex flex-col md:flex-row items-center gap-8 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-rose-50/40 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden border-4 border-white shadow-lg bg-slate-100 relative z-10 ring-4 ring-rose-50">
                <img 
                  src="/images/pengajar/dhanny.jpg" 
                  alt="Dhanny Ardiansyah" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"; }}
                />
              </div>

              <div className="flex-1 space-y-4 text-center md:text-left relative z-10 w-full">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Dhanny Ardiansyah</h3>
                  <p className="text-sm font-bold text-[#B90E39] tracking-wide uppercase">Direktur Utama</p>
                </div>
                
                <div className="border-t border-slate-100/80 pt-4 space-y-3">
                  <h4 className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">Career Path :</h4>
                  <div className="text-xs text-slate-600 space-y-2 leading-relaxed font-light">
                    <p className="flex items-start gap-2 justify-center md:justify-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B90E39] mt-1.5 shrink-0" />
                      <span><span className="font-semibold text-slate-800">2020 - Present :</span> Owner & CEO PT. Toekang Digital Indonesia</span>
                    </p>
                    <p className="flex items-start gap-2 justify-center md:justify-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B90E39] mt-1.5 shrink-0" />
                      <span><span className="font-semibold text-slate-800">2021 - Present :</span> Kepala, Pesantren Quran IT Al Mahir</span>
                    </p>
                    <p className="flex items-start gap-2 justify-center md:justify-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B90E39] mt-1.5 shrink-0" />
                      <span>Founder GooDigitalEdu</span>
                    </p>
                    <p className="flex items-start gap-2 justify-center md:justify-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B90E39] mt-1.5 shrink-0" />
                      <span><span className="font-semibold text-slate-800">2016 - 2021 :</span> CIO - PT. Skynosoft Portal Prima</span>
                    </p>
                    <p className="flex items-start gap-2 justify-center md:justify-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B90E39] mt-1.5 shrink-0" />
                      <span><span className="font-semibold text-slate-800">2007 - 2016 :</span> IT Manager - PT. Aston Graphindo Indonesia</span>
                    </p>
                  </div>
                </div>

                <div className="flex justify-center md:justify-start gap-2.5 pt-1">
                  {["🌐", "🔗", "✉️"].map((icon, idx) => (
                    <button key={idx} className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#B90E39] text-slate-500 hover:text-white flex items-center justify-center text-xs transition-colors duration-300 border border-slate-100">
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pengajar 2: Dani Setiawan */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.02)] border border-slate-100 hover:border-slate-200/80 flex flex-col md:flex-row items-center gap-8 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-rose-50/40 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden border-4 border-white shadow-lg bg-slate-100 relative z-10 ring-4 ring-rose-50">
                <img 
                  src="/images/pengajar/dani.jpg" 
                  alt="Dani Setiawan" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200"; }}
                />
              </div>

              <div className="flex-1 space-y-4 text-center md:text-left relative z-10 w-full">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Dani Setiawan</h3>
                  <p className="text-sm font-bold text-[#B90E39] tracking-wide uppercase">Digital Marketing Lead</p>
                </div>
                
                <div className="border-t border-slate-100/80 pt-4">
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    Berfokus pada strategi akselerasi konversi, pengelolaan kampanye iklan berbayar lintas platform, serta optimalisasi ROI kampanye digital.
                  </p>
                </div>

                <div className="flex justify-center md:justify-start gap-2.5 pt-1">
                  {["🌐", "🔗", "✉️"].map((icon, idx) => (
                    <button key={idx} className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#B90E39] text-slate-500 hover:text-white flex items-center justify-center text-xs transition-colors duration-300 border border-slate-100">
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pengajar 3: Mutiara Shaleha */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.02)] border border-slate-100 hover:border-slate-200/80 flex flex-col md:flex-row items-center gap-8 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-rose-50/40 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden border-4 border-white shadow-lg bg-slate-100 relative z-10 ring-4 ring-rose-50">
                <img 
                  src="/images/pengajar/mutiara.jpg" 
                  alt="Mutiara Shaleha" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"; }}
                />
              </div>

              <div className="flex-1 space-y-4 text-center md:text-left relative z-10 w-full">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Mutiara Shaleha</h3>
                  <p className="text-sm font-bold text-[#B90E39] tracking-wide uppercase">Social Media Ads Spesialis</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">PT. Toekang Digital Indonesia</p>
                </div>
                
                <div className="border-t border-slate-100/80 pt-4">
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    Berpengalaman dalam mengelola budget iklan, riset target audiens berpresisi tinggi, serta merancang visual & copy iklan social media ads yang persuasif.
                  </p>
                </div>

                <div className="flex justify-center md:justify-start gap-2.5 pt-1">
                  {["🌐", "🔗", "✉️"].map((icon, idx) => (
                    <button key={idx} className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#B90E39] text-slate-500 hover:text-white flex items-center justify-center text-xs transition-colors duration-300 border border-slate-100">
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          PART 4: SECTION APA SAJA KELASNYA? (TIDAK KELIHATAN AI & HUMANIS)
         ========================================================================= */}
      <section className="py-24 bg-[#FAF6F0] border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center">
          
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold px-3 py-1 bg-[#B90E39]/10 text-[#B90E39] rounded-full uppercase tracking-wider">
              Pilihan Program
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Materi Kelas Praktis & Siap Pakai
            </h2>
            <div className="w-12 h-0.5 bg-[#B90E39] mx-auto" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
              Kurikulum fleksibel yang dirancang khusus dari pengalaman nyata di lapangan, bukan sekadar teori teks book:
            </p>
          </div>

          {/* Desain Flowing Minimalis List (Human-written, No-AI vibes) */}
          <div className="w-full max-w-3xl space-y-2 relative before:absolute before:left-[23px] before:top-6 before:bottom-6 before:w-[1px] before:bg-slate-200">
            {[
              { 
                title: "Social Media Organic", 
                desc: "Bongkar rahasia bikin konten seru yang gampang menyebar dan mendatangkan pembeli tanpa harus bayar iklan sepeser pun.", 
                emoji: "📱" 
              },
              { 
                title: "Search Engine Optimization (SEO) Rakyat", 
                desc: "Cara taktis biar website bisnis nangkring di halaman pertama Google, biar calon pembeli yang aktif nyari produk langsung nemu bisnis Anda.", 
                emoji: "🔍" 
              },
              { 
                title: "Paid Ads (FB, IG, TikTok & Google Ads)", 
                desc: "Panduan praktis beriklan berbayar biar langsung banjir leads, lengkap dengan trik menghemat budget biar tidak boros.", 
                emoji: "💰" 
              },
              { 
                title: "Content & Copywriting yang Menjual", 
                desc: "Formula menulis kalimat penawaran yang bikin orang susah menolak, plus tips bikin ide konten harian dengan cepat.", 
                emoji: "✍️" 
              },
              { 
                title: "Membaca Data & Analisis Sederhana", 
                desc: "Cara gampang baca angka performa jualan biar Anda tidak tebak-tebakan saat bikin strategi promosi berikutnya.", 
                emoji: "📊" 
              },
              { 
                title: "Sistem ERP & Kerapihan Operasional", 
                desc: "Tips menyatukan data keuangan, stok barang, dan jualan biar operasional perusahaan berjalan mulus tanpa ribet.", 
                emoji: "🏢" 
              },
            ].map((item, index) => (
              <div 
                key={index} 
                className="group flex items-start gap-6 py-5 px-4 rounded-2xl hover:bg-[#B90E39]/5 transition-all duration-300 hover:translate-x-3 relative z-10"
              >
                {/* Ikon Bulat Penanda Aliran */}
                <div className="w-12 h-12 rounded-full bg-white text-lg flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-[#B90E39] group-hover:bg-[#B90E39] group-hover:text-white group-hover:scale-105 shadow-sm transition-all duration-300">
                  {item.emoji}
                </div>
                
                {/* Deskripsi Materi */}
                <div className="space-y-1 pt-1">
                  <h4 className="font-extrabold text-slate-900 text-base tracking-tight group-hover:text-[#B90E39] transition-colors duration-200">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed max-w-2xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CALL TO ACTION BUTTON (Premium, Berbayang, Efek Mengkilap & Sangat Menarik) */}
          <button className="relative group overflow-hidden mt-14 px-10 py-4 bg-gradient-to-r from-[#B90E39] via-[#d61c4e] to-[#9a0b2f] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 shadow-[0_10px_30px_rgba(185,14,57,0.35)] hover:shadow-[0_15px_40px_rgba(185,14,57,0.55)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 flex items-center gap-3">
            {/* Efek Kilatan Cahaya Menyapu */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] ease-out pointer-events-none" />
            
            <span className="text-sm">🎙️</span>
            <span>Undang Sebagai Pembicara</span>
          </button>

        </div>
      </section>

      {/* =========================================================================
          PART 5: GALLERY PELATIHAN, BOOTCAMP, COURSE
         ========================================================================= */}
      <section className="py-24 bg-white border-b border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12">
          
          {/* Section Header */}
          <div className="text-center space-y-3">
            <span className="text-[11px] font-bold px-3 py-1 bg-rose-50 text-[#B90E39] rounded-full border border-rose-100 uppercase tracking-widest">
              📸 Event Documentation
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Gallery Pelatihan, Bootcamp, & Course
            </h2>
            <div className="w-12 h-0.5 bg-[#B90E39] mx-auto" />
          </div>

          {/* Grid Galeri */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            
            {/* KOLOM KIRI */}
            <div className="lg:col-span-3 group relative rounded-[1.5rem] overflow-hidden bg-slate-900 shadow-lg aspect-[3/4] lg:aspect-auto border border-slate-100 hover:shadow-rose-900/10 hover:shadow-2xl hover:border-[#B90E39]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-95" />
              <img 
                src="/images/gallery/main-left.jpg" 
                alt="Dokumentasi Seminar Utama" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400"; }}
              />
              <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-white font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Video
              </div>
              <div className="absolute bottom-5 left-5 right-5 z-20 text-white space-y-1.5">
                <span className="px-2 py-0.5 bg-[#B90E39] text-[9px] font-bold rounded-full uppercase tracking-widest">Live Workshop</span>
                <p className="text-xs text-slate-300 font-mono">Duration 0:45</p>
                <h4 className="font-extrabold text-sm sm:text-base tracking-tight leading-snug">Workshop Interactive Session</h4>
              </div>
            </div>

            {/* KOLOM TENGAH */}
            <div className="lg:col-span-3 group relative rounded-[1.5rem] overflow-hidden bg-slate-900 shadow-lg aspect-[3/4] lg:aspect-auto border border-slate-100 hover:shadow-rose-900/10 hover:shadow-2xl hover:border-[#B90E39]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-95" />
              <img 
                src="/images/gallery/main-center.jpg" 
                alt="Sesi Foto Bersama" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=400"; }}
              />
              <div className="absolute bottom-6 left-5 right-5 z-20 text-white text-center space-y-2">
                <h3 className="text-lg font-black tracking-tight drop-shadow-md">Seminar Digital Marketing</h3>
                <p className="text-[10px] font-extrabold text-amber-300 uppercase tracking-widest bg-black/50 inline-block px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                  Sesi Foto Bersama
                </p>
              </div>
            </div>

            {/* KOLOM KANAN */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { title: "Pelatihan Website Development", desc: "Univ. Muhammadiyah Sidoarjo" },
                { title: "Bootcamp Konten Kreator", desc: "Toekang Digital Studio" },
                { title: "Pelatihan Social Media Ads", desc: "Sekolah Bisnis Industri" },
                { title: "Pelatihan Content Creator", desc: "Prakerja Class" },
                { title: "Pelatihan SEO GoFIT", desc: "Kampus UMKM 100+ Surabaya" },
                { title: "Sesi Pelatihan Manajemen", desc: "Dewan Guru BBL, Sidoarjo" },
                { title: "Seminar UI & UX", desc: "Toekang Digital Academy" },
                { title: "Pelatihan Digital Marketing", desc: "Kecamatan Sukomanunggal" },
                { title: "Pelatihan Bisnis Mahasiswa", desc: "Fakultas Entrepreneur Surabaya" },
                { title: "Coding & Backend Class", desc: "IT Developer Bootcamp" },
                { title: "Fullstack Developer Mentoring", desc: "Lab Komputer Center" },
                { title: "E-RP System Implementation", desc: "Corporate Training" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl overflow-hidden border border-slate-200/50 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-md hover:border-[#B90E39]/40 flex flex-col group transition-all duration-300"
                >
                  <div className="aspect-video w-full bg-slate-100 overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300 z-10" />
                    <img 
                      src={`/images/gallery/thumb-${index + 1}.jpg`} 
                      alt={item.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out"
                      onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=200"; }}
                    />
                  </div>
                  <div className="p-2.5 flex flex-col justify-between grow transition-colors duration-300 group-hover:bg-rose-50/20">
                    <h5 className="font-extrabold text-[10px] text-slate-950 leading-tight line-clamp-1 group-hover:text-[#B90E39] transition-colors duration-300">
                      {item.title}
                    </h5>
                    <p className="text-[9px] text-slate-400 font-light mt-0.5 line-clamp-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          PART 6: SECTION PUBLIKASI
         ========================================================================= */}
      <section className="py-24 bg-[#FAF6F0] border-b border-slate-200 relative">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          
          {/* Header Publikasi */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-[#B90E39] tracking-tight">
              Publikasi
            </h2>
            <div className="w-12 h-0.5 bg-[#B90E39] mx-auto" />
          </div>

          {/* Grid Layout Media Publikasi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Sisi Kiri: Kliping Digital & Artikel Gaya Koran */}
            <div className="space-y-8">
              
              {/* Item Publikasi Kiri 1 */}
              <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-100 flex flex-col space-y-4">
                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 relative group">
                  <img 
                    src="/images/publikasi/publikasi-1.jpg" 
                    alt="Peluncuran Aplikasi" 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400"; }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-mono break-all hover:text-[#B90E39] transition-colors leading-normal">
                  https://baca.berita.com/cyber/berita-1643337/oorth-medsos-karya-anak-bangsa-diluncurkan-oktober
                </p>
              </div>

              {/* Item Publikasi Kiri 2 (Artikel Korporat Oorth) */}
              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-4">
                <h3 className="text-xl font-black text-slate-900 leading-snug tracking-tight">
                  Baru dua tahun Aplikasi Oorth mengalami perkembangan yang pesat
                </h3>
                
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  {/* Foto Tim Kecil */}
                  <div className="w-full sm:w-28 shrink-0 aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                    <img 
                      src="/images/publikasi/tim-kecil.jpg" 
                      alt="Tim Oorth" 
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1556761175-b813f57a2c2a?auto=format&fit=crop&q=80&w=150"; }}
                    />
                  </div>
                  {/* Teks Berita */}
                  <div className="space-y-2 text-xs text-slate-600 font-light leading-relaxed">
                    <p>
                      <strong className="text-slate-800 font-bold">SOLO, -</strong> Aplikasi media sosial lokal yang diinisiasi oleh pemuda asal Solo, Jawa Tengah, Oorth, menunjukkan performa perkembangan yang signifikan sejak pertama kali diluncurkan pada 7 Oktober 2017 silam.
                    </p>
                    <p>
                      Aplikasi digital yang digawangi oleh praktisi terampil seperti Dhanny Ardiansyah (CIO) ini berhasil meraup perhatian pasar di Indonesia, mempererat komunitas, serta memfasilitasi donasi digital yang terintegrasi secara cepat dan aman.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Sisi Kanan: Kliping Digital & Artikel */}
            <div className="space-y-8">
              
              {/* Item Publikasi Kanan 1 */}
              <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-100 flex flex-col space-y-4">
                <div className="rounded-xl overflow-hidden aspect-[16/9] bg-slate-100 relative group">
                  <img 
                    src="/images/publikasi/publikasi-2.jpg" 
                    alt="Launching Event" 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=400"; }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-mono break-all hover:text-[#B90E39] transition-colors leading-normal">
                  https://kumparan.com/colvinsmoke-plaza/oorth-mampu-dan-siap-membawa-indonesia-lebih-baik
                </p>
              </div>

              {/* Item Publikasi Kanan 2 (Foto Launching di atas Panggung) */}
              <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-100 flex flex-col space-y-4">
                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 relative group">
                  <img 
                    src="/images/publikasi/publikasi-3.jpg" 
                    alt="Panggung Peluncuran" 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=400"; }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-mono break-all hover:text-[#B90E39] transition-colors leading-normal">
                  https://jateng.antaranews.com/berita/181151/oorth-luncurkan-versi-ios-dan-website
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          PART 7: INFOGRAFIS AGENSI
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