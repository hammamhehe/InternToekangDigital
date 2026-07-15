"use client";

import Link from "next/link";
import { useState } from "react";

export default function WebsiteDevelopment() {
  // 1. Data Portofolio
  const portofolio = [
    { id: 1, title: "Website Firma Hukum", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800" },
    { id: 2, title: "Website Packaging Printing", img: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=800" },
    { id: 3, title: "Website PT. Wahana Inovasi", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" },
    { id: 4, title: "Website KSP Sukowati", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=800" },
    { id: 5, title: "Website Mitra Office", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800" },
    { id: 6, title: "Website Hotel & Resort", img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800" },
  ];

  // 2. Data Layanan Ekstra
  const layananEkstra = [
    { title: "INGIN MEMBUAT DESAIN WEBSITE BARU?", icon: "🤝", desc: "Kami siap membuat desain website baru untuk produk atau perusahaan Anda dengan tema yang up to date dan sesuai dengan identitas bisnis Anda serta menyesuaikan budget Anda." },
    { title: "INGIN MEMASARKAN DAN OPTIMALISASI WEBSITE?", icon: "📢", desc: "Kami siap membantu meningkatkan performa website Anda mulai dari struktur website yang SEO friendly hingga website yang lebih dinamis dan menjual." },
    { title: "MEMBUTUHKAN PEMELIHARAAN WEBSITE?", icon: "📦", desc: "Kami siap menangani website Anda yang terbengkalai atau Anda bingung bagaimana melakukan update maupun melakukan pemeliharaan jangka pendek maupun jangka panjang." }
  ];

  // 3. Data Alasan Memiliki Website
  const alasanWebsite = [
    { icon: "📍", desc: "Memudahkan informasi bisnis Anda ditemukan di situs pencarian seperti Google atau Bing." },
    { icon: "💻", desc: "Anda memiliki kontrol penuh terhadap data yang didapat dari website dan pengembangan website kedepan." },
    { icon: "🏆", desc: "Meningkatkan kepercayaan bisnis atau branding produk yang Anda pasarkan." },
    { icon: "📢", desc: "Website bisa lebih bertahan daripada sosial media yang akan hilang bahkan tutup sesuai selera netter." },
    { icon: "⏱️", desc: "Website dapat mendatangkan prospek atau pelanggan baru selama 24/7 untuk bisnis Anda, sarana promosi hemat & powerfull." },
  ];

  // 4. Data Kenapa Toekang Digital
  const keunggulan = [
    { title: "TAMPILAN KEKINIAN", desc: "Tampilan desain atau template yang profesional dan elegan." },
    { title: "RESPONSIVE", desc: "Responsive dan mobile friendly, mendukung mobile first indexing Google." },
    { title: "CEPAT", desc: "Kecepatan akses website mumpuni, bisa diukur dengan google speed insight." },
    { title: "TERINDEX", desc: "Pasti terindex di mesin pencarian Google, karena memiliki sitemap terstruktur & terintegrasi Google Analytics." },
    { title: "INTEGRASI", desc: "Terintegrasi dengan Google Search Console, Payment Gateway, Pengiriman, dll." },
    { title: "SOCIAL MEDIA FRIENDLY", desc: "Terintegrasi Facebook Pixel, mudah share meta tag terstruktur untuk sosial media." },
    { title: "SUPPORT", desc: "Dukungan penuh 24/7 oleh tim support jika terdapat kendala." },
  ];

  // 5. Tech Stack
  const techStacks = ["BigCommerce", "Bootstrap", "CodeIgniter", "Contentful", "Craft CMS", "Firebase", "Laravel", "Node.js", "React", "Shopify", "WordPress", "WooCommerce", "Wix", "Vue.js", "TypeScript"];

  // 6. Data Jasa Custom Website
  const customWebsites = [
    "Penjualan Property / Rumah", "Travel", "Penjualan Apartemen / Perumahan", "Landing Page",
    "Tour", "Personal Blog", "Klinik Kesehatan / Rumah Sakit", "Katalog Produk",
    "Tour Umroh / Haji", "Portal Berita", "Sistem Aplikasi", "Sekolah",
    "Custom Sesuai Kebutuhan", "Toko Online / E-commerce", "Sistem MLM", "Company Profile"
  ];

  // 7. Data FAQ
  const faqs = [
    { q: "1. Apa itu website development?", a: "Website development adalah proses pembuatan dan pengelolaan website, termasuk desain, pemrograman, dan optimasi agar website berfungsi dengan baik di berbagai perangkat dan mudah ditemukan di mesin pencari (SEO)." },
    { q: "2. Apa saja jenis website yang bisa dibuat?", a: "Kami dapat membuat berbagai jenis website, seperti: Website bisnis (profil perusahaan, portofolio), Landing page, Website e-commerce (toko online dengan sistem pembayaran), Website blog/berita, Website marketplace, Website sistem custom, dll." },
    { q: "3. Berapa lama proses pembuatan website?", a: "Lama pengerjaan tergantung pada kompleksitas website: Website Basic (5–10 hari kerja), Website bisnis (10–20 hari kerja), Website e-commerce (15–30 hari kerja), Website custom (30+ hari kerja)." },
    { q: "4. Apa saja yang termasuk dalam paket pembuatan website?", a: "Desain website profesional, Pengembangan dengan teknologi terbaru, Responsif di semua perangkat, Optimasi SEO dasar, Keamanan data, Integrasi fitur (formulir, chat, dll), dan Panduan penggunaan." },
    { q: "5. Apakah saya bisa mengelola website sendiri setelah selesai dibuat?", a: "Ya! Kami menggunakan platform yang user-friendly seperti WordPress atau custom CMS, sehingga Anda dapat dengan mudah mengelola konten tanpa keahlian teknis. Kami juga menyediakan pelatihan singkat." },
    { q: "6. Apakah website saya bisa muncul di Google?", a: "Tentu! Semua website yang kami buat sudah dioptimalkan dengan SEO dasar (struktur URL, kecepatan loading, sitemap XML). Untuk hasil lebih maksimal, kami sedia layanan SEO lanjutan." },
    { q: "7. Apakah saya bisa meminta fitur tambahan di kemudian hari?", a: "Ya! Website Anda bisa dikembangkan lebih lanjut. Anda bisa menambahkan fitur seperti pembayaran online, booking system, chatbot kapan saja." },
    { q: "8. Apakah website saya akan tetap aman dari serangan hacker?", a: "Kami menerapkan sistem keamanan terbaik: SSL Certificate (HTTPS), Sistem backup berkala, Proteksi malware, Firewall & anti-spam." },
    { q: "9. Apakah saya harus membayar biaya bulanan untuk website?", a: "Tidak ada biaya bulanan untuk website, kecuali jika Anda membutuhkan layanan tambahan seperti renewal Hosting & Domain tahunan, Maintenance website opsional, atau SEO." },
    { q: "10. Apa itu hosting dan domain?", a: "Domain adalah alamat website Anda (contoh: www.namausaha.com). Hosting adalah tempat penyimpanan file website agar bisa diakses online. Anda bisa membelinya sendiri atau kami bantu prosesnya." },
    { q: "11. Apakah website saya bisa diintegrasikan dengan media sosial?", a: "Ya! Website Anda dapat dihubungkan dengan Facebook, Instagram, WhatsApp, dll agar pelanggan mudah berinteraksi dengan bisnis Anda." },
    { q: "12. Apakah website bisa menggunakan lebih dari satu bahasa?", a: "Tentu! Jika bisnis Anda menargetkan pasar global, kami dapat menambahkan fitur multi-language agar website tersedia dalam beberapa bahasa." },
    { q: "13. Apakah saya bisa melihat contoh website yang sudah pernah dibuat?", a: "Tentu! Kami memiliki portofolio website yang bisa Anda lihat untuk mengetahui kualitas pekerjaan kami." },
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
              Jasa Pembuatan Website Profesional
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
              Tingkatkan Reputasi <br/>
              Bisnis Anda Lewat <br/>
              <span className="text-amber-300">Website Corporate-Class.</span>
            </h1>
            
            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Kami siap membuatkan desain website yang ramah pengguna, sangat responsif, mewakili identitas bisnis Anda, dan menyesuaikan budget Anda.
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-center mt-8 lg:mt-0">
            <div className="w-full max-w-[280px] sm:max-w-[360px] relative z-10 transform lg:rotate-[2deg] hover:rotate-0 transition-transform duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" 
                 alt="Web Development" 
                 className="w-full h-auto rounded-2xl border-[10px] border-slate-900 object-cover aspect-[4/3] drop-shadow-2xl"
               />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PORTOFOLIO GRID SECTION */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-12" id="portofolio">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-[#B80B38] mb-4">Portofolio</h2>
            <div className="w-16 h-1.5 bg-amber-400 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portofolio.map((item) => (
              <div key={item.id} className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 bg-slate-50 cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                   <h3 className="text-white font-bold text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/portofolio" className="inline-block bg-[#B80B38] hover:bg-[#96092e] text-white font-bold px-10 py-4 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 uppercase tracking-wider text-sm">
              Dan Masih Banyak Lainnya
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ADDITIONAL SERVICES (3 Poin Layanan) */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto space-y-6">
        {layananEkstra.map((layanan, i) => (
          <div key={i} className="bg-white hover:bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-colors shadow-sm hover:shadow-md">
            <div className="w-16 h-16 shrink-0 bg-[#FEF5E4] rounded-2xl flex items-center justify-center text-3xl shadow-inner text-[#B80B38]">
              {layanan.icon}
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-black text-lg text-[#B80B38] mb-2">{layanan.title}</h4>
              <p className="text-slate-600 font-medium leading-relaxed text-sm">{layanan.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 4. LAPTOP PREVIEW SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto text-center relative border-t border-slate-200">
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-full max-w-[400px] md:max-w-[500px] mb-10 transform hover:-translate-y-4 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800" 
              alt="Macbook Preview" 
              className="w-full h-auto drop-shadow-2xl rounded-xl"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-[#B80B38] leading-tight mb-4">
            Corporate Website yang Menyatukan <br className="hidden md:block"/>
            Estetika, Fungsi, dan Visi Bisnis Anda.
          </h2>
          <p className="text-lg md:text-xl font-bold text-slate-800">Kenapa Ini Sangat Penting Bagi Bisnis Anda?</p>
        </div>
      </section>

      {/* 5. MENGAPA ANDA HARUS MEMILIKI WEBSITE? */}
      <section className="py-20 bg-white border-y border-slate-100 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {alasanWebsite.map((item, i) => (
              <div key={i} className="flex items-start gap-5 p-5 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="w-12 h-12 shrink-0 bg-[#FEF5E4] rounded-xl flex items-center justify-center text-2xl shadow-sm">
                  {item.icon}
                </div>
                <p className="text-slate-600 font-medium leading-relaxed mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KENAPA TOEKANG DIGITAL? */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-black text-[#B80B38] mb-4 uppercase">Kenapa Toekang Digital?</h2>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full mb-6" />
          <p className="text-xl font-medium text-slate-700 leading-relaxed">
            Jangan biarkan bisnis Anda tertinggal! Kami hadir untuk menciptakan website yang memikat pelanggan dan meningkatkan konversi.
          </p>
          <p className="text-slate-500 mt-4">Dengan menggunakan jasa pembuatan website bersama Toekang Digital banyak keuntungan yang akan didapat:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 max-w-5xl mx-auto mb-12">
          {keunggulan.map((item, i) => (
            <div key={i} className="flex gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:border-[#B80B38] transition-colors">
              <div className="shrink-0 mt-1">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#B80B38] text-white text-xs font-bold">✓</span>
              </div>
              <div>
                <h4 className="font-black text-slate-900 mb-1">{item.title}</h4>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 uppercase tracking-wider text-sm shadow-sm">
            Minta Penawaran Terbaik
          </button>
        </div>
      </section>

      {/* 7. TEKNOLOGI WEBSITE */}
      <section className="py-20 bg-white border-y border-slate-100 px-4 sm:px-6 lg:px-12 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl lg:text-3xl font-black text-[#B80B38] mb-3">Teknologi Website Layanan Toekang Digital</h2>
          <p className="text-slate-600 font-medium mb-12">Website Custom & Mobile-Friendly untuk Meningkatkan Brand Anda</p>
          
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {techStacks.map((tech, i) => (
              <span key={i} className="px-5 py-2.5 bg-[#FEF5E4]/50 border border-amber-100 text-slate-700 font-bold rounded-xl text-sm shadow-sm hover:-translate-y-1 hover:bg-[#B80B38] hover:text-white transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ (ZERO-JS NATIVE ACCORDION) */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-[#B80B38] mb-4">FAQ</h2>
          <p className="text-slate-600 font-medium max-w-2xl mx-auto">
            Berikut inilah pertanyaan yang sering diajukan. Jangan sungkan untuk menghubungi kami jika ada hal yang ingin Anda tanyakan.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group border border-slate-200 bg-white rounded-2xl [&_summary::-webkit-details-marker]:hidden shadow-sm hover:border-[#B80B38] transition-colors">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 font-bold">
                <h3 className="font-black text-[15px] sm:text-base group-hover:text-[#B80B38] transition-colors">{faq.q}</h3>
                <span className="shrink-0 rounded-full bg-slate-50 p-2 text-slate-600 group-open:-rotate-180 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 font-medium text-sm sm:text-base leading-relaxed">
                {faq.a}
                {faq.q.includes("contoh website") && (
                   <Link href="/portofolio" className="text-[#B80B38] font-bold hover:underline ml-1">Klik Link Ini : PORTOFOLIO</Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* 9. BOTTOM CTA (Custom Types Checklist) */}
      <section className="py-20 bg-white border-t border-slate-100 px-4 sm:px-6 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-3">Website Development Service - CMS, Laravel, NextJS, React, Typescript</p>
          <h2 className="text-3xl lg:text-4xl font-black text-[#B80B38] leading-tight mb-6">
            Jasa Pembuatan & Maintenance Website - <br className="hidden md:block"/>
            Website Development Dapat di Custom Sesuai Kebutuhan
          </h2>
          <p className="text-slate-600 font-medium mb-12 max-w-3xl mx-auto">
            Di era digital, website bukan sekadar tampilan, tetapi aset bisnis yang meningkatkan kredibilitas & penjualan. Kami hadir untuk membantu Anda memiliki website custom, profesional, dan sesuai kebutuhan.
          </p>

          {/* Checklist Custom Types */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-left max-w-4xl mx-auto mb-12">
             {customWebsites.map((type, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-[#B80B38] text-[#B80B38] shrink-0">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  </span>
                  <span className="text-slate-700 font-medium text-sm">{type}</span>
                </div>
             ))}
          </div>

          <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 uppercase tracking-wider text-sm shadow-sm">
            Minta Penawaran Terbaik
          </button>
        </div>
      </section>

    </div>
  );
}