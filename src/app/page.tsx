"use client";

import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client"; // Pastikan path ini sesuai dengan folder sanity kamu
import Link from "next/link";

export default function Home() {
  const [bukaKontak, setBukaKontak] = useState(false);
  
  // State untuk Interactive Funnel Section
  const [activePhase, setActivePhase] = useState(0);

  // State untuk menyimpan data dari Sanity
 const [posts, setPosts] = useState<any[]>([]);

  // Fungsi penarik data Sanity (berjalan otomatis saat halaman dimuat)
  useEffect(() => {
    const ambilDataSanity = async () => {
      try {
        const data = await client.fetch(`*[_type == "post"]`);
        console.log("Berhasil ditarik dari Sanity! Ini datanya:", data);
        setPosts(data);
      } catch (error) {
        console.error("Gagal menarik data:", error);
      }
    };

    ambilDataSanity();
  }, []);

  // Data Tech Stack Programming
  const techStack = [
    { name: "BigCommerce", icon: "https://cdn.worldvectorlogo.com/logos/bigcommerce-1.svg" },
    { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
    { name: "CodeIgniter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/codeigniter/codeigniter-plain.svg" },
    { name: "Contentful", icon: "https://cdn.worldvectorlogo.com/logos/contentful.svg" },
    { name: "Craft CMS", icon: "https://cdn.worldvectorlogo.com/logos/craft-cms.svg" },
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
    { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Shopify", icon: "https://cdn.worldvectorlogo.com/logos/shopify.svg" },
    { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg" },
    { name: "WooCommerce", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/woocommerce/woocommerce-original.svg" },
    { name: "Wix", icon: "https://cdn.worldvectorlogo.com/logos/wix-com-website-logo.svg" },
    { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  ];

  const alurMetodologi = [
    {
      nomor: "01",
      tagline: "Reach & Engage",
      kata: "Connect",
      desc: "Kami membangun jembatan antara brand Anda dan audiens yang tepat. Melalui strategi social media yang tajam dan kampanye digital ads yang terukur, kami memastikan pesan Anda didengar oleh mereka yang peduli.",
    },
    {
      nomor: "02",
      tagline: "Build & Innovate",
      kata: "Develop",
      desc: "Ide brilian membutuhkan eksekusi yang sempurna. Tim developer kami merancang website dan aplikasi mobile dengan UI/UX premium yang tidak hanya indah, tapi juga cepat, aman, dan responsif.",
    },
    {
      nomor: "03",
      tagline: "Analyze & Profit",
      kata: "Convert",
      desc: "Trafik tanpa konversi hanyalah angka. Kami mengoptimalkan setiap titik interaksi (touchpoint) pelanggan Anda menjadi mesin pencetak penjualan dan pertumbuhan bisnis yang nyata.",
    }
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <header
        className="relative bg-cover bg-center bg-no-repeat min-h-[85vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#FEF5E4] via-[#FEF5E4]/95 to-[#FEF5E4]/30 z-10" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-20 py-16 md:py-20 mt-10 lg:mt-0">
          <div className="max-w-2xl space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-[#B80B38]/20 text-[#B80B38] font-bold text-xs uppercase tracking-widest shadow-sm hover:scale-105 transition-transform cursor-default">
              <span className="w-2 h-2 rounded-full bg-[#B80B38] animate-pulse" />
              Agensi Digital Terpercaya
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.15] tracking-tight">
              Partner Tepat Untuk <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B80B38] to-amber-500 drop-shadow-sm">Marketing Digital</span> <br className="hidden md:block" />
              dan Bisnismu!
            </h1>
            
            <p className="text-base md:text-lg font-bold text-slate-800 leading-relaxed mx-auto md:mx-0 max-w-xl">
              Dapatkan Pelayanan Terbaik Dari Tim SPESIALIS Kami Sebagai Mitra Professional untuk Pertumbuhan Bisnismu Yang Berkesinambungan.
            </p>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal mx-auto md:mx-0 max-w-xl">
              Toekang Digital Adalah Agensi Digital Yang Bergerak Di Bidang Jasa Pembuatan Website, Aplikasi Mobile, Social Media Marketing, Digital Ads, Logo Dan Branding, dengan tim{" "}
              <span className="font-bold text-[#B80B38]">SPESIALIS</span> yang siap bantu wujudkan suksesnya bisnis kamu di dunia online.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <button
                onClick={() => setBukaKontak(true)}
                className="relative overflow-hidden group bg-gradient-to-r from-[#B80B38] to-[#96092e] text-white font-bold text-sm uppercase tracking-widest px-8 md:px-10 py-4 rounded-xl shadow-[0_10px_20px_rgba(184,11,56,0.2)] hover:shadow-[0_10px_30px_rgba(184,11,56,0.4)] transition-all duration-500 hover:-translate-y-1 w-full sm:w-auto"
              >
                <div className="absolute inset-0 w-1/4 h-full bg-white/20 skew-x-[-20deg] group-hover:translate-x-[400%] transition-transform duration-700 ease-in-out left-[-20%]" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {bukaKontak ? "✓ Permintaan Terkirim" : "Daftar Gratis"}
                  {!bukaKontak && <span className="group-hover:translate-x-1 transition-transform">→</span>}
                </span>
              </button>

              <button className="group relative overflow-hidden bg-[#FEF5E4]/80 backdrop-blur-sm border border-[#B80B38]/15 hover:bg-white text-slate-800 hover:text-[#B80B38] font-bold text-sm uppercase tracking-widest px-8 md:px-10 py-4 rounded-xl shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center">
                Pelajari Lebih Lanjut
              </button>
            </div>

            {bukaKontak && (
              <div className="p-4 bg-white/90 backdrop-blur-md border border-green-200 rounded-xl shadow-xl max-w-sm animate-fade-in mt-4 text-sm text-slate-700 flex items-center gap-3 mx-auto md:mx-0 text-left">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <span>Permintaan berhasil dikirim. Tim kami akan segera menghubungi Anda.</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main>
        {/* 2. SERVICES SECTION */}
        <section className="py-16 md:py-20 lg:py-28 bg-white relative">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-12 md:mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                Layanan <span className="text-[#B80B38] relative inline-block">
                  Terbaik
                  <span className="absolute bottom-1 left-0 w-full h-2 bg-amber-200 -z-10 transform -rotate-1"></span>
                </span> Kami
              </h2>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm md:text-base">
                Solusi digital all-in-one untuk meroketkan skala bisnis Anda ke level selanjutnya.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                { title: "Social Media Management", desc: "Instagram | Facebook | Admin Post | Copywriting" },
                { title: "Digital Ads", desc: "Instagram Ads | Facebook Ads | Google Ads" },
                { title: "Web Development", desc: "E-Commerce | Landing Page | Company Profile" },
                { title: "Landingpage Pro", desc: "Brand Concept | Sales Page | Lead Generations" },
                { title: "Marketplace Management", desc: "Admin Store | Optimasi Iklan | Responsive Chat" },
                { title: "Video Promotions", desc: "Reels | Story | YouTube | Video Explainer" },
                { title: "App Development", desc: "Website App | Mobile App | UI & UX" },
                { title: "Logo Design Pro", desc: "Logo Idea | Filosofi | Guideline" },
              ].map((service, index) => (
                <div 
                  key={index} 
                  className="group relative p-6 md:p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-[#B80B38]/10 transition-all duration-500 transform hover:-translate-y-2 cursor-pointer flex flex-col items-center text-center overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FEF5E4]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10 w-14 h-14 md:w-16 md:h-16 mb-4 md:mb-6 rounded-2xl bg-[#FEF5E4] text-[#B80B38] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#B80B38] group-hover:text-white transition-all duration-500">
                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="relative z-10 text-slate-900 group-hover:text-[#B80B38] font-black text-base md:text-lg mb-2 md:mb-3 leading-tight transition-colors duration-300">{service.title}</h3>
                  <p className="relative z-10 text-slate-500 text-xs md:text-sm font-medium leading-relaxed group-hover:text-slate-700 transition-colors duration-300">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. METHODOLOGY INTERACTIVE FUNNEL SECTION */}
        <section className="w-full bg-[#B80B38] text-white py-16 md:py-24 lg:py-36 relative overflow-hidden">
          <div className="absolute top-[-10%] right-[-20%] md:right-[-10%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-white/5 blur-[80px] md:blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-20%] md:left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-amber-400/10 blur-[80px] md:blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* SISI KIRI: Daftar Alur Fase */}
              <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l-2 border-white/10 space-y-8 md:space-y-12">
                <div 
                  className="absolute left-[-2px] w-[2px] bg-gradient-to-b from-amber-400 to-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)] transition-all duration-500 ease-out hidden sm:block"
                  style={{
                    height: "30%",
                    top: activePhase === 0 ? "0%" : activePhase === 1 ? "36%" : "72%"
                  }}
                />
                 <div 
                  className="absolute left-[-2px] w-[2px] bg-gradient-to-b from-amber-400 to-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)] transition-all duration-500 ease-out sm:hidden"
                  style={{
                    height: "33%",
                    top: activePhase === 0 ? "0%" : activePhase === 1 ? "33%" : "66%"
                  }}
                />

                {alurMetodologi.map((item, i) => {
                  const isAktif = i === activePhase;
                  return (
                    <div 
                      key={i} 
                      onClick={() => setActivePhase(i)}
                      onMouseEnter={() => setActivePhase(i)}
                      className={`group relative space-y-2 cursor-pointer transition-all duration-500 pl-3 md:pl-4 py-3 rounded-xl ${
                        isAktif ? "bg-white/5 backdrop-blur-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]" : "opacity-40 hover:opacity-70"
                      }`}
                    >
                      <div className={`absolute left-[-33px] sm:left-[-42px] top-7 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
                        isAktif ? "border-amber-400 bg-amber-400 scale-125 shadow-[0_0_10px_rgba(251,191,36,0.6)]" : "border-white/30 bg-[#B80B38]"
                      }`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform duration-300" />
                      </div>

                      <div className="flex items-center gap-2 md:gap-3 font-mono text-[9px] md:text-[10px] font-bold tracking-widest text-amber-300">
                        <span>PHASE {item.nomor}</span>
                        <span className="w-3 md:w-4 h-[1px] bg-amber-300/40" />
                        <span className="text-white/60 font-sans tracking-normal uppercase text-[8px] md:text-[9px] font-medium">{item.tagline}</span>
                      </div>

                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-white transition-colors duration-300">
                        {item.kata}
                      </h3>
                      
                      <div className={`grid transition-all duration-500 ease-in-out ${isAktif ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 overflow-hidden pointer-events-none"}`}>
                        <p className="text-xs md:text-sm text-white/80 font-medium leading-relaxed max-w-2xl pt-1 overflow-hidden pr-2">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* SISI KANAN: Realistik iPhone Frame */}
              <div className="lg:col-span-5 flex justify-center relative mt-8 lg:mt-0 px-2 sm:px-0">
                <div className="w-[320px] h-[650px] bg-slate-900 rounded-[50px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.1)_inset] p-2.5 relative transform scale-[0.85] sm:scale-100 origin-top hover:-translate-y-2 transition-all duration-500 ease-out z-10">
                  <div className="absolute left-[-3px] top-[120px] w-[3px] h-[25px] bg-slate-700 rounded-l-md" /> 
                  <div className="absolute left-[-3px] top-[170px] w-[3px] h-[50px] bg-slate-700 rounded-l-md" /> 
                  <div className="absolute left-[-3px] top-[230px] w-[3px] h-[50px] bg-slate-700 rounded-l-md" /> 
                  <div className="absolute right-[-3px] top-[190px] w-[3px] h-[75px] bg-slate-700 rounded-r-md" /> 

                  <div className="w-full h-full bg-black rounded-[40px] relative overflow-hidden shadow-[inset_0_0_10px_rgba(0,0,0,1)]">
                    <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-[110px] h-[30px] bg-black rounded-full z-50 flex items-center justify-between px-3 shadow-[inset_0_0_2px_rgba(255,255,255,0.15)]">
                       <div className="w-2.5 h-2.5 rounded-full bg-[#111] shadow-[inset_0_0_2px_rgba(255,255,255,0.2)]" />
                       <div className="w-2.5 h-2.5 rounded-full bg-green-900/40 relative">
                         <div className="absolute inset-0 m-auto w-1 h-1 bg-green-400 rounded-full animate-pulse" />
                       </div>
                    </div>

                    <div className={`absolute top-0 w-full h-12 z-40 flex justify-between items-center px-6 text-[11px] font-bold pt-2 transition-colors duration-500 ${activePhase === 0 ? "text-black" : "text-white"}`}>
                       <span>09:41</span>
                       <div className="flex gap-1.5 items-center">
                         <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21L24 3h-4L12 17 4 3H0l12 18z" opacity="0.3"/><path d="M12 21L24 3h-4L12 17 4 3H0l12 18z"/></svg>
                         <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C7.6 3 3.6 4.6.6 7.2l1.4 1.7C4.5 6.6 8 5.2 12 5.2s7.5 1.4 10 3.7l1.4-1.7C20.4 4.6 16.4 3 12 3zm0 4.5c-3 0-5.8 1.1-7.9 2.9l1.4 1.7c1.7-1.4 3.9-2.2 6.4-2.2s4.7.8 6.4 2.2l1.4-1.7c-2-1.8-4.8-2.9-7.8-2.9zm0 4.5c-1.6 0-3.1.6-4.3 1.5l1.4 1.7c.8-.7 1.8-1 2.9-1s2.1.4 2.9 1l1.4-1.7c-1.2-1-2.7-1.5-4.3-1.5zm0 4.5c-.5 0-1 .2-1.4.5l1.4 1.7 1.4-1.7c-.4-.3-.9-.5-1.4-.5z"/></svg>
                         <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M2 7h16v10H2V7zm18 3v4h2v-4h-2zm-2 1H4v6h14v-6z"/></svg>
                       </div>
                    </div>

                    <div className={`w-full h-full bg-white flex flex-col font-sans select-none pt-12 absolute inset-0 transition-all duration-500 ease-in-out ${activePhase === 0 ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}>
                      <div className="px-5 py-2 flex justify-between items-center border-b border-slate-100 text-slate-900 font-black tracking-tight text-sm">
                        <span>toekang.digital</span>
                        <div className="flex gap-3 text-slate-900">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
                        </div>
                      </div>
                      <div className="p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-[#B80B38] p-[2px]">
                            <div className="w-full h-full bg-white rounded-full p-[2px]">
                              <div className="w-full h-full bg-[#B80B38] rounded-full flex items-center justify-center text-white font-black text-xs">td</div>
                            </div>
                          </div>
                          <div className="flex space-x-5 text-center text-xs">
                            <div><p className="font-black text-slate-800 text-sm">128</p><p className="text-slate-500 text-[10px]">Posts</p></div>
                            <div><p className="font-black text-slate-800 text-sm">15.4K</p><p className="text-slate-500 text-[10px]">Followers</p></div>
                          </div>
                        </div>
                        <div className="text-xs space-y-1 text-slate-900">
                          <p className="font-black text-sm">Toekang Digital | Agency</p>
                          <p className="text-slate-600 leading-relaxed">🚀 We connect, develop, and convert your digital dreams into reality. #GrowWithUs</p>
                          <p className="text-blue-600 font-medium">linktr.ee/toekangdigital</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-[1px] bg-slate-200 flex-1">
                        {["https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300", "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=300", "https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=300", "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=300", "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=300", "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=300", "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=300", "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=300", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300"].map((img, idx) => (
                          <div key={idx} className="bg-cover bg-center aspect-square" style={{ backgroundImage: `url('${img}')` }} />
                        ))}
                      </div>
                    </div>

                    <div className={`w-full h-full bg-[#0f172a] text-white flex flex-col font-sans select-none pt-12 px-5 absolute inset-0 transition-all duration-500 ease-in-out ${activePhase === 1 ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}>
                      <div className="flex items-center justify-between border-b border-slate-700 pb-3 pt-2">
                        <div className="text-[10px] font-bold text-amber-400 tracking-widest flex items-center gap-2">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
                          DEV.ENVIRONMENT
                        </div>
                      </div>
                      <div className="mt-6 space-y-5 flex-1">
                        <div className="text-xl font-black leading-tight text-white">High Performance <br />Modern Stack.</div>
                        <div className="w-full bg-[#1e293b] rounded-xl p-4 font-mono text-[9px] text-slate-300 space-y-2 border border-slate-700 shadow-inner">
                          <div className="flex gap-1 mb-2">
                            <div className="w-2 h-2 rounded-full bg-red-400"></div>
                            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                            <div className="w-2 h-2 rounded-full bg-green-400"></div>
                          </div>
                          <p><span className="text-pink-400">import</span> {'{'} <span className="text-blue-300">Success</span> {'}'} <span className="text-pink-400">from</span> <span className="text-green-300">'@toekang/digital'</span>;</p>
                          <p className="pt-2"><span className="text-blue-400">const</span> <span className="text-yellow-200">buildProject</span> = <span className="text-blue-400">async</span> () ={'>'} {'{'}</p>
                          <p className="pl-4"><span className="text-blue-400">await</span> <span className="text-blue-300">optimizeSpeed</span>();</p>
                          <p className="pl-4"><span className="text-pink-400">return</span> <span className="text-blue-300">UI_UX_Premium</span>;</p>
                          <p>{'}'};</p>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-[10px] font-bold text-slate-400"><span>Build Progress</span><span>98%</span></div>
                          <div className="h-1.5 bg-slate-700 rounded-full w-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 w-[98%] rounded-full relative">
                              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={`w-full h-full bg-[#050505] text-white flex flex-col font-sans select-none pt-12 px-5 absolute inset-0 transition-all duration-500 ease-in-out ${activePhase === 2 ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-2">Live Revenue</div>
                      <div className="text-3xl font-black text-emerald-400 mt-1 flex items-center gap-1">
                        <span className="text-xl">Rp</span>148.2M
                      </div>
                      <div className="text-xs text-emerald-500 font-bold mt-1">↑ +24.5% vs Last Month</div>
                      <div className="mt-6 flex items-end justify-between h-36 gap-1.5 border-b border-slate-800 pb-1 w-full">
                        {[40, 65, 35, 80, 55, 95, 120, 90, 140].map((h, idx) => (
                          <div key={idx} className="w-full bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-sm relative group hover:opacity-80 transition-opacity cursor-pointer" style={{ height: `${h}px` }}>
                            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <div className="bg-[#111] border border-slate-800 rounded-xl p-3">
                           <div className="text-[10px] text-slate-500 font-bold">Conversion</div>
                           <div className="text-base font-black text-white mt-1">4.8%</div>
                        </div>
                        <div className="bg-[#111] border border-slate-800 rounded-xl p-3">
                           <div className="text-[10px] text-slate-500 font-bold">Total Leads</div>
                           <div className="text-base font-black text-white mt-1">8,402</div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. CLIENT & PARTNERS SECTION */}
        <section className="py-16 md:py-20 lg:py-28 bg-[#FEF5E4] border-b border-amber-900/5">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 text-center space-y-20 md:space-y-24">
            
            <div className="space-y-8 md:space-y-12">
              <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-[#B80B38] uppercase tracking-wide px-4">
                <span className="font-black text-slate-900">Ratusan Client</span> Sudah <span className="font-black text-slate-900">Kerja Sama</span> Dengan Kami
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-6 justify-items-center opacity-80">
                {Array.from({ length: 24 }).map((_, index) => (
                  <div 
                    key={index} 
                    className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center border border-slate-200 grayscale hover:grayscale-0 hover:bg-white hover:scale-110 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <span className="text-[9px] md:text-[10px] lg:text-xs font-bold text-slate-400">Client {index + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-16 md:w-24 h-1 bg-[#B80B38]/20 mx-auto rounded-full" />

            <div className="space-y-12 md:space-y-16">
              <div className="space-y-3 px-4">
                <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-[#B80B38] tracking-wide leading-tight">
                  Partner Supporting Teknologi Layanan <br className="hidden md:block"/> Toekang Digital Indonesia
                </h2>
                <p className="text-slate-600 font-medium text-sm md:text-base">Teknologi Ini Membantu Bisnis Kamu Semakin Melejit</p>
              </div>
              
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-10 lg:gap-16">
                {[
                  { name: "Cloudflare", url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Cloudflare_Logo.svg" },
                  { name: "LiteSpeed", url: "data:image/svg+xml;utf8,<svg viewBox='0 0 250 50' xmlns='http://www.w3.org/2000/svg'><text x='10' y='35' font-family='Arial, sans-serif' font-size='32' font-weight='900' fill='%230b2a5c'>LITE<tspan fill='%23f7931e'>S</tspan>PEED</text></svg>" }, 
                  { name: "CloudLinux", url: "data:image/svg+xml;utf8,<svg viewBox='0 0 250 50' xmlns='http://www.w3.org/2000/svg'><path d='M25 15 A 10 10 0 1 1 24.9 15' fill='none' stroke='%233476b7' stroke-width='4' stroke-dasharray='5,4'/><circle cx='25' cy='25' r='6' fill='%233476b7'/><text x='45' y='33' font-family='Arial, sans-serif' font-size='24' font-weight='bold'><tspan fill='%233476b7'>Cloud</tspan><tspan fill='%23444'>Linux</tspan></text></svg>" }, 
                  { name: "Comodo", url: "data:image/svg+xml;utf8,<svg viewBox='0 0 200 50' xmlns='http://www.w3.org/2000/svg'><text x='10' y='35' font-family='Arial, sans-serif' font-size='26' font-weight='bold' fill='%23e3242b'>COMODO</text></svg>" },
                  { name: "Imunify360", url: "data:image/svg+xml;utf8,<svg viewBox='0 0 200 50' xmlns='http://www.w3.org/2000/svg'><rect x='10' y='10' width='28' height='28' rx='4' fill='%2311b551'/><circle cx='24' cy='24' r='7' fill='white'/><text x='45' y='32' font-family='Arial, sans-serif' font-size='22' font-weight='bold' fill='%23444'>imunify<tspan fill='%2311b551'>360</tspan></text></svg>" },
                  { name: "cPanel", url: "https://cdn.worldvectorlogo.com/logos/cpanel.svg" },
                  { name: "NGINX", url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Nginx_logo.svg" },
                  { name: "Apache", url: "https://upload.wikimedia.org/wikipedia/commons/d/db/Apache_Software_Foundation_Logo_%282016%29.svg" }
                ].map((partner, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col items-center justify-center gap-2 md:gap-3 group cursor-pointer w-16 sm:w-20 md:w-28"
                  >
                    <img 
                      src={partner.url} 
                      alt={partner.name} 
                      className="h-8 sm:h-10 md:h-14 w-auto object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 drop-shadow-sm group-hover:drop-shadow-lg"
                    />
                    <span className="text-[8px] md:text-[10px] lg:text-xs font-bold text-slate-500 group-hover:text-[#B80B38] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 md:translate-y-2 group-hover:translate-y-0 text-center">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 5. TECH STACK PROGRAMMING */}
        <section className="py-16 md:py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-12 md:space-y-16">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#B80B38] leading-tight">
                Framework & Bahasa Pemrograman <br className="hidden md:block"/> Andalan Kami
              </h2>
              <p className="text-slate-600 font-medium text-sm md:text-base">Dibangun menggunakan standar industri terbaik untuk performa maksimal</p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 justify-items-center">
              {techStack.map((tech) => (
                <div key={tech.name} className="group flex flex-col items-center gap-2 md:gap-3 cursor-pointer">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500">
                    <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain drop-shadow-sm group-hover:drop-shadow-xl" />
                  </div>
                  <span className="text-slate-500 font-bold text-[10px] md:text-sm opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 text-center">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. LATEST WORK */}
        <section className="py-16 md:py-20 lg:py-28 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-12 gap-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-center md:text-left">Latest Work</h2>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                <button className="bg-amber-400 text-slate-900 font-bold px-5 py-2 md:px-6 md:py-2 rounded-full transition-transform hover:scale-105 flex items-center gap-2 text-xs md:text-sm shadow-[0_0_15px_rgba(251,191,36,0.4)]">
                  Website Dev
                </button>
                <button className="bg-transparent border border-white/30 hover:border-white text-white font-bold px-5 py-2 md:px-6 md:py-2 rounded-full transition-all hover:bg-white/10 flex items-center gap-2 text-xs md:text-sm">
                  Social Media
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                { title: "PT. Alpha Future", img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=800&auto=format&fit=crop" },
                { title: "Risman Harefa", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800&auto=format&fit=crop" },
                { title: "Wahana Inovasi", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" }
              ].map((item, i) => (
                <div key={i} className="group relative bg-slate-800 rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer shadow-2xl">
                  <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 text-center flex flex-col items-center justify-end h-full">
                    <h3 className="text-amber-400 font-black text-xl md:text-2xl mb-2 tracking-widest transform group-hover:-translate-y-4 transition-transform duration-500">{item.title}</h3>
                    <p className="text-white/80 text-xs md:text-sm font-medium mb-6 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">Company Profile Website</p>
                    
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#B80B38] text-white opacity-0 transform translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
                      ↗
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6.5. ARTIKEL DARI SANITY CMS */}
        <section className="py-16 md:py-20 lg:py-28 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-12 md:mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                Artikel & Info <span className="text-[#B80B38]">Terbaru</span>
              </h2>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm md:text-base">
                Data di bawah ini ditarik secara real-time langsung dari Sanity CMS.
              </p>
            </div>

            {/* Logika untuk menampilkan loading atau data */}
            {posts.length === 0 ? (
              <div className="flex justify-center items-center py-10">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#B80B38]"></div>
                <span className="ml-3 text-slate-500 font-medium">Memuat data dari Sanity...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {posts.map((post: any) => (
                  <Link 
                    key={post._id} 
                    href={`/blog/${post.slug.current}`}
                    className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer group"
                  >
                    <div>
                      <div className="inline-block px-3 py-1 mb-4 rounded-full bg-amber-100 text-amber-700 font-bold text-[10px] uppercase tracking-widest">
                        Artikel
                      </div>
                      <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-[#B80B38] transition-colors">
                        {post.title}
                      </h3>
                    </div>
                    
                    <div className="mt-6 flex items-center gap-2 text-[#B80B38] font-bold text-sm">
                      Baca Selengkapnya
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 7. DIRECT ACCESS CTA */}
        <section className="py-16 md:py-20 lg:py-28 bg-gradient-to-br from-[#B80B38] to-[#60061d] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-white/5 rounded-full blur-2xl md:blur-3xl -translate-y-1/2 translate-x-1/4" />
          
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20 relative z-10">
            <div className="w-full md:w-2/5 flex justify-center md:justify-end order-2 md:order-1">
              <div className="aspect-square w-full max-w-[280px] sm:max-w-sm rounded-3xl overflow-hidden border-4 md:border-8 border-white/20 shadow-2xl relative group cursor-pointer">
                 <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" alt="Tim Toekang Digital" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                 <div className="absolute inset-0 bg-[#B80B38]/30 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </div>
            
            <div className="w-full md:w-3/5 space-y-4 md:space-y-6 text-center md:text-left order-1 md:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
                Dapatkan Akses <br/>
                Langsung ke Tim <br/>
                Kami Sebagai <br/>
                Mitra Professional <br/>
                Bisnismu
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0 md:text-justify">
                Anda butuh website yang unik, profesional, dan sesuai kebutuhan bisnis Anda? Atau Anda Butuh Pengelolaan Sosial Media dan Iklan Digital, Kami siap membantu!
              </p>
              <div className="pt-4">
                <button className="bg-white text-[#B80B38] hover:bg-amber-400 hover:text-slate-900 font-bold px-6 py-3 md:px-8 md:py-4 rounded-full transition-all duration-300 shadow-xl hover:-translate-y-1 uppercase tracking-widest text-xs md:text-sm w-full sm:w-auto">
                  Hubungi Kami Sekarang
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. WORKSHOP SPEAKER SECTION */}
        <section className="py-16 md:py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-12 lg:gap-20">
            <div className="w-full md:w-1/2 space-y-5 md:space-y-6 text-center md:text-left">
              <div className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-slate-100 text-slate-600 font-bold text-[10px] md:text-xs uppercase tracking-widest">
                🌟 Event & Workshop
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                Pembicara Workshop <br />
                <span className="text-[#B80B38]">Digital Marketing</span> <br />
                Profesional
              </h2>
              <div className="space-y-3 md:space-y-4 text-slate-600 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl mx-auto md:mx-0 md:text-justify">
                <p>
                  Di era digital, pemasaran bukan lagi sekadar tentang iklan di baliho atau brosur cetak. Semua bisnis harus hadir secara strategis di dunia online. Tantangannya? Tidak semua pemilik bisnis memahami cara efektif memanfaatkan media digital untuk menjangkau pasar yang lebih luas.
                </p>
                <p>
                  Inilah mengapa peran pembicara workshop digital marketing sangat penting. Melalui workshop, peserta tidak hanya mendapatkan wawasan terbaru tentang tren digital, tetapi juga strategi praktis yang bisa langsung diterapkan untuk meningkatkan penjualan.
                </p>
              </div>
              
              <div className="pt-4 flex justify-center md:justify-start">
                <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-8 md:px-10 py-3 md:py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 uppercase tracking-widest text-xs md:text-sm w-full sm:w-auto text-center">
                  Undang Sebagai Pembicara
                </button>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 relative h-[300px] sm:h-[400px] lg:h-[500px] flex justify-center items-center mt-6 md:mt-0">
              <div className="absolute z-10 right-0 md:right-4 lg:right-10 top-0 md:top-6 lg:top-10 w-2/3 aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white hover:z-30 hover:scale-105 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop" alt="Workshop 1" className="w-full h-full object-cover" />
              </div>
              <div className="absolute z-20 left-0 md:left-4 lg:left-10 bottom-0 md:bottom-6 lg:bottom-10 w-1/2 aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white hover:scale-105 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1558403194-611308249627?q=80&w=800&auto=format&fit=crop" alt="Workshop 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* 9. SERVICE DETAILS / CHECKLIST */}
        <section className="py-16 md:py-20 lg:py-28 bg-[#FEF5E4] border-t border-amber-900/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-12">
            <div className="space-y-4 max-w-4xl mx-auto">
              <p className="text-[#B80B38] font-bold text-sm md:text-base tracking-wide uppercase">
                Website Development Service - CMS, Laravel, NextJS, React, Typescript
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#B80B38] leading-tight">
                Jasa Pembuatan & Maintenance Website <br className="hidden lg:block"/>
                Custom Sesuai Kebutuhan Anda
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 md:gap-y-5 max-w-4xl mx-auto text-left px-2 sm:px-0">
              {[
                "Pembuatan Website Penjualan Property / Rumah", "Jasa Pembuatan Website Travel",
                "Website Penjualan Apartemen / Perumahan", "Jasa Pembuatan Website Landing Page",
                "Jasa Pembuatan Website Tour", "Jasa Pembuatan Website Personal Blog",
                "Website Klinik Kesehatan / Rumah Sakit", "Jasa Website Katalog Produk",
                "Pembuatan Website Tour Umroh / Tour Haji", "Jasa Pembuatan Website Portal Berita",
                "Jasa Pembuatan Website Sistem Aplikasi", "Jasa Pembuatan Website Sekolah",
                "Website Custom Sesuai Kebutuhan", "Website Toko Online / Ecommerce",
                "Jasa Pembuatan Website MLM", "Pembuatan Website Company Profile"
              ].map((feature, i) => (
                <div key={i} className="flex items-start sm:items-center gap-3 group">
                  <svg className="w-5 h-5 text-[#B80B38] shrink-0 mt-0.5 sm:mt-0 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-slate-700 font-medium text-sm md:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-10 py-3.5 rounded-xl transition-all uppercase tracking-widest text-xs md:text-sm">
                Selengkapnya
              </button>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}