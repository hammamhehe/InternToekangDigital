"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ==========================================
// KOMPONEN ANIMASI REVEAL (STAGGERED & BLUR)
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
      className={`transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-[4px]'
      } ${className}`} 
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function EcommercePage() {
  // 1. Data Pain Points
  const painPoints = [
    "Nggak punya waktu untuk membuat website sendiri?",
    "Males harus buat website dari awal?",
    "Hmm...apa mungkin gaptek atau nggak ngerti sama sekali gimana cara buat website?",
    "Kesulitan dalam desain dan copywriting untuk websitemu?",
    "Nggak punya tim spesialis dalam hal pembuatan website?",
    "Pernah nyoba buat website sendiri tapi hasilnya berantakan?"
  ];

  // 2. Data Solusi
  const dreams = [
    "Ingin menjalankan strategi marketing dengan cara organik atau beriklan di sosial media?",
    "Ingin bisnis Anda lebih dikenal oleh pelanggan atau menjangkau pasar yang lebih luas?",
    "Ingin memiliki sales yang dapat berinteraksi dengan pelanggan Anda dimanapun dan kapanpun?",
    "Ingin membangun brand image atau engagement yang kuat dengan prospek Anda?",
    "Ingin bersaing dengan brand besar atau perusahaan ternama?"
  ];

  // 3. Data Fitur Eksklusif (Premium SVG Icons)
  const features = [
    { 
      title: "Domain .com / .net", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>, 
      desc: "Dapatkan domain gratis .com atau .net untuk 1 tahun kedepan." 
    },
    { 
      title: "Hosting 1GB", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/></svg>, 
      desc: "Gratis hosting 1GB untuk menyimpan aset-aset dalam website Anda." 
    },
    { 
      title: "Kecepatan Mumpuni", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>, 
      desc: "Speed website cepat dan kami pantau selama 1 tahun untuk tetap terjaga." 
    },
    { 
      title: "Website Siap Pakai", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>, 
      desc: "Anda akan mendapatkan website siap pakai untuk bisnis dan produk Anda." 
    },
    { 
      title: "Full Copywriting", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>, 
      desc: "Anda akan mendapatkan konsep full copywriting yang persuasif." 
    },
    { 
      title: "Desain Premium", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>, 
      desc: "Tampilan visual sangat elegan sesuai dengan identitas brand Anda." 
    },
    { 
      title: "Revisi Sepuasnya", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>, 
      desc: "Jangan khawatir, setiap pesanan dapat revisi 2x gratis demi hasil sempurna." 
    },
    { 
      title: "Akses Admin Penuh", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>, 
      desc: "Kendalikan website Anda secara mandiri dengan akses admin." 
    },
    { 
      title: "Premium Asset", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>, 
      desc: "Menggunakan aset berlisensi (Envato & Freepik) dan mobile friendly." 
    },
    { 
      title: "Integrasi Analytics", 
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>, 
      desc: "Bantu setup FB Pixel & Google Analytics untuk track iklan Anda." 
    },
  ];

  // 4. Data Portofolio
  const portofolio = [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800",
    "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=800",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=800",
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800",
    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800",
  ];

  // 5. Data FAQ
  const faqs = [
    { q: "Apa Itu Website?", a: "Website adalah kumpulan halaman digital yang dapat diakses melalui internet, berfungsi sebagai etalase atau kantor virtual bisnis Anda yang aktif 24 jam." },
    { q: "Mengapa Harus Memiliki Website?", a: "Untuk meningkatkan kredibilitas, memudahkan pelanggan menemukan bisnis Anda di Google, serta memiliki sistem penjualan yang berjalan otomatis." },
    { q: "Kapan Waktu Yang Tepat Untuk Memiliki Website?", a: "Sekarang adalah waktu yang paling tepat. Semakin cepat Anda memiliki website, semakin cepat Anda menyalip kompetitor yang belum go-digital." },
    { q: "Berapa lama proses pembuatan Website?", a: "Proses pembuatan bervariasi mulai dari 5 hingga 14 hari kerja, tergantung kompleksitas dan kelengkapan materi dari klien." },
    { q: "Apa saja yang harus Client Siapkan?", a: "Klien cukup menyiapkan profil singkat bisnis, logo (jika ada), foto produk/layanan, dan kontak bisnis. Sisanya (desain & copywriting) tim kami yang urus." },
    { q: "Apakah Bisa Direvisi?", a: "Tentu! Kami memberikan jaminan kepuasan dengan memberikan kesempatan revisi hingga 2x secara gratis." },
    { q: "Apa kami bisa mengelola websitenya?", a: "Sangat bisa. Kami akan memberikan akses Admin Login dan panduan singkat agar Anda bisa mengelola dan mengunggah produk secara mandiri." },
  ];

  return (
    <div className="bg-[#0B1120] text-slate-900 selection:bg-[#B80B38]/20 selection:text-white overflow-hidden">
      
      {/* =========================================================
          LAYER 1: HERO SECTION
          ========================================================= */}
      <section className="relative w-full bg-gradient-to-b from-[#B80B38] to-[#800726] pt-32 pb-40 px-4 sm:px-6 lg:px-12 z-0">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-bold text-xs uppercase tracking-widest shadow-md">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Jasa Website Toko Online
              </div>
            </Reveal>
            
            <Reveal delay={100}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Mau Punya Website <br/>
                <span className="text-amber-300">E-Commerce</span> <br/>
                Profesional yang <br/>
                Siap Jualan 24/7? 🚀
              </h1>
            </Reveal>
            
            <Reveal delay={200}>
              <div className="w-24 h-2 bg-amber-400 mx-auto lg:mx-0 rounded-full my-6"></div>
            </Reveal>

            <Reveal delay={300}>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Tingkatkan Penjualan & Branding Bisnis Anda!
              </h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Kami bantu Anda memiliki website e-commerce yang cepat, aman, dan mudah digunakan.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 relative flex justify-center mt-8 lg:mt-0">
            <Reveal delay={400}>
              <div className="w-full max-w-[320px] sm:max-w-[420px] relative z-10 transform hover:-translate-y-4 transition-transform duration-700">
                 <img 
                   src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800" 
                   alt="Ecommerce Box" 
                   className="w-full h-auto rounded-3xl border-[8px] border-slate-900 object-cover aspect-square drop-shadow-2xl"
                 />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          LAYER 2: MASALAH / PAIN POINTS
          ========================================================= */}
      <section className="relative z-10 bg-[#FEF5E4] rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(0,0,0,0.15)] -mt-16 py-20 md:py-28 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal delay={0}>
            <p className="text-slate-600 font-medium leading-relaxed mb-12 text-sm sm:text-base md:text-lg">
              Kami memiliki tim lengkap yang sudah berpengalaman dalam <strong className="text-slate-900">Jasa Pembuatan Website</strong> di daerah <strong className="text-slate-900">Solo Surakarta</strong>. 
              Kami membuat website company profile, landing page dengan tinggi konversi, website e-commerce, website LMS, website toko online, dll.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <h2 className="text-3xl md:text-5xl font-black text-[#B80B38] mb-6 leading-tight">
              Bisnis Tapi Gak Punya Website?<br/>
              Awas Disalip Kompetitor!
            </h2>
          </Reveal>
          
          <Reveal delay={300}>
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-10">Mungkinkah Anda Ingin Membuat Website, Tapi...</h3>
          </Reveal>

          <Reveal delay={450}>
            <div className="w-40 h-40 md:w-48 md:h-48 mx-auto bg-slate-200 rounded-full overflow-hidden border-4 border-white shadow-lg mb-12">
               <img src="https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=400" alt="Bingung" className="w-full h-full object-cover"/>
            </div>
          </Reveal>

          <div className="space-y-4 max-w-2xl mx-auto text-left mb-12">
            {painPoints.map((point, i) => (
              <Reveal key={i} delay={200 + (i * 100)}>
                <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm">✕</span>
                  <p className="font-bold text-slate-700 md:text-lg">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={500}>
            <p className="mt-8 italic text-slate-600 font-bold bg-amber-100/50 p-6 rounded-2xl border border-amber-200">
              Jika salah satu atau beberapa dari hal di atas "Anda rasakan", maka Anda perlu membaca halaman ini <span className="text-[#B80B38]">SAMPAI SELESAI...</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          LAYER 3: IMPIAN / SOLUSI
          ========================================================= */}
      <section className="relative z-20 bg-[#0B1120] text-white rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(0,0,0,0.3)] -mt-16 py-20 md:py-28 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#B80B38]/20 blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <Reveal delay={0}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-center mb-12 leading-tight">
              Coba bayangkan, jika saat ini <br/> <span className="text-amber-400">Anda sedang....</span>
            </h2>
          </Reveal>

          <div className="space-y-4 mb-16">
            {dreams.map((dream, i) => (
              <Reveal key={i} delay={150 + (i * 100)}>
                <div className="flex items-start gap-4 p-6 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 hover:border-amber-400/50 transition-colors group">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">✓</span>
                  <p className="font-bold text-slate-300 md:text-lg group-hover:text-white transition-colors">{dream}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div className="bg-gradient-to-r from-[#B80B38]/20 to-transparent border-l-4 border-[#B80B38] p-6 md:p-8 rounded-r-2xl backdrop-blur-sm">
              <h3 className="text-xl md:text-2xl font-black text-white leading-relaxed italic">
                Maka <span className="text-amber-400">MEMILIKI WEBSITE</span> adalah hal yang <span className="text-amber-400">WAJIB</span> bagi perusahaan atau bisnis Anda!
              </h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          LAYER 4: FITUR & KEUNTUNGAN (RAPI SIMETRIS & SVG PREMIUM)
          ========================================================= */}
      <section className="relative z-30 bg-slate-50 rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(0,0,0,0.15)] -mt-16 py-20 md:py-28 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <Reveal delay={0}>
              <p className="text-[#B80B38] font-bold uppercase tracking-widest text-sm">Fasilitas Eksklusif</p>
            </Reveal>
            <Reveal delay={150}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
                Semua yang Anda Butuhkan <br className="hidden md:block"/> Ada di Sini
              </h2>
            </Reveal>
          </div>

          {/* Grid simetris sempurna tanpa ruang bolong */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 items-stretch">
            {features.map((fitur, i) => (
              <Reveal key={i} delay={(i % 4) * 100} className="h-full">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-[#B80B38]/30 hover:shadow-[0_20px_40px_-15px_rgba(184,11,56,0.15)] hover:-translate-y-2 transition-all duration-500 h-full flex flex-col group cursor-default">
                  
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-200/60 group-hover:border-[#B80B38]/20 transition-colors">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#B80B38] shadow-sm border border-slate-100 group-hover:bg-[#B80B38] group-hover:text-white group-hover:scale-110 transition-all duration-500 shrink-0">
                      {fitur.icon}
                    </div>
                    <h4 className="font-black text-lg text-slate-900 group-hover:text-[#B80B38] transition-colors duration-300 leading-snug">
                      {fitur.title}
                    </h4>
                  </div>
                  
                  <p className="text-sm font-medium text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                    {fitur.desc}
                  </p>
                  
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================
          LAYER 5: PORTOFOLIO
          ========================================================= */}
      <section className="relative z-40 bg-slate-900 text-white rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(0,0,0,0.3)] -mt-16 py-20 md:py-28 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Reveal delay={0}>
              <h2 className="text-3xl lg:text-5xl font-black mb-6">Portofolio <span className="text-[#B80B38]">Pilihan</span></h2>
            </Reveal>
            <Reveal delay={150}>
              <div className="w-16 h-1.5 bg-[#B80B38] mx-auto rounded-full shadow-[0_0_15px_rgba(184,11,56,0.5)]" />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {portofolio.map((img, i) => (
              <Reveal key={i} delay={200 + (i * 100)}>
                <div className="group relative rounded-[2rem] overflow-hidden shadow-lg border border-slate-800 cursor-pointer bg-slate-800">
                  <div className="aspect-[4/3] overflow-hidden p-2">
                    <img src={img} alt={`Portofolio ${i}`} className="w-full h-full object-cover rounded-3xl group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                     <h3 className="text-white font-black text-xl tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">LIHAT KARYA</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={500} className="text-center">
            <Link href="/portofolio" className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-900 font-black px-10 py-4.5 rounded-2xl shadow-lg transition-all hover:-translate-y-1 uppercase tracking-wider text-sm">
              Masih Banyak Lainnya
            </Link>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          LAYER 6: PRICING CARDS (SEJAJAR & SIMETRIS)
          ========================================================= */}
      <section className="relative z-50 bg-[#B80B38] text-white rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(0,0,0,0.3)] -mt-16 pt-20 pb-32 md:pt-28 md:pb-40 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <Reveal delay={0}>
              <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tight leading-tight">
                Harga Jasa Pembuatan <br/> Website Solo Surakarta
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-lg md:text-xl text-white/80 font-medium italic max-w-2xl mx-auto">
                Berikut paket pelayanan pembuatan website E-commerce ToekangDigital.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch max-w-5xl mx-auto">
            {/* Paket Basic */}
            <Reveal delay={300} className="h-full">
              <div className="bg-[#cc1645] border border-white/20 p-8 lg:p-10 rounded-[2.5rem] flex flex-col hover:bg-[#d61b4c] transition-colors h-full">
                <div className="flex-grow">
                  <h3 className="text-2xl font-black text-center mb-8 pb-6 border-b border-white/20">Jasa Website Basic</h3>
                  <ul className="space-y-4 mb-10">
                    {["Free domain dot com tahun pertama", "Free Hosting tahun pertama", "Halaman Tentang Kami", "Halaman Hubungi Kami dengan Map & Form", "Halaman Blog / News", "Social Media Friendly", "Web mobile responsive", "Menu produk", "Menu keranjang belanja", "Menu check out", "Menu Member"].map((fitur, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm md:text-base font-medium">
                        <span className="text-white mt-1">•</span> {fitur}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-slate-800 mt-auto">
                  <button className="w-full py-4.5 rounded-xl font-bold transition-colors bg-white/10 text-white hover:bg-white/20 border border-white/30 uppercase tracking-wider text-sm">
                    Konsultasi Harga
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Paket Lengkap */}
            <Reveal delay={500} className="h-full">
              <div className="bg-[#111] p-8 lg:p-12 rounded-[2.5rem] shadow-2xl relative border border-slate-700 flex flex-col h-full group">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-xs font-black px-8 py-2.5 rounded-full uppercase tracking-widest shadow-lg">
                  Terpopuler
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-black text-center mb-8 pb-6 border-b border-slate-700">Website Paket Lengkap</h3>
                  <ul className="space-y-4 mb-10">
                    {["Free domain dan hosting dot com tahun pertama", "Landing page super cepat", "Whatsapp integration", "Halaman Tentang Kami", "Halaman Hubungi Kami (Map & Form)", "Halaman Blog", "Menu produk, keranjang belanja, check out, member", "SEO Setup", "Social Media Friendly", "Free Integrasi PIXEL & Google Analytics", "Web mobile responsive", "FREE 5 Article SEO"].map((fitur, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm md:text-base font-medium text-slate-300">
                        <span className="text-amber-400 mt-1">•</span> {fitur}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-slate-800 mt-auto">
                  <button className="w-full py-4.5 rounded-xl font-black uppercase tracking-wider text-sm transition-all group-hover:-translate-y-1 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-900 shadow-[0_10px_20px_-5px_rgba(251,191,36,0.4)]">
                    Minta Penawaran Terbaik
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={700}>
            <div className="mt-20 text-center space-y-6 bg-black/10 p-8 md:p-10 rounded-[2rem] border border-white/10 max-w-4xl mx-auto backdrop-blur-sm shadow-inner">
              <p className="text-lg md:text-xl font-medium italic text-white/90">
                Dapatkan <strong className="font-black text-amber-300">potongan harga khusus</strong> jika Anda sudah memiliki domain dan/atau hosting sendiri.
              </p>
              <p className="text-lg md:text-xl font-medium italic text-white/90">
                Biaya perpanjangan tahun ke-2 (domain + hosting) <strong className="font-black text-amber-300">sangat terjangkau dan transparan</strong>.
              </p>
              <div className="pt-6">
                <button className="bg-white hover:bg-slate-100 text-[#B80B38] font-black px-10 py-4.5 rounded-xl shadow-lg transition-all hover:-translate-y-1 uppercase tracking-wider text-sm flex items-center justify-center gap-3 mx-auto">
                  Konsultasi Lebih Lanjut <span className="text-lg">💬</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          LAYER 7: FAQ
          ========================================================= */}
      <section className="relative z-[60] bg-[#FEF5E4] rounded-t-[3rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(0,0,0,0.15)] -mt-16 py-20 md:py-28 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <Reveal delay={0}>
            <div className="text-center mb-16">
              <p className="text-[#B80B38] font-bold uppercase tracking-widest text-sm mb-3">Punya Pertanyaan?</p>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Frequently Asked Question</h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={150 + (i * 100)}>
                <details className="group border-b-2 border-amber-200/50 [&_summary::-webkit-details-marker]:hidden cursor-pointer pb-5 bg-white/50 p-4 rounded-2xl hover:bg-white transition-colors">
                  <summary className="flex items-start md:items-center gap-3 font-bold text-slate-800 hover:text-[#B80B38] transition-colors text-base md:text-lg">
                    <span className="text-[#B80B38] transition-transform group-open:rotate-90 mt-1 md:mt-0 shrink-0">▶</span> 
                    {faq.q}
                  </summary>
                  <div className="pl-8 pt-4 pb-2 text-slate-600 font-medium text-sm md:text-base leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}