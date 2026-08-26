"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase"; 
// 1. Import dynamic dari Next.js (Agar tidak error saat rendering server)
import dynamic from "next/dynamic";
// 2. Import CSS/Style bawaan dari React Quill
import "react-quill-new/dist/quill.snow.css";

// 3. Panggil React Quill secara dinamis (wajib untuk Next.js)
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function ArtikelPage() {
  const [judul, setJudul] = useState("");
  const [konten, setKonten] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [artikelList, setArtikelList] = useState<any[]>([]);

  const fetchArtikel = async () => {
    const { data, error } = await supabase
      .from("artikel")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (!error && data) {
      setArtikelList(data);
    }
  };

  useEffect(() => {
    fetchArtikel();
  }, []);

  const handleSimpan = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validasi konten: Quill kadang menyisakan <p><br></p> saat kosong
    if (!judul || !konten || konten === "<p><br></p>") {
      alert("Judul dan konten wajib diisi!");
      return;
    }
    setLoading(true);

    try {
      let imageUrl = "";
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `cover-artikel/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from("uploads")
          .getPublicUrl(filePath);
          
        imageUrl = publicUrlData.publicUrl;
      }

      const slug = judul
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

      const { error: insertError } = await supabase
        .from("artikel")
        .insert([{ judul, slug, konten, image_url: imageUrl }]);

      if (insertError) throw insertError;

      alert("🎉 Mantap! Artikel dengan format berhasil disimpan!");
      
      setJudul("");
      setKonten(""); // Reset quill
      setFile(null);
      (document.getElementById("fileInput") as HTMLInputElement).value = "";
      
      fetchArtikel();

    } catch (error: any) {
      alert("Gagal menyimpan artikel: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleHapus = async (id: number) => {
    const confirmDelete = window.confirm("Apakah kamu yakin ingin menghapus artikel ini?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("artikel").delete().eq("id", id);
    
    if (error) {
      alert("Gagal menghapus: " + error.message);
    } else {
      alert("🗑️ Artikel berhasil dihapus!");
      fetchArtikel();
    }
  };

  // 4. Konfigurasi Tombol-tombol di Toolbar Editor
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }], // Pilihan ukuran Heading
      ["bold", "italic", "underline", "strike"], // Format teks
      [{ list: "ordered" }, { list: "bullet" }], // List angka & titik
      ["link"], // Masukkan tautan/link
      ["clean"], // Tombol hapus semua format
    ],
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Kelola Artikel</h1>
      
      {/* KOTAK FORM INPUT */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-black">Tulis Artikel Baru</h2>
        
        <form onSubmit={handleSimpan} className="space-y-4 text-black">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul Artikel</label>
            <input type="text" value={judul} onChange={(e) => setJudul(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" placeholder="Contoh: Tren Web Design 2026" />
          </div>
          
          {/* BAGIAN KONTEN YANG SUDAH DIUBAH JADI EDITOR */}
          <div className="pb-12"> {/* Padding bawah ditambah agar area ngetik tidak tertutup tombol */}
            <label className="block text-sm font-medium text-gray-700 mb-1">Konten Artikel</label>
            <div className="bg-white border-gray-300 rounded-md h-64">
              <ReactQuill 
                theme="snow" 
                value={konten} 
                onChange={setKonten} 
                modules={quillModules}
                className="h-full" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 mt-4">Upload Gambar Cover</label>
            <input id="fileInput" type="file" accept="image/*" onChange={(e) => { if (e.target.files && e.target.files.length > 0) setFile(e.target.files[0]); }} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
          </div>
          <button type="submit" disabled={loading} className={`px-6 py-2 font-medium rounded-md text-white ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}>
            {loading ? "Menyimpan..." : "Simpan Artikel"}
          </button>
        </form>
      </div>

      {/* KOTAK TABEL DAFTAR ARTIKEL */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-black">
        <h2 className="text-xl font-semibold mb-4">Daftar Artikel Tersimpan</h2>
        
        {artikelList.length === 0 ? (
          <p className="text-gray-500 italic">Belum ada artikel. Silakan buat artikel pertamamu!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-left">
                  <th className="p-3 text-sm font-semibold text-gray-600">Cover</th>
                  <th className="p-3 text-sm font-semibold text-gray-600">Judul Artikel</th>
                  <th className="p-3 text-sm font-semibold text-gray-600">Tanggal Dibuat</th>
                  <th className="p-3 text-sm font-semibold text-gray-600 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {artikelList.map((artikel) => (
                  <tr key={artikel.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-3">
                      {artikel.image_url ? (
                        <img src={artikel.image_url} alt={artikel.judul} className="w-16 h-12 object-cover rounded-md" />
                      ) : (
                        <div className="w-16 h-12 bg-gray-200 rounded-md flex items-center justify-center text-xs text-gray-400">No Img</div>
                      )}
                    </td>
                    <td className="p-3">
                      <a href={`/blog/${artikel.slug}`} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer">
                        {artikel.judul}
                      </a>
                      <p className="text-xs text-gray-500">/{artikel.slug}</p>
                    </td>
                    <td className="p-3 text-sm text-gray-600">
                      {new Date(artikel.created_at).toLocaleDateString('id-ID')}
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <a href={`/blog/${artikel.slug}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200 transition-colors">Lihat</a>
                        <button onClick={() => handleHapus(artikel.id)} className="px-3 py-1 bg-red-100 text-red-600 text-sm rounded hover:bg-red-200 transition-colors">Hapus</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}