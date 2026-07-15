"use client";

import Link from "next/link";

export default function WebsiteMaintenance() {
  const layananKami = [
    { title: "Perbaikan Bugs & Error", icon: "🐛", desc: "Perbaikan bug, perbaikan website terkena hack, dibantu upgrade Framework & Plugin agar website kembali normal." },
    { title: "Perbaikan Desain Promo", icon: "🎨", desc: "Membuat desain banner promosi, dan pembuatan konten artikel SEO 400 hingga 1000 kata untuk trafik." },
    { title: "Dibantu Upload Produk", icon: "📦", desc: "Kami membantu upload produk 50-200 item produk di website toko online Anda setiap bulannya." },
    { title: "Backup, Restore & Migrasi", icon: "☁️", desc: "Data yang sudah tertata rapi bertahun-tahun jangan sampai hilang. Kami lakukan backup rutin berkala." },
  ];

  const benefits = [
    { title: "Hemat Waktu", icon: "⏱️", desc: "Menggunakan jasa kami berarti Anda menyerahkan tugas kepada tim berpengalaman. Anda tidak perlu pusing trial & error yang menghabiskan waktu dan budget." },
    { title: "Profesional", icon: "👨‍💻", desc: "Tim kami telah berpengalaman selama lebih dari 10 tahun terakhir dalam menangani website development dan maintenance." },
    { title: "Garansi", icon: "🏆", desc: "Kami memberikan garansi 100% uang kembali jika terbukti hasil karya dan maintenance kami terbukti tidak maksimal." },
  ];

  const klienDomains = [
    "dandanomah.com", "isiprinter.id", "kayumanisindonesia.com", "planetherba.com", 
    "tpifood.id", "al-atsarsolo.id", "distributoroliindustri.com", "bprkbs.co.id", 
    "ppqita.com", "sbri.academy", "bmiwisata.com", "komurinda.com", 
    "ipkmegacahayagemilang.com", "ypcmboyolali.or.id", "reseller.bumbumazzoni.com", 
    "reseller.jamugujati.co.id", "lpkkristika.com", "jicsolo.com", "mitranpack.com",
    "premiumblokratom.de", "balivape.net", "pavesam.com", "yoshitrans.com"
  ];

  // DATA PAKET MAINTENANCE (Bronze Kalem, Silver Premium)
  const paketMaintenance = [
    {
      name: "Bronze",
      framework: "WordPress, Drupal, Magento",
      highlight: false,
      features: [
        "Pengecekan Hosting", "Perawatan Website / Sistem", "Perbaikan Bugs & Error",
        "Perbaikan Website Terkena Hack", "Update Konten Minor", "Dibantu Update Versi WordPress",
        "Dibantu Update Plugin", "Dibantu Upload Produk Maks 20 Produk", "Dibantu Upload Gambar Maks 30 Gambar",
        "10 Artikel SEO / bulan", "Backup Data per 1 Bulan", "4 Design Slider / Bulan"
      ]
    },
    {
      name: "Silver",
      framework: "WordPress, Drupal, Magento",
      highlight: true,
      features: [
        "Pengecekan Hosting", "Perawatan Website / Sistem", "Perbaikan Bugs & Error",
        "Perbaikan Website Terkena Hack", "Update Konten Major", "Update / Tambah Halaman Max 3",
        "Dibantu Update Versi WordPress", "Dibantu Update Plugin", "Dibantu Upload Produk Maks 40 Produk",
        "Dibantu Upload Gambar Maks 60 Gambar", "20 Artikel SEO / bulan", "Backup Data per 1 Bulan",
        "5 Design Slider / Bulan", "Optimasi Backlink (Medium, Linkedin, Carousel)"
      ]
    }
  ];

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#B80B38] to-[#800726] py-12 lg:py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-white/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-5 lg:pr-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-bold text-[10px] uppercase tracking-widest shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Jasa Maintenance Website
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Website Cepat, <br/>
              Aman & Siap Jualan <br/>
              <span className="text-amber-300">24/7.</span>
            </h1>
            
            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Solusi layanan Perawatan Website untuk performa tampilan, update konten, dan kecepatan server yang lebih maksimal — Semua dari satu layanan rutin.
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-center mt-8 lg:mt-0">
            <div className="w-full max-w-[300px] sm:max-w-[400px] relative z-10 transform lg:rotate-[2deg] hover:rotate-0 transition-transform duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800" 
                 alt="Laptop Maintenance" 
                 className="w-full h-auto rounded-3xl border-[8px] border-slate-900 object-cover aspect-[4/3] drop-shadow-2xl"
               />
               <div className="absolute -right-4 -top-4 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center text-2xl animate-bounce" style={{ animationDuration: '3s' }}>⚙️</div>
               <div className="absolute -left-4 -bottom-4 w-12 h-12 bg-amber-400 rounded-xl shadow-xl flex items-center justify-center text-2xl animate-bounce" style={{ animationDuration: '4s' }}>🚀</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRO */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Mengapa website <span className="text-[#B80B38]">harus dirawat?</span>
            </h2>
            <div className="space-y-4 text-slate-600 font-medium leading-relaxed text-justify sm:text-left">
              <p>Jasa maintenance website merupakan jasa yang kami sediakan untuk mengelola website perusahaan Anda secara keseluruhan. Jadi, Anda tidak perlu pusing memikirkan teknis website.</p>
              <p>Banyak perusahaan yang sudah memiliki website, namun website tersebut tidak dikelola dengan baik. Data backup tidak tersedia, konten tidak pernah ter-update hingga rating website turun.</p>
              <p className="p-4 bg-white rounded-xl border-l-4 border-[#B80B38] shadow-sm text-sm">
                Plugin yang sudah jadul dan CMS yang ketinggalan zaman akan mengakibatkan website menjadi <strong className="text-slate-900">rentan serangan dari hacker</strong>. Performa website Anda menjadi kurang maksimal.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center relative">
             <div className="absolute inset-0 bg-amber-200/40 blur-[50px] rounded-full" />
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600" className="w-full max-w-[400px] rounded-3xl shadow-2xl relative z-10 border-4 border-white" alt="Analytics and Maintenance" />
          </div>
        </div>
      </section>

      {/* 3. LAYANAN KAMI */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4">Layanan Kami</h2>
            <p className="text-slate-600 font-medium">Kini kamu tidak perlu bingung merawat sendiri website bisnismu & tidak perlu rekrut programmer mahal. Kami siapkan semuanya layaknya kantor virtual yang aktif 24 jam.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {layananKami.map((item, i) => (
              <div key={i} className="bg-[#FEF5E4]/30 hover:bg-white p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-slate-100 flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-white group-hover:bg-[#B80B38] rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm transition-colors">
                  <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                </div>
                <h4 className="font-black text-lg text-slate-900 mb-3">{item.title}</h4>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">Benefit..</h2>
          <p className="text-slate-600 font-medium text-lg">Alasan Mengapa Memilih Jasa Kami Dibandingkan Yang Lain?</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-6">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:border-[#B80B38] hover:shadow-lg transition-all">
              <div className="w-20 h-20 shrink-0 bg-[#FEF5E4] rounded-2xl flex items-center justify-center text-4xl shadow-inner">{benefit.icon}</div>
              <div className="text-center sm:text-left">
                <h4 className="font-black text-2xl text-[#B80B38] mb-2">{benefit.title}</h4>
                <p className="text-slate-600 font-medium leading-relaxed">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PAKET INVESTASI / MAINTENANCE */}
      <section className="py-24 bg-slate-900 border-y border-slate-800 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">Paket Investasi</h2>
            <p className="text-slate-400 font-medium">Investasi Terbaik Untuk Website Maintenance Kamu</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
            {paketMaintenance.map((paket, i) => (
              <div key={i} className={`relative rounded-[2.5rem] p-8 lg:p-12 transition-all duration-500 ${
                paket.highlight 
                ? "bg-gradient-to-br from-[#F8FAFC] via-[#E2E8F0] to-[#94A3B8] shadow-[0_0_80px_-15px_rgba(255,255,255,0.4)] lg:scale-105 z-20 border-[4px] border-white" 
                : "bg-gradient-to-br from-[#5c3517] to-[#8c5222] border border-white/10 hover:-translate-y-2 z-0 opacity-95 hover:opacity-100"
              }`}>
                
                {/* Pantulan Cahaya (Glossy Overlay) khusus Silver */}
                {paket.highlight && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent pointer-events-none rounded-[2.5rem]" />
                )}
                
                {paket.highlight && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#B80B38] to-[#ff1e56] text-white text-xs font-black px-6 py-2.5 rounded-full uppercase tracking-widest shadow-[0_10px_20px_-5px_rgba(184,11,56,0.6)] border border-white/20">
                    Best Seller
                  </div>
                )}
                
                <div className="text-center mb-8 border-b border-white/10 pb-8 relative z-10">
                  <h3 className={`text-4xl font-black mb-2 tracking-tight ${paket.highlight ? "text-slate-800 drop-shadow-sm" : "text-white"}`}>
                    {paket.name}
                  </h3>
                  <p className={`text-sm font-medium ${paket.highlight ? "text-slate-600" : "text-white/70"}`}>
                    Framework: {paket.framework}
                  </p>
                </div>
                
                <ul className="space-y-4 mb-10 relative z-10">
                  {paket.features.map((fitur, idx) => (
                    <li key={idx} className={`flex items-start gap-3 text-sm font-medium ${paket.highlight ? "text-slate-800" : "text-white/90"}`}>
                      <span className={`shrink-0 mt-0.5 ${paket.highlight ? "text-[#B80B38]" : "text-amber-300"}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                      </span>
                      <span>{fitur}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10">
                  {paket.highlight ? (
                      <button className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-wider transition-all hover:-translate-y-1 bg-gradient-to-r from-[#B80B38] to-[#800726] text-white shadow-[0_10px_20px_-5px_rgba(184,11,56,0.5)] border border-[#ff1e56]/20">
                        Konsultasi Harga
                      </button>
                  ) : (
                      <button className="w-full py-4 rounded-xl font-bold transition-colors bg-white/10 text-white hover:bg-white/20 border border-white/20">
                        Konsultasi Harga
                      </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center border-t border-white/10 pt-16 relative z-10">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
              Investasi Terbaik Untuk Website Maintenance Kamu <br/>
              <span className="text-amber-400 font-medium mt-2 block">(Framework Custom: PHP, Laravel, CodeIgniter, Javascript)</span>
            </h3>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 font-bold px-10 py-3 rounded-full transition-all uppercase tracking-wider text-sm shadow-sm flex items-center gap-2 mx-auto">
              Call Us 
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </button>
          </div>

          {/* Promo Call To Action (Voucher Style) */}
          <div className="mt-24 relative max-w-4xl mx-auto z-10 group">
            {/* Animated Glow Behind */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-[#B80B38] rounded-3xl blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"></div>

            {/* Main Box */}
            <div className="relative bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-slate-700 rounded-[2rem] p-8 md:p-12 text-center shadow-2xl overflow-hidden">
              
              {/* Dekorasi Latar Tipis */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#B80B38]/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-400/10 rounded-full blur-[60px] pointer-events-none" />

              {/* Label Urgensi */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B80B38]/20 border border-[#B80B38]/40 text-amber-300 font-black text-xs sm:text-sm uppercase tracking-widest mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Penawaran Terbatas
              </div>

              {/* Teks Utama */}
              <h3 className="text-2xl md:text-4xl font-black text-white mb-4 leading-tight tracking-tight">
                Dapatkan Potongan Harga & <br className="hidden md:block" />
                <span className="text-amber-400">Bonus Spesial (Google & Meta)</span>
              </h3>

              <p className="text-slate-300 font-medium mb-10 text-base md:text-lg max-w-2xl mx-auto">
                Jangan lewatkan kesempatan emas ini. Promo eksklusif integrasi analitik profesional <strong className="text-white border-b border-[#B80B38]">Khusus untuk Pemesanan Hari Ini.</strong>
              </p>

              {/* Tombol Action */}
              <button className="bg-gradient-to-r from-[#B80B38] to-[#ff1e56] hover:from-[#96092e] hover:to-[#B80B38] text-white font-black px-10 py-4 rounded-xl shadow-[0_10px_20px_-5px_rgba(184,11,56,0.5)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 uppercase tracking-widest text-sm border border-[#ff1e56]/30">
                Klaim Promo Sekarang
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. PORTOFOLIO & KLIEN */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900">Ratusan Website <span className="text-[#B80B38]">Sudah Kami Kerjakan</span></h2>
          </div>
          <div className="bg-[#FEF5E4]/50 rounded-3xl p-8 lg:p-12 border border-amber-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-4 gap-x-6">
              {klienDomains.map((domain, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B80B38] shrink-0" />
                  {domain}
                </div>
              ))}
            </div>
            <div className="mt-10 text-center font-black text-lg text-slate-900">
              Dan Masih Banyak Lainnya...
            </div>
          </div>
        </div>
      </section>

      {/* 7. PAGE SPEED INSIGHTS */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
            Website Kami Mendapat Nilai Tinggi Di <br/>
            <span className="text-blue-600">Google PageSpeed Insight</span>
          </h2>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
           <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 w-full max-w-sm transform hover:-translate-y-2 transition-transform">
             <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="font-bold text-slate-800">Mobile Score</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-bold">Lulus Uji</span>
             </div>
             <div className="grid grid-cols-2 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">100</div>
                  <span className="text-xs font-bold text-slate-600">Performance</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">94</div>
                  <span className="text-xs font-bold text-slate-600">Accessibility</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">95</div>
                  <span className="text-xs font-bold text-slate-600">Best Practices</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">100</div>
                  <span className="text-xs font-bold text-slate-600">SEO</span>
                </div>
             </div>
           </div>
           <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 w-full max-w-sm transform hover:-translate-y-2 transition-transform">
             <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="font-bold text-slate-800">Desktop Score</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-bold">Lulus Uji</span>
             </div>
             <div className="grid grid-cols-2 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">100</div>
                  <span className="text-xs font-bold text-slate-600">Performance</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">100</div>
                  <span className="text-xs font-bold text-slate-600">Accessibility</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">100</div>
                  <span className="text-xs font-bold text-slate-600">Best Practices</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center text-xl font-black text-green-600 shadow-sm">100</div>
                  <span className="text-xs font-bold text-slate-600">SEO</span>
                </div>
             </div>
           </div>
        </div>
      </section>

    </div>
  );
}