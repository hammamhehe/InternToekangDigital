"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function MitraSection() {
  const [mitraList, setMitraList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMitra = async () => {
      try {
        const { data, error } = await supabase
          .from("mitra")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setMitraList(data || []);
      } catch (error) {
        console.error("Gagal menarik data mitra:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMitra();
  }, []);

  // Kalau masih loading atau datanya kosong, sembunyikan section ini
  if (isLoading || mitraList.length === 0) {
    return null; 
  }

  // Gandakan array logonya agar animasi berjalan mulus tanpa putus
  const duplicatedMitra = [...mitraList, ...mitraList, ...mitraList, ...mitraList];

  return (
    <section className="py-20 md:py-24 bg-white overflow-hidden border-y border-slate-100">
      
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <p className="text-[#B80B38] font-bold uppercase tracking-widest text-xs md:text-sm mb-3">
          Dipercaya Oleh
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          Mitra & Klien Kami
        </h2>
      </div>

      <div className="relative w-full flex overflow-x-hidden group">
        
        <style>{`
          @keyframes infinite-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-scroll {
            animation: infinite-scroll 35s linear infinite;
            width: max-content;
          }
          .group:hover .animate-infinite-scroll {
            animation-play-state: paused;
          }
        `}</style>
        
        <div className="animate-infinite-scroll flex items-center gap-16 md:gap-24 px-8">
          {duplicatedMitra.map((mitra, index) => (
            <div 
              key={`${mitra.id}-${index}`} 
              className="w-28 md:w-40 flex-shrink-0 flex items-center justify-center transition-all duration-500"
            >
              <img 
                src={mitra.image_url} 
                alt={mitra.nama} 
                title={mitra.nama}
                className="max-w-full max-h-12 md:max-h-20 object-contain filter grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer drop-shadow-sm" 
              />
            </div>
          ))}
        </div>
        
        {/* Gradient Blur di ujung kanan & kiri */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-40 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 md:w-40 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        
      </div>
    </section>
  );
}