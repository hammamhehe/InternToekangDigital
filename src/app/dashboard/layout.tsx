"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase"; 

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname(); // Untuk mendeteksi perpindahan halaman
  
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  // 🔥 STATE BARU: Mengontrol menu sidebar di tampilan HP
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Tutup menu otomatis setiap kali pindah halaman di HP
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      
      if (!data.session) {
        router.push("/login");
      } else {
        setIsAuthorized(true);
      }
    };
    
    checkUser();
  }, [router]);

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

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-[#B80B38]"></div>
          <p className="text-gray-500 font-medium">Memeriksa akses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden relative">
      
      {/* ============================================================== */}
      {/* 🔥 OVERLAY GELAP (Hanya Muncul di HP saat menu dibuka) */}
      {/* ============================================================== */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ============================================================== */}
      {/* 🔥 SIDEBAR (Nempel di Desktop, Melayang di HP) */}
      {/* ============================================================== */}
      <aside 
        className={`fixed md:relative z-50 w-72 md:w-64 bg-slate-900 text-white flex flex-col flex-shrink-0 h-full border-r border-slate-800 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">TDg Admin</h2>
            <p className="text-sm text-slate-400 mt-1">Content Management</p>
          </div>
          {/* Tombol Tutup Menu (Khusus HP) */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-slate-400 hover:text-white bg-slate-800 p-2 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
          <Link href="/dashboard" className={`block px-4 py-2.5 rounded-xl transition-colors font-medium ${pathname === '/dashboard' ? 'bg-[#B80B38] text-white shadow-md' : 'hover:bg-slate-800 text-slate-300 hover:text-white'}`}>
            🏠 Beranda
          </Link>
          <Link href="/dashboard/artikel" className={`block px-4 py-2.5 rounded-xl transition-colors font-medium ${pathname === '/dashboard/artikel' ? 'bg-[#B80B38] text-white shadow-md' : 'hover:bg-slate-800 text-slate-300 hover:text-white'}`}>
            📝 Kelola Artikel
          </Link>
          <Link href="/dashboard/logo-client" className={`block px-4 py-2.5 rounded-xl transition-colors font-medium ${pathname === '/dashboard/logo-client' ? 'bg-[#B80B38] text-white shadow-md' : 'hover:bg-slate-800 text-slate-300 hover:text-white'}`}>
            💼 Logo Client
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <button 
            onClick={() => setShowLogoutModal(true)}
            className="w-full text-center px-4 py-2.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-xl transition-colors font-medium cursor-pointer"
          >
            Logout 🚪
          </button>
          <Link href="/" target="_blank" className="block w-full text-center px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors font-medium">
            Lihat Website 🌐
          </Link>
        </div>
      </aside>

      {/* ============================================================== */}
      {/* 🔥 MAIN CONTENT AREA */}
      {/* ============================================================== */}
      <main className="flex-1 h-full overflow-y-auto flex flex-col w-full relative">
        
        {/* HEADER MENU HP (Hanya muncul di layar HP/Tablet kecil) */}
        <div className="md:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="font-black text-slate-800 text-lg flex items-center gap-2">
            <span className="w-8 h-8 bg-[#B80B38] text-white flex items-center justify-center rounded-lg text-sm">TD</span>
            Dashboard
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>

        {/* AREA INTI UNTUK HALAMAN */}
        <div className="p-4 md:p-8 lg:p-12 text-black flex-1 min-h-full">
          {children}
        </div>
      </main>

      {/* MODAL LOGOUT */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 max-w-sm w-full shadow-2xl text-center transform transition-transform scale-100 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-5">
               <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2">Keluar Sesi?</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Kamu akan keluar dari Pusat Kendali Admin. Untuk masuk kembali, kamu harus memasukkan kredensial admin.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleExecuteLogout}
                disabled={isLoggingOut}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 transition-all flex justify-center items-center cursor-pointer text-sm md:text-base"
              >
                {isLoggingOut ? <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div> : "Ya, Keluar"}
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                disabled={isLoggingOut}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-[#B80B38] hover:bg-rose-800 shadow-md transition-all cursor-pointer text-sm md:text-base"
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