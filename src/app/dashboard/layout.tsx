"use client"; // Tambahkan ini karena kita pakai fitur pengecekan di browser

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// Sesuaikan kembali path import supabase-nya (mundur 2 atau 3 langkah ke folder lib)
import { supabase } from "../../lib/supabase"; 

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  // Fungsi Satpam: Mengecek sesi login setiap kali halaman dibuka
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      
      if (!data.session) {
        // Kalau belum login, tendang ke halaman login
        router.push("/login");
      } else {
        // Kalau sudah login, silakan masuk
        setIsAuthorized(true);
      }
    };
    
    checkUser();
  }, [router]);

  // Layar loading sebentar saat Satpam sedang ngecek ID Card
  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-medium">Memeriksa akses...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar Menu */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white">TDg Admin</h2>
          <p className="text-sm text-slate-400 mt-1">Content Management</p>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link href="/dashboard" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
            🏠 Beranda
          </Link>
          <Link href="/dashboard/artikel" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
            📝 Kelola Artikel
          </Link>
          <Link href="/dashboard/logo-client" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
            💼 Logo Client
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button 
            onClick={async () => {
              await supabase.auth.signOut();
              router.push("/login");
            }}
            className="w-full text-center px-4 py-2 mb-2 bg-red-600 hover:bg-red-700 rounded-md transition-colors"
          >
            Logout
          </button>
          <Link href="/" className="block w-full text-center px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors">
            Lihat Website
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <div className="p-8 text-black">
          {children}
        </div>
      </main>
    </div>
  );
}