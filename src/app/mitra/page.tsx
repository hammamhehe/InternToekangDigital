"use client";

export default function MitraPage() {
  // Placeholder data untuk logo klien. 
  // Nanti URL gambar (src) bisa diganti dengan path logo asli (misal: "/images/clients/pertamina.png")
  const clients = Array.from({ length: 24 }).map((_, i) => ({
    id: i + 1,
    name: `Client Mitra ${i + 1}`,
    // Menggunakan placeholder logo generic agar tidak kosong
    src: `https://ui-avatars.com/api/?name=C+${i + 1}&background=random&color=fff&size=128&font-size=0.4`,
  }));

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38] pt-24 pb-20">
      
      {/* 1. HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center pt-10 pb-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight mb-4">
          Client Yang <br className="block sm:hidden" />
          <span className="relative inline-block mx-2">
            {/* Background aksen kuning (Amber) di belakang kata "Disupport" */}
            <span className="absolute inset-0 bg-amber-400 transform -skew-x-12 rounded-sm shadow-sm"></span>
            <span className="relative text-slate-900 px-4 py-1 italic">Disupport</span>
          </span> 
          <br className="hidden sm:block" />
          Oleh Toekang Digital
        </h1>
        
        <p className="text-slate-500 font-medium text-lg md:text-xl italic mt-6">
          "We Are Your Partner Not Just Product Provider"
        </p>
        
        <div className="w-24 h-1.5 bg-[#B80B38] mx-auto rounded-full mt-8 opacity-80" />
      </section>

      {/* 2. CLIENT LOGO GRID SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-10 items-center justify-items-center">
          {clients.map((client) => (
            <div 
              key={client.id} 
              className="group relative w-full aspect-square md:aspect-video flex items-center justify-center p-4 bg-transparent hover:bg-white rounded-2xl transition-all duration-300 hover:shadow-lg border border-transparent hover:border-slate-100 cursor-pointer"
            >
              {/* 
                Efek Grayscale: Logo akan berwarna abu-abu secara default.
                Saat di-hover, efek grayscale hilang (berwarna) dan sedikit membesar.
              */}
              <img 
                src={client.src} 
                alt={client.name} 
                className="max-w-full max-h-full object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. CALL TO ACTION (CTA) PARTNERSHIP */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 pb-12">
        <div className="relative bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-[2.5rem] p-10 md:p-14 text-center shadow-2xl border border-slate-700 overflow-hidden group">
          {/* Efek pendaran cahaya (Glow) di belakang CTA */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#B80B38] to-amber-400 opacity-20 blur-[60px] group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Siap Menjadi Bagian Dari Kami?
            </h2>
            <p className="text-slate-300 font-medium text-lg mb-8 max-w-2xl mx-auto">
              Mari bertumbuh bersama dan jadikan bisnis Anda lebih dikenal di era digital. Tim kami siap memberikan solusi terbaik.
            </p>
            <button className="bg-gradient-to-r from-[#B80B38] to-[#800726] hover:from-[#96092e] hover:to-[#B80B38] text-white font-bold px-10 py-4 rounded-xl shadow-[0_10px_20px_-5px_rgba(184,11,56,0.5)] transition-all duration-300 hover:-translate-y-1 uppercase tracking-widest text-sm border border-[#ff1e56]/20">
              Mulai Konsultasi Sekarang
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}