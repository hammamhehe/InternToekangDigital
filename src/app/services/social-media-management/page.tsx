"use client";

import Link from "next/link";

export default function SocialMediaManagement() {
  const fiturLayanan = [
    { title: "Desain Konten", icon: "🎨", desc: "Visual statis memukau yang disesuaikan dengan identitas brand Anda." },
    { title: "Ide Konten", icon: "💡", desc: "Brainstorming kreatif untuk kalender editorial yang tidak pernah membosankan." },
    { title: "Admin Post", icon: "👨‍💻", desc: "Jadwal posting teratur dan rapi tanpa Anda harus mengingatnya." },
    { title: "Copywriting", icon: "✍️", desc: "Caption persuasif yang memancing interaksi dan konversi audiens." },
    { title: "Riset Hashtag", icon: "🏷️", desc: "Optimasi tagar strategis untuk menjangkau target pasar yang tepat." },
    { title: "Video Reels/TikTok", icon: "🎬", desc: "Produksi video pendek vertikal yang sedang tren dan berpotensi viral." },
    { title: "Story Updates", icon: "📱", desc: "Interaksi harian via IG/FB Story untuk menjaga kedekatan dengan followers." },
    { title: "Reporting", icon: "📊", desc: "Laporan analitik komprehensif setiap akhir periode campaign." },
  ];

  const manfaat = [
    { title: "Tak perlu pusing cari ide", desc: "Fokus pada bisnis Anda, biarkan tim kami yang memikirkan kreativitas konten.", align: "right" },
    { title: "Dikerjakan oleh tim expert", desc: "Ditangani langsung oleh spesialis digital yang paham algoritma terkini.", align: "right" },
    { title: "Biaya lebih efisien", desc: "Jauh lebih hemat dibanding merekrut desainer, copywriter, dan admin sendiri.", align: "right" },
    { title: "Menghemat waktu Anda", desc: "Waktu Anda terlalu berharga untuk dihabiskan mengedit dan memposting konten.", align: "left" },
    { title: "Sesuai karakter bisnis", desc: "Desain dan gaya bahasa dirancang khusus, 100% custom untuk brand Anda.", align: "left" },
    { title: "Analisis setiap akun", desc: "Kami memonitor pergerakan metrik untuk memastikan ROI yang positif.", align: "left" },
  ];

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* HERO SECTION (Margin & Padding sudah diseimbangkan rata tengah) */}
      <section className="relative bg-gradient-to-b from-[#B80B38] to-[#800726] py-12 lg:py-14 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[25rem] h-[25rem] bg-white/5 rounded-full blur-[70px] pointer-events-none" />
        
        {/* mt-8 sudah dihapus agar tidak melorot ke bawah */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Kolom Teks */}
          <div className="lg:col-span-7 space-y-5 lg:pr-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-bold text-[10px] uppercase tracking-widest shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Jasa Pengelolaan Sosial Media
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Sosmed Aktif, <br/>
              Brand Makin Atraktif <br/>
              <span className="text-amber-300">— Tanpa Ribet.</span>
            </h1>
            
            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Solusi layanan pengelolaan sosial media profesional dari kami untuk memudahkan Anda dalam mengelola akun bisnis secara efektif, efisien, dan berdampak langsung pada penjualan.
            </p>
          </div>

          {/* Kolom Gambar */}
          <div className="lg:col-span-5 relative flex justify-center mt-6 lg:mt-0">
            <div className="w-full max-w-[240px] sm:max-w-[280px] relative z-10 transform lg:rotate-[-5deg] hover:rotate-0 transition-transform duration-700 hover:scale-105">
               <img 
                 src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600" 
                 alt="Social Media Mockup" 
                 className="w-full h-auto rounded-[2.5rem] border-[10px] border-slate-900 object-cover aspect-[9/19] drop-shadow-2xl"
               />
            </div>
          </div>
          
        </div>
      </section>

      {/* SECTION 2: INTRO & APA ITU SMM */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-2xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Stop Cuma Sekadar Posting — <br/>
            Mulai Bangun <span className="text-[#B80B38]">Strategi yang Jelas.</span>
          </h2>
          <p className="text-slate-600 text-base font-medium leading-relaxed">
            Toekang Digital hadir untuk membantu Anda dalam hal pengelolaan sosial media. Kami menjaga platform bisnis Anda tetap aktif, menarik, dan menjadi sarana promosi paling tajam.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col justify-center">
            <h3 className="text-[#B80B38] font-black text-xl mb-3">Apa Itu SMM?</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-medium mb-6 text-justify">
              Proses mengelola akun media sosial bisnis Anda untuk meningkatkan visibilitas, engagement, dan penjualan. Ini mencakup pembuatan konten, interaksi audiens, hingga analisis performa.
            </p>
            <div className="space-y-3">
              <strong className="block text-slate-900 font-bold text-sm">Target Bersama Kami:</strong>
              <ul className="space-y-2">
                {["Meningkatkan brand awareness", "Membangun brand position", "Menumbuhkan kepercayaan", "Meningkatkan loyalitas"].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600 font-medium text-sm">
                    <span className="text-[#B80B38] shrink-0">➔</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="bg-slate-900 p-8 rounded-[2rem] shadow-lg relative overflow-hidden flex items-center justify-center min-h-[250px] sm:min-h-[300px]">
             <div className="absolute inset-0 bg-gradient-to-br from-[#B80B38]/20 to-transparent z-0" />
             <div className="relative z-10 grid grid-cols-2 gap-4 transform rotate-6 scale-105">
               <img src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=400" className="w-32 sm:w-40 rounded-2xl shadow-xl" alt="Feed 1" />
               <img src="https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=400" className="w-32 sm:w-40 rounded-2xl shadow-xl -mt-8" alt="Feed 2" />
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 8 LAYANAN */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-black text-slate-900">
              Pengelolaan Profesional <span className="text-[#B80B38]">Untuk Anda</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {fiturLayanan.map((fitur, i) => (
              <div key={i} className="group bg-[#FEF5E4]/50 hover:bg-[#B80B38] p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center border border-amber-100 hover:border-transparent cursor-default">
                <div className="w-12 h-12 bg-white group-hover:bg-white/10 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-sm group-hover:shadow-none transition-colors">
                  {fitur.icon}
                </div>
                <h4 className="font-bold text-base text-slate-900 group-hover:text-white mb-1.5 transition-colors">{fitur.title}</h4>
                <p className="text-xs font-medium text-slate-600 group-hover:text-white/80 transition-colors leading-relaxed">{fitur.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: MANFAAT BERMITRA */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-black text-slate-900 uppercase tracking-tight mb-2">Manfaat Bermitra Dengan Kami?</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="space-y-4 lg:space-y-6 order-2 lg:order-1">
            {manfaat.slice(0, 3).map((m, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 lg:text-right hover:border-[#B80B38] transition-colors relative group">
                <h4 className="font-bold text-slate-900 text-base mb-1 text-[#B80B38]">{m.title}</h4>
                <p className="text-slate-600 text-xs font-medium">{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="order-1 lg:order-2 flex justify-center relative z-10">
            <div className="absolute inset-0 bg-[#B80B38]/10 blur-[50px] rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=400" 
              alt="Feed Preview" 
              className="w-[200px] lg:w-[240px] h-auto rounded-[2rem] border-8 border-slate-900 shadow-xl relative z-10"
            />
          </div>

          <div className="space-y-4 lg:space-y-6 order-3">
            {manfaat.slice(3, 6).map((m, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 lg:text-left hover:border-[#B80B38] transition-colors relative group">
                <h4 className="font-bold text-slate-900 text-base mb-1 text-[#B80B38]">{m.title}</h4>
                <p className="text-slate-600 text-xs font-medium">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}