"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Semua Artikel");
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // 🔥 STATE BARU: Membatasi tampilan awal 6 artikel
  const [visibleCount, setVisibleCount] = useState(6); 

// Fungsi memotong HTML dari React Quill menjadi ringkasan teks biasa
  const createExcerpt = (html: string) => {
    if (!html) return "Klik untuk membaca selengkapnya...";
    
    // 1. Hapus tag HTML (<p>, <strong>, dll)
    let plainText = html.replace(/<[^>]+>/g, ''); 
    
    // 2. Ubah kode &nbsp; menjadi spasi biasa
    plainText = plainText.replace(/&nbsp;/g, ' ');
    
    // 3. Potong jika kepanjangan
    return plainText.length > 120 ? plainText.substring(0, 120) + "..." : plainText;
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data, error } = await supabase
          .from("artikel")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setPosts(data || []);
      } catch (error) {
        console.error("Gagal menarik data blog:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const dynamicCategories = [
    "Semua Artikel",
    ...Array.from(new Set(posts.map((post) => post.kategori || "Update Terbaru").filter(Boolean)))
  ];

  const filteredPosts = activeCategory === "Semua Artikel" 
    ? posts 
    : posts.filter(post => (post.kategori || "Update Terbaru") === activeCategory);

  const featuredPost = filteredPosts[0]; 
  const gridPosts = filteredPosts.slice(1); 
  
  // 🔥 FILTER BARU: Memotong jumlah artikel sesuai angka visibleCount
  const displayedGridPosts = gridPosts.slice(0, visibleCount); 

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* HEADER SECTION */}
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <p className="text-[#B80B38] font-bold uppercase tracking-widest text-sm mb-4">Wawasan & Update Terkini</p>
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-tight">
          Pusat <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B80B38] to-[#800726]">Edukasi Digital.</span>
        </h1>
        <p className="mt-6 text-slate-600 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
          Temukan strategi, studi kasus, dan panduan teknis untuk mengakselerasi pertumbuhan bisnis digital Anda langsung dari praktisinya.
        </p>
      </section>

      {/* Tampilan Loading */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-[#B80B38]"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 text-slate-500 font-bold text-xl">Belum ada artikel yang diterbitkan.</div>
      ) : (
        <>
          {/* FEATURED POST */}
          {featuredPost && (
            <section className="pb-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
              <Link href={`/blog/${featuredPost.slug?.current || featuredPost.slug || "#"}`} className="block group cursor-pointer">
                <div className="relative bg-white rounded-[2.5rem] p-3 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col lg:flex-row items-stretch gap-6 hover:-translate-y-1">
                  
                  <div className="w-full lg:w-3/5 relative overflow-hidden rounded-[2rem] aspect-video lg:aspect-auto bg-slate-200">
                    <img 
                      src={featuredPost.image_url || "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?q=80&w=1200"} 
                      alt={featuredPost.judul}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="w-full lg:w-2/5 p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-6">
                      <span className="bg-[#FEF5E4] text-[#B80B38] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest">
                        {featuredPost.kategori || "Update Terbaru"}
                      </span>
                      <span className="text-slate-400 font-medium text-sm flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        {new Date(featuredPost.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-[1.2] mb-5 group-hover:text-[#B80B38] transition-colors">
                      {featuredPost.judul}
                    </h2>
                    <p className="text-slate-500 font-medium leading-relaxed text-base md:text-lg mb-8 line-clamp-3">
                      {createExcerpt(featuredPost.konten)}
                    </p>
                    
                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#B80B38] text-white flex items-center justify-center font-bold border-2 border-white shadow-sm">
                          {featuredPost.author ? featuredPost.author.charAt(0) : "T"}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{featuredPost.author || "Tim Toekang Digital"}</p>
                          <p className="text-xs font-medium text-slate-400">Terbaru</p>
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-[#B80B38] group-hover:bg-[#B80B38] group-hover:text-white transition-colors duration-300 shadow-sm">
                        <svg className="w-5 h-5 transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </section>
          )}

          {/* INTERACTIVE CATEGORY FILTER */}
          <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-12">
            <div className="flex flex-wrap items-center justify-center gap-3 pb-4">
              {dynamicCategories.map((category: any) => (
                <button
                  key={category}
                  onClick={() => { 
                    setActiveCategory(category); 
                    setVisibleCount(6); // 🔥 Mengulang limit ke 6 setiap pindah kategori
                  }}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                    activeCategory === category 
                    ? "bg-[#B80B38] text-white border-[#B80B38] shadow-md transform scale-105" 
                    : "bg-white text-slate-500 border-slate-200 hover:border-[#B80B38] hover:text-[#B80B38]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          {/* BLOG POSTS GRID */}
          <section className="pb-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
            {gridPosts.length === 0 && activeCategory !== "Semua Artikel" ? (
              <div className="text-center text-slate-500 py-10 font-medium">Belum ada artikel tambahan untuk kategori ini.</div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* 🔥 SEKARANG MELOOPING ARRAY YANG SUDAH DIPOTONG */}
                  {displayedGridPosts.map((post) => (
                    <Link href={`/blog/${post.slug?.current || post.slug || "#"}`} key={post.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(184,11,56,0.15)] border border-slate-100 hover:border-red-100 transition-all duration-500 hover:-translate-y-3 cursor-pointer">
                      
                      <div className="w-full aspect-[4/3] overflow-hidden relative bg-slate-200">
                        <img 
                          src={post.image_url || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800"} 
                          alt={post.judul}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-700 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                          Read
                        </div>
                      </div>

                      <div className="p-7 flex flex-col flex-grow">
                        <p className="text-[#B80B38] font-bold text-xs uppercase tracking-widest mb-3">
                          {post.kategori || "Update Terbaru"}
                        </p>
                        <h4 className="text-xl font-black text-slate-900 leading-snug mb-3 group-hover:text-[#B80B38] transition-colors line-clamp-2">
                          {post.judul}
                        </h4>
                        <p className="text-slate-500 font-medium leading-relaxed text-sm mb-6 line-clamp-3 flex-grow">
                          {createExcerpt(post.konten)}
                        </p>
                        
                        <div className="mt-auto border-t border-slate-100 pt-5 flex items-center justify-between">
                           <div className="flex items-center gap-2.5">
                             <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                               {post.author ? post.author.charAt(0) : "T"}
                             </div>
                             <span className="text-xs font-bold text-slate-700">{post.author || "Tim TDg"}</span>
                           </div>
                           <span className="text-xs font-medium text-slate-400">
                             {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                           </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* 🔥 TOMBOL SELENGKAPNYA / LOAD MORE */}
                {visibleCount < gridPosts.length && (
                  <div className="flex justify-center mt-16">
                    <button
                      onClick={() => setVisibleCount(prev => prev + 6)}
                      className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-10 py-3.5 rounded-xl transition-all shadow-md hover:shadow-xl hover:-translate-y-1 uppercase tracking-widest text-sm"
                    >
                      Muat Selengkapnya
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </>
      )}

      {/* NEWSLETTER */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto relative bg-[#0f172a] rounded-[3rem] p-12 md:p-20 text-center shadow-2xl overflow-hidden group">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#B80B38] rounded-full blur-[100px] opacity-40"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500 rounded-full blur-[100px] opacity-20"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
              Satu Email Seminggu. <br/>
              <span className="text-amber-400">Ratusan Insight Baru.</span>
            </h2>
            <p className="text-slate-300 font-medium text-base md:text-lg mb-10 max-w-xl mx-auto">
              Tinggalkan strategi lama. Bergabunglah dengan ribuan marketer lain yang mendapatkan trik eksklusif kami langsung di kotak masuk mereka.
            </p>
            
            <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-sm focus-within:border-amber-400/50 transition-colors">
              <input 
                type="email" 
                placeholder="Alamat email Anda..." 
                className="flex-grow bg-transparent text-white placeholder-slate-400 px-5 py-3 focus:outline-none font-medium text-sm"
                required
              />
              <button 
                type="submit"
                className="bg-[#B80B38] hover:bg-white hover:text-[#B80B38] text-white font-black px-8 py-3.5 rounded-xl transition-all duration-300 uppercase tracking-widest text-sm whitespace-nowrap shadow-md"
              >
                Langganan Gratis
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}