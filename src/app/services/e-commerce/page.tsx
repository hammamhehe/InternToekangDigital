"use client";

import Link from "next/link";

export default function EcommercePage() {
  // 1. Data Pain Points (Masalah Klien)
  const painPoints = [
    "Nggak punya waktu untuk membuat website sendiri?",
    "Males harus buat website dari awal?",
    "Hmm...apa mungkin gaptek atau nggak ngerti sama sekali gimana cara buat website?",
    "Kesulitan dalam desain dan copywriting untuk websitemu?",
    "Nggak punya tim spesialis dalam hal pembuatan website?",
    "Pernah nyoba buat website sendiri tapi hasilnya berantakan?"
  ];

  // 2. Data Impian (Solusi)
  const dreams = [
    "Ingin menjalankan strategi marketing dengan cara organik atau beriklan di sosial media?",
    "Ingin bisnis Anda lebih dikenal oleh pelanggan atau menjangkau pasar yang lebih luas?",
    "Ingin memiliki sales yang dapat berinteraksi dengan pelanggan Anda dimanapun dan kapanpun?",
    "Ingin membangun brand image atau engagement yang kuat dengan prospek Anda?",
    "Ingin bersaing dengan brand besar atau perusahaan ternama?"
  ];

  // 3. Data Keuntungan (Fitur)
  const features = [
    { title: "Domain .com / .net", icon: "🌐", desc: "Dapatkan domain gratis .com atau .net untuk 1 tahun kedepan." },
    { title: "Hosting", icon: "☁️", desc: "Gratis hosting 1GB untuk menyimpan aset-aset dalam website Anda." },
    { title: "Kecepatan Mumpuni", icon: "🚀", desc: "Speed website cepat dan kami pantau selama 1 tahun untuk tetap terjaga." },
    { title: "Website Siap Pakai", icon: "📦", desc: "Anda akan mendapatkan website siap pakai untuk bisnis dan produk Anda." },
    { title: "Copywriting", icon: "✍️", desc: "Anda akan mendapatkan konsep full copywriting untuk website anda." },
    { title: "Design Grafis Premium", icon: "🎨", desc: "Anda akan mendapatkan full desain grafis dari website yang kami buatkan." },
    { title: "Revisi Sepuasnya", icon: "🔄", desc: "Jangan khawatir, setiap website yang kami buatkan Anda dapat revisi 2x gratis!" },
    { title: "Admin Login", icon: "🔐", desc: "Anda mendapatkan akses admin akun untuk mengakses Website pesanan Anda." },
    { title: "Premium Asset", icon: "💎", desc: "Kami menggunakan premium assets (Envato & Freepik) dan mobile friendly." },
    { title: "Integrasi Analytics", icon: "📊", desc: "Bantu setup FB Pixel & Google Analytics untuk kebutuhan iklan Anda." },
  ];

  // 4. Data Portofolio Placeholder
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
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#B80B38] to-[#800726] py-16 lg:py-24 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-bold text-xs uppercase tracking-widest shadow-md">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Jasa Website Toko Online
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Mau Punya Website <br/>
              <span className="text-amber-300">E-Commerce</span> <br/>
              Profesional yang <br/>
              Siap Jualan 24/7? 🚀
            </h1>
            
            <div className="w-24 h-2 bg-amber-400 mx-auto lg:mx-0 rounded-full my-6"></div>

            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Tingkatkan Penjualan & Branding Bisnis Anda!
            </h2>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Kami bantu Anda memiliki website e-commerce yang cepat, aman, dan mudah digunakan.
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-center mt-8 lg:mt-0">
            <div className="w-full max-w-[320px] sm:max-w-[420px] relative z-10 transform hover:-translate-y-4 transition-transform duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800" 
                 alt="Ecommerce Box" 
                 className="w-full h-auto rounded-3xl border-[8px] border-slate-900 object-cover aspect-square drop-shadow-2xl"
               />
               <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-amber-400 rounded-2xl shadow-xl flex items-center justify-center text-3xl animate-bounce" style={{ animationDuration: '3s' }}>📦</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PENDAHULUAN & MASALAH (Pain Points) */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto text-center">
        <p className="text-slate-600 font-medium leading-relaxed mb-12 text-sm sm:text-base">
          Kami memiliki tim lengkap yang sudah berpengalaman dalam <strong className="text-slate-900">Jasa Pembuatan Website</strong> di daerah <strong className="text-slate-900">Solo Surakarta</strong>. 
          Kami membuat website company profile, landing page dengan tinggi konversi, website e-commerce, website LMS, website toko online, dll. 
          Kami juga mencakup jasa di daerah Sukoharjo, Boyolali, Kartasura, Klaten, Wonogiri, Sragen, dan sebagainya.
        </p>

        <h2 className="text-3xl md:text-4xl font-black text-[#B80B38] mb-8 leading-tight">
          Bisnis Tapi Gak Punya Website?<br/>
          Awas Disalip Kompetitor!
        </h2>
        
        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-10">Mungkinkah Anda Ingin Membuat Website, Tapi...</h3>

        <div className="w-48 h-48 mx-auto bg-slate-200 rounded-full overflow-hidden border-4 border-white shadow-lg mb-10">
           <img src="https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=400" alt="Bingung" className="w-full h-full object-cover"/>
        </div>

        <div className="space-y-4 max-w-2xl mx-auto text-left">
          {painPoints.map((point, i) => (
            <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <span className="shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm">✕</span>
              <p className="font-bold text-slate-700">{point}</p>
            </div>
          ))}
        </div>
        
        <p className="mt-8 italic text-slate-500 font-medium">
          Jika salah satu atau beberapa dari hal di atas "Anda rasakan", maka Anda perlu membaca halaman ini SAMPAI SELESAI...
        </p>
      </section>

      {/* 3. IMPIAN & SOLUSI (Dreams) */}
      <section className="py-20 bg-white border-y border-slate-100 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[#B80B38] text-center mb-12">
            Coba bayangkan, jika saat ini Anda sedang....
          </h2>

          <div className="space-y-4 mb-16">
            {dreams.map((dream, i) => (
              <div key={i} className="flex items-start gap-4 p-5 bg-[#FEF5E4]/50 rounded-2xl border border-amber-100 hover:border-amber-300 transition-colors">
                <span className="shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-sm">✓</span>
                <p className="font-bold text-slate-800">{dream}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#B80B38]/10 border-l-4 border-[#B80B38] p-6 md:p-8 rounded-r-2xl">
            <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-relaxed italic">
              Maka <span className="text-[#B80B38]">MEMILIKI WEBSITE</span> adalah hal yang <span className="text-[#B80B38]">WAJIB</span> bagi perusahaan atau bisnis Anda!
            </h3>
          </div>
        </div>
      </section>

      {/* 4. FITUR / KEUNTUNGAN (Apa yang didapatkan) */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-slate-600 font-bold uppercase tracking-widest text-sm mb-2">Apa yang Akan Anda Dapatkan?</p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">
            Inilah beberapa keuntungan yang telah kami siapkan <br className="hidden md:block"/> untuk Bisnis Anda
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((fitur, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 border-l-4 border-l-[#B80B38] hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="text-center mb-6">
                <h4 className="font-black text-lg text-slate-800 mb-4">{fitur.title}</h4>
                <div className="w-16 h-16 mx-auto bg-[#FEF5E4] rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                  {fitur.icon}
                </div>
              </div>
              <p className="text-sm font-medium text-slate-600 text-center leading-relaxed">{fitur.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PORTOFOLIO */}
      <section className="py-20 bg-white border-t border-slate-100 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4">Portofolio</h2>
            <div className="w-16 h-1.5 bg-[#B80B38] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {portofolio.map((img, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-4 border-slate-50 cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={img} alt={`Portofolio ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                   <h3 className="text-white font-black text-xl tracking-widest">PORTOFOLIO</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/portofolio" className="inline-block bg-amber-400 hover:bg-amber-300 text-slate-900 font-black px-10 py-4 rounded-xl shadow-lg transition-all uppercase tracking-wider text-sm">
              Masih Banyak Lainnya
            </Link>
          </div>
        </div>
      </section>

      {/* 6. PRICING TABLE (Tanpa Nominal Harga) */}
      <section className="py-24 bg-[#B80B38] text-white relative overflow-hidden">
        {/* Dekorasi Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[0] h-[0] border-l-[40px] border-r-[40px] border-t-[40px] border-l-transparent border-r-transparent border-t-[#FEF5E4]" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight">Harga Jasa Pembuatan Website <br/> Solo Surakarta</h2>
            <p className="text-lg md:text-xl text-white/80 font-medium italic max-w-2xl mx-auto">
              Berikut paket pelayanan pembuatan website Landingpage, Website & E-commerce ToekangDigital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch max-w-5xl mx-auto">
            
            {/* Paket Basic */}
            <div className="bg-[#cc1645] border border-white/20 p-8 lg:p-10 rounded-[2.5rem] flex flex-col hover:bg-[#d61b4c] transition-colors">
              <div className="flex-grow">
                <h3 className="text-2xl font-black text-center mb-8 pb-4 border-b border-white/20">Jasa Pembuatan Web E-commerce Basic</h3>
                <ul className="space-y-3 mb-10">
                  {["Free domain dot com tahun pertama", "Free Hosting tahun pertama", "Halaman Tentang Kami", "Halaman Hubungi Kami dengan Map & Form", "Halaman Blog / News", "Social Media Friendly", "Web mobile responsive", "Menu produk", "Menu keranjang belanja", "Menu check out", "Menu Member"].map((fitur, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium">
                      <span className="text-white mt-0.5">•</span> {fitur}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <button className="w-full py-4 rounded-xl font-bold transition-colors bg-white/10 text-white hover:bg-white/20 border border-white/30 uppercase tracking-wider text-sm">
                  Konsultasi Harga
                </button>
              </div>
            </div>

            {/* Paket Lengkap (Highlight) */}
            <div className="bg-[#111] p-8 lg:p-12 rounded-[2.5rem] shadow-2xl relative md:scale-105 border border-slate-700 flex flex-col">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-xs font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-lg">
                Rekomendasi
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-black text-center mb-8 pb-4 border-b border-slate-700">Jasa Pembuatan Website E-commerce Paket Lengkap</h3>
                <ul className="space-y-3 mb-10">
                  {["Free domain dan hosting dot com tahun pertama", "Landing page super cepat", "Whatsapp integration", "Halaman Tentang Kami", "Halaman Hubungi Kami (Map & Form)", "Halaman Blog", "Menu produk, keranjang belanja, check out, member", "SEO Setup", "Social Media Friendly", "Free Integrasi PIXEL & Google Search Console", "Free Integrasi Google Analytics", "Web mobile responsive", "FREE 5 Article SEO"].map((fitur, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium text-slate-300">
                      <span className="text-amber-400 mt-0.5">•</span> {fitur}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <button className="w-full py-4 rounded-xl font-black uppercase tracking-wider text-sm transition-all hover:-translate-y-1 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-900 shadow-[0_10px_20px_-5px_rgba(251,191,36,0.4)]">
                  Minta Penawaran Terbaik
                </button>
              </div>
            </div>

          </div>

          {/* Keterangan Tambahan Tanpa Nominal Harga */}
          <div className="mt-16 text-center space-y-6 bg-black/10 p-8 rounded-3xl border border-white/10 max-w-4xl mx-auto backdrop-blur-sm">
            <p className="text-lg md:text-xl font-medium italic text-white/90">
              Dapatkan <strong className="font-black text-amber-300">potongan harga khusus</strong> jika Anda sudah memiliki domain dan/atau hosting sendiri.
            </p>
            <p className="text-lg md:text-xl font-medium italic text-white/90">
              Biaya perpanjangan tahun ke-2 (domain + hosting) <strong className="font-black text-amber-300">sangat terjangkau dan transparan</strong>.
            </p>
            <div className="pt-6">
              <button className="bg-white hover:bg-slate-100 text-[#B80B38] font-black px-10 py-4 rounded-xl shadow-lg transition-all uppercase tracking-wider text-sm flex items-center gap-2 mx-auto">
                Konsultasi Lebih Lanjut <span>💬</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ (Accordion Native) */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Frequently Asked Question</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group border-b border-slate-200 [&_summary::-webkit-details-marker]:hidden cursor-pointer pb-4">
              <summary className="flex items-center gap-2 font-bold text-slate-800 hover:text-[#B80B38] transition-colors py-2">
                <span className="text-[#B80B38] transition-transform group-open:rotate-90">▶</span> 
                {faq.q}
              </summary>
              <div className="pl-6 pt-2 pb-4 text-slate-600 font-medium text-sm leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

    </div>
  );
}