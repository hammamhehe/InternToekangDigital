"use client";

import { useState } from "react";

export default function TentangKami() {
  const [email, setEmail] = useState("");

  const dataTim = [
    { name: "Dhanny Ardiansyah", role: "Direktur Utama", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400", bio: "Memimpin arah strategis agensi menuju inovasi digital global.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Kuntoro Gendhat", role: "Manager Partnership", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400", bio: "Membangun hubungan kolaboratif dan kemitraan teknologi yang kokoh.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Zainuddin Pranoto", role: "Finance", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400", bio: "Mengelola ekosistem finansial agensi secara transparan dan akuntabel.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Dani Setiawan", role: "Web Developer Expert", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400", bio: "Spesialis arsitektur kode Next.js, React, dan performa web super cepat.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Dr. Awan Kostrad D.", role: "Business Advisor", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400", bio: "Memberikan panduan bisnis strategis demi pertumbuhan berkelanjutan.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Gandha Mas'udi", role: "Talent Development", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400", bio: "Membentuk dan mengasah kapabilitas spesialis digital masa depan.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Mutiara Shaleha", role: "Social Media Ads Specialist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400", bio: "Mengoptimalkan metrik konversi iklan melalui strategi Meta & TikTok Ads.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Anggoro Pristyo", role: "Marketplace Expert", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400", bio: "Mendominasi visibilitas dan konversi penjualan produk di marketplace.", links: { fb: "#", ig: "#", ln: "#" } },
    { name: "Ardianti Nur Utami", role: "Content Creator", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400", bio: "Merancang narasi visual kreatif yang memikat interaksi audiens.", links: { fb: "#", ig: "#", ln: "#" } },
  ];

  const komitmen = [
    { title: "Innovation", subtitle: "Selalu Berinovasi", desc: "Kami selalu berinovasi dalam strategi digital untuk memastikan klien mendapatkan solusi terbaik dan terbaru di industri.", icon: "🚀" },
    { title: "Customer", subtitle: "Fokus Pada Klien", desc: "Kami mengutamakan kepuasan klien dengan memberikan layanan yang personal dan strategi yang sesuai kebutuhan bisnis mereka.", icon: "💎" },
    { title: "Data-Driven", subtitle: "Berbasis Data", desc: "Setiap keputusan kampanye, optimasi kode, hingga taktik pemasaran dipandu oleh analisis data yang presisi.", icon: "📊" },
    { title: "Integrity", subtitle: "Integritas Tinggi", desc: "Kami bekerja dengan transparansi, etika, dan kejujuran dalam setiap proyek yang kami tangani bersama mitra.", icon: "🛡️" }
  ];

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* AMBIENT GLOW BACKGROUNDS */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-white/40 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-amber-400/5 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* SECTION 1: SIAPA TOEKANG DIGITAL (ULTRA MODERN HERO) */}
      <section className="pt-24 pb-16 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center sm:text-left px-2 sm:px-0 relative">
            {/* Dekorasi titik */}
            <div className="hidden sm:block absolute -top-10 -left-10 w-20 h-20 bg-[radial-gradient(#B80B38_2px,transparent_2px)] [background-size:16px_16px] opacity-10" />

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-[#B80B38] font-bold text-[10px] sm:text-xs uppercase tracking-widest transition-transform hover:scale-105">
              <span className="w-2 h-2 rounded-full bg-[#B80B38] shadow-[0_0_10px_rgba(184,11,56,0.8)] animate-pulse" />
              Kenali Lebih Dekat
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Siapa Toekang <br className="hidden sm:block"/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B80B38] to-[#ff4d79]">Digital Itu?</span>
            </h1>
            
            <div className="space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed text-left sm:text-justify font-medium">
              <p>
                Toekang Digital Indonesia adalah perusahaan digital agency didirikan di kota Surakarta pada Tahun 2020. Kami lahir dengan semangat kolaborasi untuk memajukan penetrasi pasar online Indonesia.
              </p>
              <p>
                Tim kami beranggotakan para tenaga praktisi profesional yang berpengalaman di dunia IT, desain, business development, dan marketing. Kami percaya bahwa transisi digital yang sukses membutuhkan fondasi teknologi solid dan konten yang emosional.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative w-full flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-6 lg:gap-0 mt-8 lg:mt-0">
            {/* Main Image with Hover Tilt */}
            <div className="w-full max-w-[280px] sm:max-w-md aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] border-8 border-white relative z-10 shrink-0 transform lg:group-hover:-translate-y-2 lg:hover:rotate-1 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800" 
                alt="Kantor Toekang Digital" 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            {/* Glassmorphism Floating Card */}
            <div className="w-full max-w-[280px] sm:max-w-sm p-6 sm:p-8 bg-white/70 backdrop-blur-2xl rounded-[2rem] border border-white shadow-[0_30px_60px_-15px_rgba(184,11,56,0.15)] lg:-mt-20 lg:-ml-16 relative z-20 transition-all duration-500 hover:-translate-y-2 group">
              <div className="flex items-center gap-3 mb-4 justify-center sm:justify-start">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B80B38] to-[#ff4d79] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h3 className="text-slate-900 font-black text-sm uppercase tracking-widest">Sesuai Kebutuhan</h3>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-left sm:text-justify font-medium">
                Kami membantu dalam merancang strategi digimar dan membangun sistem perusahaan yang <strong className="text-[#B80B38]">fleksibel</strong> terhadap pergeseran pasar masa depan.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: VISION & MISSION (CINEMATIC DARK MODE) */}
      <section className="bg-[#0f172a] text-white py-20 md:py-32 relative overflow-hidden">
        {/* Animated Glows */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#B80B38]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 text-center space-y-12 relative z-10">
          
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
              Vision & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100">Mission</span>
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-[#B80B38] to-amber-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
            {/* Kartu Visi */}
            <div className="group p-8 md:p-10 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-3xl rounded-[2rem] border border-white/10 hover:border-amber-400/30 transition-all duration-500 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 group-hover:scale-150 transition-all duration-700 text-9xl font-black text-white pointer-events-none select-none">V</div>
              <strong className="text-amber-400 font-black block text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-400 rounded-full" /> Visi Kami
              </strong>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed relative z-10">
                Menjadi Perusahaan Digital dan IT Terbaik Bertaraf Nasional dan Internasional yang menginspirasi transformasi bisnis berkelanjutan.
              </p>
            </div>

            {/* Kartu Misi */}
            <div className="group p-8 md:p-10 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-3xl rounded-[2rem] border border-white/10 hover:border-[#B80B38]/40 transition-all duration-500 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 group-hover:scale-150 transition-all duration-700 text-9xl font-black text-white pointer-events-none select-none">M</div>
              <strong className="text-[#B80B38] font-black block text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#B80B38] rounded-full" /> Misi Kami
              </strong>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed relative z-10">
                Memberikan pelayanan dan solusi <span className="text-white font-bold">Terbaik</span> kepada klien secara berkesinambungan. Menciptakan produk berkualitas dan inovatif demi efisiensi tinggi mitra kami.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: KOMITMEN / FOKUS UTAMA (BENTO GRID STYLE) */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-amber-200 text-amber-600 font-bold text-xs uppercase tracking-widest shadow-sm">
              Fokus Utama
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Komitmen <br className="hidden lg:block"/> Kuat Kami
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
              Prinsip yang kami pegang teguh untuk memastikan setiap project berjalan sempurna dan berdampak.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {komitmen.map((item, idx) => (
              <div key={idx} className="group relative bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(184,11,56,0.1)] transition-all duration-500 overflow-hidden hover:-translate-y-1">
                <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 group-hover:bg-gradient-to-r group-hover:from-[#B80B38] group-hover:to-amber-400 transition-colors duration-500" />
                <div className="absolute -right-6 -top-6 text-6xl opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110">{item.icon}</div>
                
                <div className="relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1 block">{item.subtitle}</span>
                  <h3 className="text-slate-900 group-hover:text-[#B80B38] font-black text-xl md:text-2xl mb-3 leading-tight transition-colors duration-300">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed text-left sm:text-justify font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: MEET THE TEAM (GRAYSCALE TO COLOR HOVER) */}
      <section className="py-20 md:py-28 bg-white border-t border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-16">
          
          <div className="text-center space-y-4">
            <div className="text-xs uppercase tracking-widest font-black text-[#B80B38] opacity-70">The Specialists</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">Meet The Team</h2>
            <div className="w-16 h-1.5 bg-[#B80B38] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {dataTim.map((member, idx) => (
              <div key={idx} className="group bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-15px_rgba(184,11,56,0.15)] hover:border-[#B80B38]/20 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center">
                
                {/* Efek Foto Premium (Grayscale -> Color) */}
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-slate-50 group-hover:border-[#FEF5E4] shadow-inner mb-6 shrink-0 relative transition-colors duration-500">
                  <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] z-10 pointer-events-none" />
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  />
                </div>

                <div className="space-y-1 mb-6 flex-1">
                  <h3 className="text-slate-900 font-black text-lg md:text-xl leading-tight tracking-tight group-hover:text-[#B80B38] transition-colors">{member.name}</h3>
                  <p className="text-amber-500 text-[10px] md:text-xs font-black uppercase tracking-widest">{member.role}</p>
                  <p className="text-slate-500 text-xs sm:text-sm pt-3 px-2 leading-relaxed font-medium">{member.bio}</p>
                </div>

                {/* Sosial Media Animasi Naik */}
                <div className="flex gap-3 pt-4 border-t border-slate-100/80 w-full justify-center transform translate-y-2 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <a href={member.links.fb} aria-label="Facebook" className="w-9 h-9 rounded-full bg-slate-50 hover:bg-[#B80B38] hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.64l.36-4h-4V7a1 1 0 011-1h3z"/></svg>
                  </a>
                  <a href={member.links.ig} aria-label="Instagram" className="w-9 h-9 rounded-full bg-slate-50 hover:bg-[#B80B38] hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/></svg>
                  </a>
                  <a href={member.links.ln} aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-slate-50 hover:bg-[#B80B38] hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: SAAS-STYLE NEWSLETTER & PARTNERSHIP */}
      <section className="py-20 md:py-28 bg-[#FEF5E4] px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          <div className="group p-8 sm:p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-500 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#B80B38]/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <div className="space-y-4 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-[#FEF5E4] text-[#B80B38] flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 group-hover:-rotate-3 transition-transform">📬</div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Langganan Newsletter</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium max-w-sm">
                Dapatkan wawasan tren pasar digital terbaru, info webinar, dan penawaran eksklusif langsung ke email Anda.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 relative z-10">
              <input 
                type="email" 
                placeholder="Alamat Email..." 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 rounded-2xl border border-slate-200 text-sm font-medium bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B80B38]/20 focus:border-[#B80B38] transition-all"
              />
              <button className="bg-slate-900 hover:bg-[#B80B38] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-2xl transition-colors shadow-md shrink-0">
                Subscribe
              </button>
            </div>
          </div>

          <div className="group p-8 sm:p-10 bg-gradient-to-br from-[#B80B38] to-[#96092e] rounded-[2.5rem] shadow-[0_20px_40px_-15px_rgba(184,11,56,0.3)] transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <div className="space-y-4 relative z-10 text-white">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm text-white flex items-center justify-center text-2xl mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform">🤝</div>
              <h3 className="text-2xl font-black tracking-tight">Jadi Mitra Reseller Kami?</h3>
              <p className="text-white/80 text-sm leading-relaxed font-medium max-w-sm">
                Dapatkan komisi menguntungkan, support ekosistem digital penuh, dan training produk eksklusif dari tim ahli kami.
              </p>
            </div>
            
            <div className="relative z-10">
              <button className="w-full sm:w-auto bg-white hover:bg-amber-400 text-slate-900 font-black text-xs uppercase tracking-widest px-10 py-4 rounded-2xl transition-all duration-300 shadow-xl hover:-translate-y-1">
                Gabung Sekarang
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: SUPPORT FOOTER ACCESS */}
      <section className="py-20 md:py-28 bg-white border-t border-slate-100 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="max-w-3xl mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
            Butuh Support Dari <span className="text-[#B80B38]">TIM PRO</span> <br className="hidden sm:block"/>
            Toekang Digital?
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Kami paham menggunakan layanan digital baru membutuhkan kepercayaan penuh. Oleh sebab itu, tim spesialis kami siap memberikan pendampingan intensif <strong className="text-slate-800">100% bebas risiko</strong> untuk kesuksesan bisnis Anda.
          </p>
          <div className="pt-4">
            <button className="bg-[#B80B38] hover:bg-[#96092e] text-white font-bold px-12 py-5 rounded-2xl shadow-[0_15px_30px_-10px_rgba(184,11,56,0.4)] transition-all duration-300 hover:-translate-y-1 uppercase tracking-widest text-xs md:text-sm">
              Konsultasi Sekarang
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}