"use client";

import React, { useState, useEffect, useRef } from "react";
import { client } from "@/sanity/lib/client"; 
import Link from "next/link";

// ==========================================
// 0. KOMPONEN ANIMASI REVEAL (STAGGERED & BLUR)
// ==========================================
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible 
          ? 'opacity-100 translate-y-0 blur-0' 
          : 'opacity-0 translate-y-12 blur-[8px]'
      } ${className}`} 
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ==========================================
// HALAMAN UTAMA (HOME)
// ==========================================
export default function Home() {
  const [bukaKontak, setBukaKontak] = useState(false);
  const [activePhase, setActivePhase] = useState(0);
  const [activePortfolio, setActivePortfolio] = useState("Semua");
  const [posts, setPosts] = useState<any[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Fungsi penarik data Sanity
  useEffect(() => {
    const ambilDataSanity = async () => {
      try {
        const data = await client.fetch(`*[_type == "post"] | order(_createdAt desc)`);
        setPosts(data);
      } catch (error) {
        console.error("Gagal menarik data:", error);
      }
    };
    ambilDataSanity();
  }, []);

  // Fungsi Indikator Scroll Bar Atas
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Data Base Konten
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

  const portfolioData = [
    { title: "PT. Alpha Future", category: "Website Dev", type: "Company Profile", img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=800&auto=format&fit=crop" },
    { title: "Risman Harefa", category: "Social Media", type: "Instagram Feed", img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800&auto=format&fit=crop" },
    { title: "Wahana Inovasi", category: "Website Dev", type: "Dashboard App", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" },
    { title: "Kopi Kenangan", category: "Social Media", type: "TikTok Campaign", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop" },
  ];

  const filteredPortfolio = activePortfolio === "Semua" 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activePortfolio);

  return (
    <div className="bg-[#0B1120] selection:bg-[#B80B38] selection:text-white">
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1.5 bg-gradient-to-r from-[#B80B38] to-amber-400 z-[100] transition-all duration-300 ease-out rounded-r-full shadow-[0_0_10px_rgba(251,191,36,0.5)]" 
        style={{ width: `${scrollProgress * 100}%` }} 
      />

      {/* =========================================================================
          LAYER 1: HERO & SERVICES
          ========================================================================= */}
      <div className="relative w-full">
        
        {/* 1. HERO SECTION (STICKY) */}
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden z-0">
          <header 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FEF5E4] via-[#FEF5E4]/95 to-[#FEF5E4]/40 z-10" />
            
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full h-full relative z-20 flex flex-col justify-center mt-10 md:mt-0">
              <div className="max-w-2xl text-center md:text-left flex flex-col gap-5 md:gap-6">
                
                <Reveal delay={100}>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-[#B80B38]/20 text-[#B80B38] font-bold text-xs uppercase tracking-widest shadow-sm cursor-default">
                    <span className="w-2 h-2 rounded-full bg-[#B80B38] animate-pulse" />
                    Agensi Digital Terpercaya
                  </div>
                </Reveal>

                <Reveal delay={200}>
                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                    Partner Tepat Untuk <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B80B38] to-amber-500 drop-shadow-sm">Marketing Digital</span> <br className="hidden md:block" />
                    dan Bisnismu!
                  </h1>
                </Reveal>
                
                <Reveal delay={300}>
                  <p className="text-base md:text-lg font-bold text-slate-800 leading-relaxed mx-auto md:mx-0 max-w-xl">
                    Dapatkan Pelayanan Terbaik Dari Tim SPESIALIS Kami Sebagai Mitra Professional untuk Pertumbuhan Bisnismu Yang Berkesinambungan.
                  </p>
                </Reveal>
                
                <Reveal delay={400}>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal mx-auto md:mx-0 max-w-xl hidden md:block">
                    Toekang Digital Adalah Agensi Digital Yang Bergerak Di Bidang Jasa Pembuatan Website, Aplikasi Mobile, Social Media Marketing, Digital Ads, Logo Dan Branding.
                  </p>
                </Reveal>

                <Reveal delay={500} className="pt-2 relative z-[60]">
                  <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                    <button onClick={() => setBukaKontak(true)} className="relative overflow-hidden group bg-gradient-to-r from-[#B80B38] to-[#96092e] text-white font-bold text-sm uppercase tracking-widest px-10 py-4.5 rounded-2xl shadow-[0_10px_20px_rgba(184,11,56,0.2)] hover:shadow-[0_10px_40px_rgba(184,11,56,0.5)] transition-all duration-500 hover:-translate-y-1 w-full sm:w-auto h-[56px] cursor-pointer">
                      <div className="absolute inset-0 w-1/4 h-full bg-white/20 skew-x-[-20deg] group-hover:translate-x-[400%] transition-transform duration-700 ease-in-out left-[-20%]" />
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {bukaKontak ? "✓ Permintaan Terkirim" : "Daftar Gratis"}
                        {!bukaKontak && <span className="group-hover:translate-x-1 transition-transform">→</span>}
                      </span>
                    </button>
                    <button className="group relative overflow-hidden bg-[#FEF5E4]/80 backdrop-blur-sm border border-[#B80B38]/15 hover:bg-white text-slate-800 hover:text-[#B80B38] font-bold text-sm uppercase tracking-widest px-10 py-4.5 rounded-2xl shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center h-[56px] cursor-pointer">
                      Pelajari Lebih Lanjut
                    </button>
                  </div>
                </Reveal>

              </div>
            </div>
            
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce opacity-70 pointer-events-none">
              <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1">
                <div className="w-1.5 h-3 bg-slate-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </header>
        </div>

        {/* 👇 BUFFER SCROLL 1: Memberi waktu ekstra agar Hero tidak langsung tertutup */}
        <div className="h-[50vh] w-full pointer-events-none" />

        {/* 2. SERVICES SECTION (MELUNCUR) */}
        <div className="relative z-10 bg-white rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-30px_80px_rgba(0,0,0,0.15)] border-t border-slate-100 overflow-hidden">
          <section className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
              
              <div className="text-center mb-16 space-y-4">
                <Reveal delay={0}>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                    Layanan <span className="text-[#B80B38] relative inline-block">Terbaik<span className="absolute bottom-2 left-0 w-full h-3 bg-amber-200 -z-10 transform -rotate-2"></span></span> Kami
                  </h2>
                </Reveal>
                <Reveal delay={150}>
                  <p className="text-slate-500 font-medium max-w-2xl mx-auto text-base">
                    Solusi digital all-in-one untuk meroketkan skala bisnis Anda ke level selanjutnya.
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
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
                  <Reveal key={index} delay={200 + (index * 100)}>
                    <div className="group relative p-8 rounded-[2rem] bg-slate-50 hover:bg-white border border-slate-100 shadow-sm hover:shadow-[0_20px_40px_rgba(184,11,56,0.1)] transition-all duration-500 transform hover:-translate-y-3 cursor-pointer flex flex-col items-center text-center overflow-hidden h-full">
                      <div className="relative z-10 w-16 h-16 mb-6 rounded-2xl bg-[#FEF5E4] text-[#B80B38] flex items-center justify-center group-hover:rotate-12 group-hover:bg-[#B80B38] group-hover:text-white transition-all duration-500 shadow-md">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                      </div>
                      <h3 className="relative z-10 text-slate-900 group-hover:text-[#B80B38] font-black text-lg mb-3 leading-tight transition-colors duration-300">{service.title}</h3>
                      <p className="relative z-10 text-slate-500 text-sm font-medium leading-relaxed group-hover:text-slate-700 transition-colors duration-300">{service.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* =========================================================================
          LAYER 2: METHODOLOGY & CLIENTS
          ========================================================================= */}
      <div className="relative w-full">
        
        {/* 3. METHODOLOGY FUNNEL (STICKY) */}
        <div className="relative md:sticky top-0 md:h-screen w-full flex items-center bg-[#B80B38] text-white z-0 overflow-hidden py-16 md:py-0 border-t-4 border-[#96092e]">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-white/5 blur-[120px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l-2 border-white/10 space-y-12">
                <div className="absolute left-[-2px] w-[2px] bg-gradient-to-b from-amber-400 to-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)] transition-all duration-500 ease-out hidden sm:block" style={{ height: "30%", top: activePhase === 0 ? "0%" : activePhase === 1 ? "36%" : "72%" }} />
                
                {alurMetodologi.map((item, i) => {
                  const isAktif = i === activePhase;
                  return (
                    <Reveal key={i} delay={i * 150}>
                      <div onClick={() => setActivePhase(i)} onMouseEnter={() => setActivePhase(i)} className={`group relative space-y-2 cursor-pointer transition-all duration-500 pl-4 py-3 rounded-xl ${isAktif ? "bg-white/5 backdrop-blur-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]" : "opacity-40 hover:opacity-70"}`}>
                        <div className={`absolute left-[-33px] sm:left-[-42px] top-7 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${isAktif ? "border-amber-400 bg-amber-400 scale-125 shadow-[0_0_10px_rgba(251,191,36,0.6)]" : "border-white/30 bg-[#B80B38]"}`}>
                          <div className="w-1.5 h-1.5 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform duration-300" />
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[10px] font-bold tracking-widest text-amber-300">
                          <span>PHASE {item.nomor}</span><span className="w-4 h-[1px] bg-amber-300/40" /><span className="text-white/60 font-sans uppercase text-[9px] font-medium">{item.tagline}</span>
                        </div>
                        <h3 className="text-3xl lg:text-4xl font-black tracking-tight text-white transition-colors duration-300">{item.kata}</h3>
                        <div className={`grid transition-all duration-500 ease-in-out ${isAktif ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"}`}>
                          <p className="text-sm text-white/80 font-medium leading-relaxed max-w-2xl pt-1 overflow-hidden">{item.desc}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delay={400} className="lg:col-span-5 flex justify-center relative mt-8 lg:mt-0">
                <div className="w-[320px] h-[650px] bg-slate-900 rounded-[50px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.1)_inset] p-2.5 relative transform scale-[0.85] sm:scale-100 hover:-translate-y-2 transition-all duration-500 ease-out z-10">
                  <div className="w-full h-full bg-black rounded-[40px] relative overflow-hidden shadow-[inset_0_0_10px_rgba(0,0,0,1)]">
                    <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-[110px] h-[30px] bg-black rounded-full z-50 flex items-center justify-between px-3">
                       <div className="w-2.5 h-2.5 rounded-full bg-[#111]" />
                       <div className="w-2.5 h-2.5 rounded-full bg-green-900/40 relative"><div className="absolute inset-0 m-auto w-1 h-1 bg-green-400 rounded-full animate-pulse" /></div>
                    </div>
                    {/* Tampilan 1: IG */}
                    <div className={`w-full h-full bg-white flex flex-col pt-12 absolute inset-0 transition-all duration-500 ease-in-out ${activePhase === 0 ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}>
                      <div className="px-5 py-2 flex justify-between items-center border-b border-slate-100 text-slate-900 font-black text-sm"><span>toekang.digital</span></div>
                      <div className="p-4"><p className="font-black text-sm">Toekang Digital</p><p className="text-slate-600 text-xs">🚀 We connect, develop, and convert your digital dreams.</p></div>
                      <div className="grid grid-cols-3 gap-[1px] bg-slate-200 flex-1">
                        {["https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300", "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=300", "https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=300"].map((img, idx) => (<div key={idx} className="bg-cover bg-center aspect-square" style={{ backgroundImage: `url('${img}')` }} />))}
                      </div>
                    </div>
                    {/* Tampilan 2: Code */}
                    <div className={`w-full h-full bg-[#0f172a] text-white flex flex-col pt-12 px-5 absolute inset-0 transition-all duration-500 ease-in-out ${activePhase === 1 ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}>
                      <div className="text-[10px] font-bold text-amber-400 tracking-widest pt-2">DEV.ENVIRONMENT</div>
                      <div className="text-xl font-black mt-6 text-white">Modern Stack.</div>
                    </div>
                    {/* Tampilan 3: Chart */}
                    <div className={`w-full h-full bg-[#050505] text-white flex flex-col pt-12 px-5 absolute inset-0 transition-all duration-500 ease-in-out ${activePhase === 2 ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-2">Live Revenue</div>
                      <div className="text-3xl font-black text-emerald-400 mt-1">Rp148.2M</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* 👇 BUFFER SCROLL 2 */}
        <div className="h-[30vh] w-full pointer-events-none" />

        {/* 4 & 5. CLIENTS + TECH STACK (MELUNCUR) */}
        <div className="relative z-10 bg-[#FEF5E4] rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-30px_80px_rgba(0,0,0,0.25)] border-t border-amber-200/50">
          <section className="py-20 md:py-28 border-b border-amber-900/5">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 text-center space-y-20">
              
              <div className="space-y-12">
                <Reveal delay={0}>
                  <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-[#B80B38] uppercase tracking-wide px-4">
                    <span className="font-black text-slate-900">Ratusan Client</span> Sudah <span className="font-black text-slate-900">Kerja Sama</span>
                  </h2>
                </Reveal>
                <Reveal delay={150}>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-6 justify-items-center opacity-80">
                    {Array.from({ length: 16 }).map((_, index) => (
                      <div key={index} className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center border border-slate-200 grayscale hover:grayscale-0 hover:bg-white hover:scale-110 hover:shadow-xl transition-all duration-300 cursor-pointer">
                        <span className="text-[9px] md:text-[10px] lg:text-xs font-bold text-slate-400">Client {index + 1}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

              <div className="w-16 md:w-24 h-1 bg-[#B80B38]/20 mx-auto rounded-full" />

              <div className="space-y-12">
                <Reveal delay={0}>
                  <h2 className="text-xl md:text-3xl lg:text-4xl font-black text-[#B80B38] tracking-wide leading-tight">
                    Partner Supporting Teknologi Layanan
                  </h2>
                  <p className="text-slate-600 font-medium text-sm md:text-base mt-3">Teknologi Ini Membantu Bisnis Kamu Semakin Melejit</p>
                </Reveal>
                <Reveal delay={150}>
                  <div className="flex flex-wrap justify-center items-center gap-8 md:gap-10 lg:gap-16">
                    {[
                      { name: "Cloudflare", url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Cloudflare_Logo.svg" },
                      { name: "LiteSpeed", url: "data:image/svg+xml;utf8,<svg viewBox='0 0 250 50' xmlns='http://www.w3.org/2000/svg'><text x='10' y='35' font-family='Arial, sans-serif' font-size='32' font-weight='900' fill='%230b2a5c'>LITE<tspan fill='%23f7931e'>S</tspan>PEED</text></svg>" }, 
                      { name: "cPanel", url: "https://cdn.worldvectorlogo.com/logos/cpanel.svg" },
                      { name: "NGINX", url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Nginx_logo.svg" },
                      { name: "Apache", url: "https://upload.wikimedia.org/wikipedia/commons/d/db/Apache_Software_Foundation_Logo_%282016%29.svg" }
                    ].map((partner, index) => (
                      <div key={index} className="flex flex-col items-center justify-center gap-2 group cursor-pointer w-16 sm:w-20 md:w-28">
                        <img src={partner.url} alt={partner.name} className="h-8 sm:h-10 md:h-14 w-auto object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 drop-shadow-sm" />
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

            </div>
          </section>

          <section className="py-16 md:py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-12">
              <Reveal delay={0}>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#B80B38] leading-tight">
                  Framework & Bahasa Pemrograman
                </h2>
                <p className="text-slate-600 font-medium text-sm md:text-base mt-2">Dibangun menggunakan standar industri terbaik untuk performa maksimal</p>
              </Reveal>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-x-6 gap-y-10 md:gap-y-12 justify-items-center">
                {techStack.map((tech, index) => (
                  <Reveal key={tech.name} delay={index * 50}>
                    <div className="group flex flex-col items-center gap-2 cursor-pointer">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500">
                        <img src={tech.icon} alt={tech.name} className="w-full h-full object-contain drop-shadow-sm" />
                      </div>
                      <span className="text-slate-500 font-bold text-[10px] opacity-0 group-hover:opacity-100 transition-all duration-300">{tech.name}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* =========================================================================
          LAYER 3: PORTFOLIO & ARTIKEL
          ========================================================================= */}
      <div className="relative w-full">
        
        {/* 6. LATEST WORK PORTFOLIO (STICKY) */}
        <div className="relative md:sticky top-0 md:h-screen w-full flex items-center overflow-hidden bg-[#0B1120] text-white z-0 py-24 md:py-0">
          <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-[#B80B38]/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-8">
              <div className="space-y-4">
                <Reveal delay={0} className="flex items-center gap-3">
                  <span className="w-10 h-[2px] bg-amber-400"></span>
                  <span className="text-amber-400 font-bold tracking-widest uppercase text-xs">Portofolio Kami</span>
                </Reveal>
                <Reveal delay={150}>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                    Karya <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B80B38] to-pink-500">Terbaik</span> Kami.
                  </h2>
                </Reveal>
              </div>
              
              <Reveal delay={300} className="flex flex-wrap gap-2 md:gap-3">
                {["Semua", "Website Dev", "Social Media"].map((tab) => (
                  <button key={tab} onClick={() => setActivePortfolio(tab)} className={`px-6 py-2.5 rounded-full font-bold text-xs md:text-sm transition-all duration-300 ${activePortfolio === tab ? "bg-amber-400 text-slate-900 shadow-[0_0_20px_rgba(251,191,36,0.3)] transform scale-105" : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"}`}>
                    {tab}
                  </button>
                ))}
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredPortfolio.slice(0, 3).map((item, i) => (
                <Reveal key={i} delay={400 + (i * 150)}>
                  <div className="group relative rounded-[2rem] overflow-hidden aspect-[4/5] cursor-pointer bg-slate-800 border border-white/5 hover:border-amber-400/50 transition-colors duration-500 shadow-2xl">
                    <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0B1120]/60 to-[#0B1120] opacity-90 group-hover:opacity-70 transition-opacity duration-500" />
                    
                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                      <div className="self-end transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-widest shadow-xl">{item.category}</span>
                      </div>
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <p className="text-amber-400 text-xs md:text-sm font-bold tracking-widest uppercase mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.type}</p>
                        <h3 className="text-white font-black text-2xl md:text-3xl leading-tight mb-4 group-hover:text-amber-400 transition-colors">{item.title}</h3>
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-10 h-10 rounded-full bg-[#B80B38] flex items-center justify-center text-white transform -translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                            <svg className="w-5 h-5 transform group-hover:rotate-45 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                          </div>
                          <span className="text-sm font-bold text-white transform translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-200">Lihat Detail</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* 👇 BUFFER SCROLL 3 */}
        <div className="h-[30vh] w-full pointer-events-none" />

        {/* 6.5 ARTIKEL & AKHIR HALAMAN (MELUNCUR) */}
        <div className="relative z-10 bg-slate-50 rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-30px_80px_rgba(0,0,0,0.3)] border-t border-white/20">
          
          <section className="py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="text-center mb-12 md:mb-16 space-y-4">
                <Reveal delay={0}>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Artikel & Info <span className="text-[#B80B38]">Terbaru</span></h2>
                </Reveal>
                <Reveal delay={150}>
                  <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm md:text-base">Data di bawah ini ditarik secara real-time langsung dari Sanity CMS.</p>
                </Reveal>
              </div>

              {posts.length === 0 ? (
                <div className="flex justify-center items-center py-10"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#B80B38]"></div></div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {posts.slice(0,3).map((post: any, i) => (
                    <Reveal key={post._id} delay={200 + (i * 100)}>
                      <Link href={`/blog/${post.slug.current}`} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-[0_20px_40px_rgba(184,11,56,0.1)] transition-all duration-500 transform hover:-translate-y-3 flex flex-col justify-between h-full cursor-pointer group">
                        <div>
                          <div className="inline-block px-4 py-1.5 mb-5 rounded-full bg-amber-100 text-amber-700 font-bold text-[10px] uppercase tracking-widest">Artikel Terbaru</div>
                          <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 leading-tight group-hover:text-[#B80B38] transition-colors">{post.title}</h3>
                        </div>
                        <div className="mt-8 flex items-center gap-2 text-[#B80B38] font-bold text-sm">
                          Baca Selengkapnya
                          <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 7. DIRECT ACCESS CTA */}
          <section className="py-16 md:py-20 lg:py-28 bg-gradient-to-br from-[#B80B38] to-[#60061d] text-white relative overflow-hidden rounded-[2rem] md:rounded-[4rem] mx-4 md:mx-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-white/5 rounded-full blur-2xl md:blur-3xl -translate-y-1/2 translate-x-1/4" />
            
            <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-20 relative z-10">
              <Reveal delay={100} className="w-full md:w-2/5 flex justify-center md:justify-end order-2 md:order-1">
                <div className="aspect-square w-full max-w-[280px] sm:max-w-sm rounded-3xl overflow-hidden border-4 md:border-8 border-white/20 shadow-2xl relative group cursor-pointer">
                   <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" alt="Tim Toekang Digital" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                </div>
              </Reveal>
              
              <div className="w-full md:w-3/5 space-y-4 md:space-y-6 text-center md:text-left order-1 md:order-2">
                <Reveal delay={200}>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight">
                    Dapatkan Akses Langsung ke Tim Kami Sebagai Mitra
                  </h2>
                </Reveal>
                <Reveal delay={300}>
                  <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
                    Anda butuh website profesional sesuai kebutuhan bisnis Anda? Atau Butuh Pengelolaan Sosial Media, Kami siap membantu!
                  </p>
                </Reveal>
                <Reveal delay={400} className="pt-4">
                  <button className="bg-white text-[#B80B38] hover:bg-amber-400 hover:text-slate-900 font-bold px-6 py-3 md:px-8 md:py-4 rounded-full transition-all duration-300 shadow-xl hover:-translate-y-1 uppercase tracking-widest text-xs md:text-sm w-full sm:w-auto">
                    Hubungi Kami Sekarang
                  </button>
                </Reveal>
              </div>
            </div>
          </section>

          {/* 8. WORKSHOP SPEAKER SECTION */}
          <section className="py-16 md:py-20 lg:py-28 bg-transparent">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-12 lg:gap-20">
              <div className="w-full md:w-1/2 space-y-5 md:space-y-6 text-center md:text-left">
                <Reveal delay={0} className="inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] md:text-xs uppercase tracking-widest">
                  🌟 Event & Workshop
                </Reveal>
                <Reveal delay={150}>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                    Pembicara Workshop <br /><span className="text-[#B80B38]">Digital Marketing</span>
                  </h2>
                </Reveal>
                <Reveal delay={300} className="space-y-3 md:space-y-4 text-slate-600 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
                  <p>Semua bisnis harus hadir secara strategis di dunia online. Tantangannya? Tidak semua memahami cara efektif memanfaatkannya.</p>
                  <p>Inilah mengapa peran pembicara digital marketing sangat penting untuk memberikan wawasan terbaru tentang tren digital.</p>
                </Reveal>
                <Reveal delay={450} className="pt-4 flex justify-center md:justify-start">
                  <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-8 md:px-10 py-3 md:py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 uppercase tracking-widest text-xs md:text-sm w-full sm:w-auto">
                    Undang Sebagai Pembicara
                  </button>
                </Reveal>
              </div>
              
              <div className="w-full md:w-1/2 relative h-[300px] sm:h-[400px] lg:h-[500px] flex justify-center items-center mt-6 md:mt-0">
                <Reveal delay={200} className="absolute z-10 right-0 md:right-4 lg:right-10 top-0 md:top-6 lg:top-10 w-2/3 aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white hover:z-30 hover:scale-105 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop" alt="Workshop 1" className="w-full h-full object-cover" />
                </Reveal>
                <Reveal delay={400} className="absolute z-20 left-0 md:left-4 lg:left-10 bottom-0 md:bottom-6 lg:bottom-10 w-1/2 aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white hover:scale-105 transition-transform duration-500">
                  <img src="https://images.unsplash.com/photo-1558403194-611308249627?q=80&w=800&auto=format&fit=crop" alt="Workshop 2" className="w-full h-full object-cover" />
                </Reveal>
              </div>
            </div>
          </section>

          {/* 9. SERVICE DETAILS / CHECKLIST */}
          <section className="py-16 md:py-20 lg:py-28 bg-[#FEF5E4] border-t border-amber-900/5 mb-[-2rem]">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-12">
              <div className="space-y-4 max-w-4xl mx-auto">
                <Reveal delay={0}>
                  <p className="text-[#B80B38] font-bold text-sm md:text-base tracking-wide uppercase">
                    Website Development Service
                  </p>
                </Reveal>
                <Reveal delay={150}>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#B80B38] leading-tight">
                    Jasa Pembuatan & Maintenance Website <br className="hidden lg:block"/> Custom Sesuai Kebutuhan
                  </h2>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 md:gap-y-5 max-w-4xl mx-auto text-left px-2 sm:px-0">
                {[
                  "Pembuatan Website Penjualan Property", "Jasa Pembuatan Website Travel",
                  "Website Penjualan Perumahan", "Jasa Pembuatan Landing Page",
                  "Jasa Pembuatan Website Tour", "Jasa Pembuatan Personal Blog",
                  "Website Klinik / Rumah Sakit", "Jasa Website Katalog Produk",
                  "Pembuatan Website Tour Umroh", "Jasa Pembuatan Portal Berita",
                  "Jasa Pembuatan Sistem Aplikasi", "Jasa Pembuatan Website Sekolah",
                  "Website Custom Sesuai Kebutuhan", "Website Toko Online / Ecommerce",
                  "Jasa Pembuatan Website MLM", "Pembuatan Website Company Profile"
                ].map((feature, i) => (
                  <Reveal key={i} delay={200 + (i * 50)}>
                    <div className="flex items-start sm:items-center gap-3 group">
                      <svg className="w-5 h-5 text-[#B80B38] shrink-0 mt-0.5 sm:mt-0 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-slate-700 font-medium text-sm md:text-base">{feature}</span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={800} className="pt-6">
                <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-10 py-3.5 rounded-xl transition-all uppercase tracking-widest text-xs md:text-sm">
                  Selengkapnya
                </button>
              </Reveal>
            </div>
          </section>

        </div>
      </div>
      
    </div>
  );
}