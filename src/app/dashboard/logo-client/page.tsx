"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function LogoClientPage() {
  const [mitraList, setMitraList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  
  // State untuk form
  const [namaMitra, setNamaMitra] = useState("");
  const [fileLogo, setFileLogo] = useState<File | null>(null);

  // 🔥 STATE BARU UNTUK MODAL HAPUS 🔥
  const [showModal, setShowModal] = useState(false);
  const [targetDelete, setTargetDelete] = useState<{ id: number; filePath: string } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedLogoId, setSelectedLogoId] = useState<number | null>(null);

  // 1. Tarik Data Logo
  const fetchMitra = async () => {
    try {
      const { data, error } = await supabase
        .from("mitra")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMitraList(data || []);
    } catch (error) {
      console.error("Gagal menarik data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMitra();
  }, []);

  // 2. Fungsi Upload Logo
  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileLogo || !namaMitra) {
      alert("Mohon isi nama mitra dan pilih logonya!");
      return;
    }

    setIsUploading(true);

    try {
      const fileExt = fileLogo.name.split('.').pop();
      const fileName = `${Date.now()}_${namaMitra.replace(/\s+/g, '-').toLowerCase()}.${fileExt}`;
      const filePath = `public/${fileName}`; 

      const { error: uploadError } = await supabase.storage
        .from("logos")
        .upload(filePath, fileLogo);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from("logos")
        .getPublicUrl(filePath);

      const imageUrl = publicUrlData.publicUrl;

      const { error: dbError } = await supabase
        .from("mitra")
        .insert([
          { nama: namaMitra, image_url: imageUrl, file_path: filePath }
        ]);

      if (dbError) throw dbError;
      
      setNamaMitra("");
      setFileLogo(null);
      (document.getElementById("fileInput") as HTMLInputElement).value = "";
      fetchMitra();

    } catch (error: any) {
      alert("Gagal upload: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  // 3. Fungsi Pemicu Pop-up Modal Hapus
  const confirmDelete = (id: number, filePath: string) => {
    setTargetDelete({ id, filePath }); // Simpan data logo yang mau dihapus sementara
    setShowModal(true); // Munculkan pop-up modal
  };

  // 4. Fungsi Eksekusi Hapus (Setelah tombol "Ya" diklik)
  const executeDelete = async () => {
    if (!targetDelete) return;
    setIsDeleting(true); // Putar loading spinner

    try {
      // Hapus dari Storage
      await supabase.storage.from("logos").remove([targetDelete.filePath]);

      // Hapus dari Database
      const { error } = await supabase.from("mitra").delete().eq("id", targetDelete.id);
      if (error) throw error;

      fetchMitra(); // Refresh layar otomatis tanpa alert jelek
    } catch (error: any) {
      alert("Gagal menghapus: " + error.message);
    } finally {
      setIsDeleting(false); // Matikan spinner
      setShowModal(false); // Tutup pop-up
      setTargetDelete(null); // Bersihkan memori target
    }
  };

  return (
    <div className="max-w-6xl mx-auto relative">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800">Manajemen Logo Klien</h1>
        <p className="text-slate-500 mt-2">Upload logo mitra/klien untuk ditampilkan di halaman depan website.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* KOLOM KIRI: Form Upload */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Upload Logo Baru</h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nama Klien/Mitra</label>
                <input
                  type="text"
                  value={namaMitra}
                  onChange={(e) => setNamaMitra(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#B80B38] focus:border-[#B80B38] outline-none transition-all"
                  placeholder="Contoh: PT. Maju Mundur"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">File Logo (Image)</label>
                <input
                  id="fileInput"
                  type="file"
                  accept="image/png, image/jpeg, image/jpg, image/svg+xml, image/webp"
                  onChange={(e) => setFileLogo(e.target.files ? e.target.files[0] : null)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#B80B38]/10 file:text-[#B80B38] hover:file:bg-[#B80B38]/20 transition-all cursor-pointer"
                  required
                />
                <p className="text-xs text-slate-500 mt-2">*Gunakan format PNG transparan agar hasil lebih rapi.</p>
              </div>

              <button
                type="submit"
                disabled={isUploading}
                className={`w-full py-3 rounded-xl font-bold text-white transition-all flex justify-center ${
                  isUploading ? "bg-slate-400 cursor-not-allowed" : "bg-[#B80B38] hover:bg-rose-800 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                }`}
              >
                {isUploading ? (
                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : "Upload Logo"}
              </button>
            </form>
          </div>
        </div>

        {/* KOLOM KANAN: Daftar Logo */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Daftar Logo Tersimpan</h2>
            
            {isLoading ? (
              <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#B80B38]"></div>
              </div>
            ) : mitraList.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                <svg className="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <p>Belum ada logo yang diupload.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {mitraList.map((mitra) => {
                  // Cek apakah logo ini sedang di-klik/dipilih
                  const isSelected = selectedLogoId === mitra.id;

                  return (
                    <div 
                      key={mitra.id} 
                      onClick={() => setSelectedLogoId(isSelected ? null : mitra.id)}
                      className={`relative bg-slate-50 border rounded-xl p-4 flex flex-col items-center justify-center aspect-square transition-all cursor-pointer ${
                        isSelected 
                          ? "border-[#B80B38] shadow-md ring-2 ring-[#B80B38]/20 bg-white" 
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      
                      {/* Gambar Logo */}
                      <img 
                        src={mitra.image_url} 
                        alt={mitra.nama} 
                        className={`w-full h-full object-contain mb-2 transition-all duration-300 ${
                          isSelected ? "filter-none scale-105" : "filter grayscale opacity-60 hover:opacity-100"
                        }`}
                      />
                      
                      {/* Nama Logo (Muncul saat diselect/diklik) */}
                      <div className={`absolute inset-x-0 bottom-0 bg-slate-900/90 text-white text-[10px] text-center py-1.5 transition-opacity rounded-b-xl font-medium ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}>
                        {mitra.nama}
                      </div>

                      {/* Tombol Hapus (Hanya muncul saat diselect/diklik) */}
                      {isSelected && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation(); // 🔥 PENTING: Mencegah klik tombol malah mematikan efek select
                            confirmDelete(mitra.id, mitra.file_path);
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-md hover:bg-red-600 animate-in zoom-in duration-200"
                          title="Hapus Logo"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                      )}

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 🔥 MODAL KONFIRMASI HAPUS (CUSTOM MODERN UI) 🔥 */}
      {/* ============================================================== */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center transform transition-transform scale-100 animate-in zoom-in-95 duration-200">
            
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-5">
               <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
               </svg>
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-2">Hapus Logo?</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Logo yang dihapus akan hilang dari database dan halaman depan. Proses ini tidak dapat dibatalkan.
            </p>
            
            <div className="flex gap-3">
              {/* Tombol Hapus - Pindah Kiri & Warna Abu-abu (Biar gak gampang kepencet) */}
              <button
                onClick={executeDelete}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 transition-all flex justify-center items-center"
              >
                {isDeleting ? (
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div>
                ) : (
                  "Ya, Hapus"
                )}
              </button>

              {/* Tombol Batal - Pindah Kanan & Warna Merah (Sebagai default action / zona aman) */}
              <button
                onClick={() => setShowModal(false)}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-[#B80B38] hover:bg-rose-800 shadow-md transition-all"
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