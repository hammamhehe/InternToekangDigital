"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const [adminEmail, setAdminEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // 🔥 STATE BARU UNTUK MODAL KONFIRMASI LOGOUT 🔥
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Menarik data tiket login (session) untuk menampilkan email admin
  useEffect(() => {
    const getAdminData = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setAdminEmail(data.session.user.email || "Admin");
      }
      setLoading(false);
    };
    getAdminData();
  }, []);

  // Eksekusi Logout setelah diklik "Ya, Keluar"
  const handleExecuteLogout = async () => {
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
      router.push("/login");
    } catch (error) {
      console.error("Gagal logout:", error);
      setIsLoggingOut(false);
      setShowLogoutModal(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-[#B80B38]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto relative">
      {/* HEADER DASHBOARD */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-800">Pusat Kendali Admin</h1>
          <p className="text-slate-500 mt-1">Selamat datang kembali, <span className="font-bold text-[#B80B38]">{adminEmail}</span></p>
        </div>
        
        {/* Tombol Logout & Ke Beranda */}
        <div className="flex gap-3 w-full md:w-auto">
          <Link 
            href="/" 
            target="_blank"
            className="flex-1 md:flex-none px-4 py-2 border border-slate-300 rounded-xl text-slate-600 font-bold hover:bg-slate-100 transition-all text-center text-sm"
          >
            Lihat Website 🌐
          </Link>
          <button 
            onClick={() => setShowLogoutModal(true)}
            className="flex-1 md:flex-none px-4 py-2 bg-red-100 text-red-600 font-bold rounded-xl hover:bg-red-200 transition-all text-sm cursor-pointer"
          >
            Keluar (Logout) 🚪
          </button>
        </div>
      </div>

      {/* HUB UTAMA (Navigasi Besar) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        
        {/* Card 1: Manajemen Logo Klien */}
        <Link href="/dashboard/logo-client" className="group">
          <div className="h-full bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#B80B38] transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 bg-[#FEF5E4] text-[#B80B38] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#B80B38] group-hover:text-white transition-all duration-300 shadow-md">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-slate-800 group-hover:text-[#B80B38] transition-colors">
                Manajemen Logo Klien
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Tambah, lihat, dan hapus logo mitra atau klien yang bekerja sama dengan Toekang Digital untuk ditampilkan di halaman depan.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-[#B80B38]">
              Kelola Sekarang 
              <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
            </div>
          </div>
        </Link>

        {/* Card 2: Manajemen Artikel Blog */}
        <Link href="/dashboard/artikel" className="group">
          <div className="h-full bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#B80B38] transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 shadow-md">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6m-6 4h3" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-slate-800 group-hover:text-red-600 transition-colors">
                Manajemen Artikel Blog
              </h2>
              <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                Tulis artikel baru, kelola artikel yang sudah terbit, atau edit konten edukasi di blog resmi Toekang Digital.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-[#B80B38]">
              Kelola Sekarang 
              <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
            </div>
          </div>
        </Link>

      </div>

      {/* ============================================================== */}
      {/* 🔥 MODAL KONFIRMASI LOGOUT (CUSTOM MODERN UI) 🔥 */}
      {/* ============================================================== */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center transform transition-transform scale-100 animate-in zoom-in-95 duration-200">
            
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-5">
               <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
               </svg>
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-2">Keluar Sesi?</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Kamu akan keluar dari Pusat Kendali Admin. Untuk masuk kembali, kamu harus memasukkan kredensial admin.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={handleExecuteLogout}
                disabled={isLoggingOut}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 transition-all flex justify-center items-center cursor-pointer"
              >
                {isLoggingOut ? (
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div>
                ) : (
                  "Ya, Keluar"
                )}
              </button>

              <button
                onClick={() => setShowLogoutModal(false)}
                disabled={isLoggingOut}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-[#B80B38] hover:bg-rose-800 shadow-md transition-all cursor-pointer"
              >
                Batal
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}