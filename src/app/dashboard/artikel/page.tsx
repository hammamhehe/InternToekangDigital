"use client";

import { useState } from "react";
// 🚨 PENTING: Karena file ini ada di dalam app/dashboard/artikel, 
// jalurnya mundur 3 kali (../../../). Sesuaikan jika error ya!
import { supabase } from "../../../lib/supabase"; 

export default function ArtikelPage() {
  const [judul, setJudul] = useState("");
  const [konten, setKonten] = useState("");
  // Tambahan state untuk menyimpan file gambar yang dipilih
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  
  const handleSimpan = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi sederhana
    if (!judul || !konten) {
      alert("Judul dan konten wajib diisi!");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = "";

      // TAHAP 1: Upload Gambar ke Storage (Jika ada gambar yang dipilih)
      if (file) {
        // Bikin nama file acak biar nggak bentrok kalau ada gambar bernama sama
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `cover-artikel/${fileName}`; // Dimasukkan ke folder cover-artikel

        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        // Ambil URL publik dari gambar yang baru saja sukses di-upload
        const { data: publicUrlData } = supabase.storage
          .from("uploads")
          .getPublicUrl(filePath);
          
        imageUrl = publicUrlData.publicUrl;
      }

      // TAHAP 2: Buat Slug Otomatis (Contoh: "Halo Dunia!" jadi "halo-dunia")
      const slug = judul
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-") // Ubah spasi & karakter aneh jadi strip
        .replace(/(^-|-$)+/g, "");   // Hapus strip di awal/akhir jika ada

      // TAHAP 3: Simpan Data ke Tabel Database
      const { error: insertError } = await supabase
        .from("artikel")
        .insert([
          { 
            judul: judul, 
            slug: slug, 
            konten: konten, 
            image_url: imageUrl 
          }
        ]);

      if (insertError) throw insertError;

      alert("🎉 Mantap! Artikel berhasil disimpan ke database!");
      
      // Kosongkan form setelah sukses
      setJudul("");
      setKonten("");
      setFile(null);
      // Reset input file (karena input tipe file tidak bisa dikosongkan lewat state saja)
      (document.getElementById("fileInput") as HTMLInputElement).value = "";

    } catch (error: any) {
      alert("Gagal menyimpan artikel: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Kelola Artikel</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold mb-4">Tulis Artikel Baru</h2>
        
        <form onSubmit={handleSimpan} className="space-y-4 text-black">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul Artikel</label>
            <input
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
              placeholder="Contoh: Tren Web Design 2026"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Konten Artikel</label>
            <textarea
              value={konten}
              onChange={(e) => setKonten(e.target.value)}
              required
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
              placeholder="Tulis isi artikel di sini..."
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Gambar Cover</label>
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              // Menangkap file gambar saat dipilih pengguna
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  setFile(e.target.files[0]);
                }
              }}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`px-6 py-2 font-medium rounded-md text-white transition-colors ${
              loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Menyimpan ke Supabase..." : "Simpan Artikel"}
          </button>
        </form>
      </div>
    </div>
  );
}