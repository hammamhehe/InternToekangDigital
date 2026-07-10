"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const menuAktif = "Beranda";

  // Efek untuk mendeteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      // Jika di-scroll lebih dari 20px ke bawah, ubah state jadi true
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-500 text-white border-b ${
        isScrolled 
          ? "bg-[#B80B38]/85 backdrop-blur-lg border-white/10 shadow-xl py-4" // Efek Glass saat di-scroll
          : "bg-[#B80B38] border-transparent py-6" // Efek Solid tebal saat di paling atas
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-black tracking-tight flex items-center gap-1.5 cursor-pointer">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
          <span>toekang</span>
          <span className="font-light opacity-90">digital</span>
        </div>

        {/* Menu Navigasi */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-10 text-xs font-bold uppercase tracking-widest">
          {["Beranda", "Tentang Kami", "Service", "Portofolio", "Mitra", "Blog"].map((menu) => {
            const isAktif = menu === menuAktif;
            return (
              <span key={menu} className={`relative cursor-pointer transition-all duration-300 group flex flex-col items-center ${isAktif ? "text-amber-300 font-black" : "hover:text-amber-300 opacity-80"}`}>
                {menu}
                <span className={`absolute -bottom-2 h-[2px] bg-amber-300 transition-transform duration-300 ${isAktif ? "w-full scale-x-100" : "w-full scale-x-0 group-hover:scale-x-100"}`} />
              </span>
            );
          })}
        </div>
      </div>
    </nav>
  );
}