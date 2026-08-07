"use client";

import Link from "next/link";
import { useState } from "react";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Semua Artikel");
  const categories = ["Semua Artikel", "Digital Marketing", "Web Development", "SEO Optimization", "Social Media", "Branding"];

  // Data Artikel Utama
  const featuredPost = {
    title: "Strategi SEO 2026: Menguasai Halaman Pertama Google Tanpa Backlink Spam",
    excerpt: "Algoritma mesin pencari terus berevolusi. Pelajari bagaimana konten berkualitas dan struktur teknis website yang rapi bisa mengalahkan strategi SEO usang di tahun ini.",
    category: "SEO Optimization",
    date: "17 Juli 2026",
    readTime: "5 Min Read",
    author: "Tim Pro",
    authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150",
    image: "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?q=80&w=1200",
    slug: "#"
  };

  // Data List Artikel
  const blogPosts = [
    {
      id: 1,
      title: "5 Kesalahan Fatal Saat Membuat Landing Page yang Membunuh Konversi",
      excerpt: "Traffic iklan Anda tinggi tapi tidak ada yang membeli? Mungkin Landing Page Anda melakukan salah satu dari 5 kesalahan fatal berikut ini.",
      category: "Digital Marketing",
      date: "12 Juli 2026",
      readTime: "4 Min Read",
      author: "Hammam D.",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
      slug: "#"
    },
    {
      id: 2,
      title: "Mengenal Framework Next.js: Rahasia Website Super Cepat",
      excerpt: "Mengapa banyak perusahaan besar mulai bermigrasi ke Next.js? Temukan keunggulan performa dan SEO yang ditawarkan oleh framework React ini.",
      category: "Web Development",
      date: "05 Juli 2026",
      readTime: "6 Min Read",
      author: "Bagus K.",
      authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800",
      slug: "#"
    },
    {
      id: 3,
      title: "Cara Menentukan Budget Iklan Facebook Ads untuk Pemula",
      excerpt: "Jangan sampai budget iklan boncos. Berikut adalah panduan langkah demi langkah mengatur anggaran kampanye Facebook Ads agar ROI tetap positif.",
      category: "Digital Marketing",
      date: "28 Juni 2026",
      readTime: "3 Min Read",
      author: "Felix",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800",
      slug: "#"
    },
    {
      id: 4,
      title: "Pentingnya Brand Identity: Lebih dari Sekadar Desain Logo",
      excerpt: "Logo yang bagus tidak menjamin penjualan. Anda perlu membangun identitas merek yang kuat agar terus diingat oleh konsumen Anda.",
      category: "Branding",
      date: "20 Juni 2026",
      readTime: "4 Min Read",
      author: "Tim Pro",
      authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800",
      slug: "#"
    },
    {
      id: 5,
      title: "Panduan Memilih Hosting yang Tepat untuk Toko Online",
      excerpt: "Toko online yang lambat akan ditinggalkan pelanggan. Pastikan Anda memilih server hosting yang tangguh untuk menangani lonjakan traffic.",
      category: "Web Development",
      date: "15 Juni 2026",
      readTime: "5 Min Read",
      author: "Bagus K.",
      authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800",
      slug: "#"
    },
    {
      id: 6,
      title: "Tren Social Media Management di Era Video Pendek",
      excerpt: "TikTok dan Reels merajai internet. Bagaimana bisnis Anda bisa beradaptasi dan membuat konten video pendek yang viral?",
      category: "Social Media",
      date: "10 Juni 2026",
      readTime: "3 Min Read",
      author: "Hammam D.",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800",
      slug: "#"
    }
  ];

  return (
    <div className="bg-[#FEF5E4] text-slate-900 min-h-screen overflow-x-hidden selection:bg-[#B80B38]/20 selection:text-[#B80B38]">
      
      {/* 1. HEADER SECTION (Clean Editorial Vibe) */}
      <section className="pt-28 pb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <p className="text-[#B80B38] font-bold uppercase tracking-widest text-sm mb-4">Wawasan & Update Terkini</p>
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-tight">
          Pusat <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B80B38] to-[#800726]">Edukasi Digital.</span>
        </h1>
        <p className="mt-6 text-slate-600 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
          Temukan strategi, studi kasus, dan panduan teknis untuk mengakselerasi pertumbuhan bisnis digital Anda langsung dari praktisinya.
        </p>
      </section>

      {/* 2. FEATURED POST (Magazine Layout) */}
      <section className="pb-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <Link href={featuredPost.slug} className="block group cursor-pointer">
          <div className="relative bg-white rounded-[2.5rem] p-3 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col lg:flex-row items-stretch gap-6 hover:-translate-y-1">
            {/* Image Box */}
            <div className="w-full lg:w-3/5 relative overflow-hidden rounded-[2rem] aspect-video lg:aspect-auto">
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Content Box */}
            <div className="w-full lg:w-2/5 p-6 md:p-8 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-6">
                <span className="bg-[#FEF5E4] text-[#B80B38] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest">
                  {featuredPost.category}
                </span>
                <span className="text-slate-400 font-medium text-sm flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  {featuredPost.readTime}
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-[1.2] mb-5 group-hover:text-[#B80B38] transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed text-base md:text-lg mb-8 line-clamp-3">
                {featuredPost.excerpt}
              </p>
              
              {/* Author & Read CTA */}
              <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <img src={featuredPost.authorAvatar} alt="Author" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{featuredPost.author}</p>
                    <p className="text-xs font-medium text-slate-400">{featuredPost.date}</p>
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

      {/* 3. INTERACTIVE CATEGORY FILTER */}
      <section className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto mb-12">
        <div className="flex flex-wrap items-center justify-center gap-3 pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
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

      {/* 4. BLOG POSTS GRID */}
      <section className="pb-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link href={post.slug} key={post.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(184,11,56,0.15)] border border-slate-100 hover:border-red-100 transition-all duration-500 hover:-translate-y-3 cursor-pointer">
              {/* Image */}
              <div className="w-full aspect-[4/3] overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-700 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  {post.readTime}
                </div>
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col flex-grow">
                <p className="text-[#B80B38] font-bold text-xs uppercase tracking-widest mb-3">{post.category}</p>
                <h4 className="text-xl font-black text-slate-900 leading-snug mb-3 group-hover:text-[#B80B38] transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-slate-500 font-medium leading-relaxed text-sm mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                {/* Minimalist Author Footer */}
                <div className="mt-auto border-t border-slate-100 pt-5 flex items-center justify-between">
                   <div className="flex items-center gap-2.5">
                     <img src={post.authorAvatar} alt="Author" className="w-8 h-8 rounded-full object-cover" />
                     <span className="text-xs font-bold text-slate-700">{post.author}</span>
                   </div>
                   <span className="text-xs font-medium text-slate-400">{post.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-16">
          <button className="bg-transparent border-2 border-[#B80B38] text-[#B80B38] hover:bg-[#B80B38] hover:text-white font-bold px-10 py-3.5 rounded-xl transition-all duration-300 uppercase tracking-widest text-sm hover:shadow-[0_10px_20px_-10px_rgba(184,11,56,0.5)]">
            Tampilkan Lebih Banyak
          </button>
        </div>
      </section>

      {/* 5. PREMIUM NEWSLETTER */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto relative bg-[#0f172a] rounded-[3rem] p-12 md:p-20 text-center shadow-2xl overflow-hidden group">
          {/* Aksen Abstrak di Belakang */}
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