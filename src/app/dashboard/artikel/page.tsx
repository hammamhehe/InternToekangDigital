"use client";

import { useState, useEffect } from "react";
// 🔥 1. Import diseragamkan pakai alias
import { supabase } from "@/lib/supabase"; 
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

export default function ArtikelPage() {
  const [judul, setJudul] = useState("");
  const [konten, setKonten] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [artikelList, setArtikelList] = useState<any[]>([]);

  // 🔥 STATE BARU UNTUK MODAL HAPUS 🔥
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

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

      alert("🎉 Mantap! Artikel berhasil disimpan!");
      
      setJudul("");
      setKonten(""); 
      setFile(null);
      (document.getElementById("fileInput") as HTMLInputElement).value = "";
      
      fetchArtikel();

    } catch (error: any) {
      alert("Gagal menyimpan artikel: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 FUNGSI PEMICU MODAL HAPUS 🔥
  const triggerHapus = (id: number) => {
    setArticleToDelete(id);
    setShowDeleteModal(true);
  };

  // 🔥 FUNGSI EKSEKUSI HAPUS DARI DALAM MODAL 🔥
  const executeHapus = async () => {
    if (!articleToDelete) return;
    setIsDeleting(true);

    const { error } = await supabase.from("artikel").delete().eq("id", articleToDelete);
    
    setIsDeleting(false);
    setShowDeleteModal(false);
    setArticleToDelete(null);

    if (error) {
      alert("Gagal menghapus: " + error.message);
    } else {
      fetchArtikel();
    }
  };

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }], 
      ["bold", "italic", "underline", "strike"], 
      [{ list: "ordered" }, { list: "bullet" }], 
      ["link"], 
      ["clean"], 
    ],
  };

  return (
    <div className="relative">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800">Kelola Artikel Blog</h1>
        <p className="text-slate-500 mt-1">Tulis dan terbitkan artikel terbaru untuk audiens Anda.</p>
      </div>
      
      {/* KOTAK FORM INPUT (Desain Diperbarui) */}
      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 mb-8">
        <h2 className="text-xl font-black mb-6 text-slate-800 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-rose-50 text-[#B80B38] flex items-center justify-center">✍️</span>
          Tulis Artikel Baru
        </h2>
        
        <form onSubmit={handleSimpan} className="space-y-6 text-slate-800">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Judul Artikel</label>
            <input 
              type="text" 
              value={judul} 
              onChange={(e) => setJudul(e.target.value)} 
              required 
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#B80B38] focus:border-[#B80B38] outline-none transition-all bg-slate-50 focus:bg-white" 
              placeholder="Contoh: Tren Web Design 2026" 
            />
          </div>
          
          <div className="pb-12"> 
            <label className="block text-sm font-bold text-slate-700 mb-2">Konten Artikel</label>
            <div className="bg-white rounded-xl h-64">
              <ReactQuill 
                theme="snow" 
                value={konten} 
                onChange={setKonten} 
                modules={quillModules}
                className="h-full rounded-xl" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 mt-4">Upload Gambar Cover</label>
            <input 
              id="fileInput" 
              type="file" 
              accept="image/*" 
              onChange={(e) => { if (e.target.files && e.target.files.length > 0) setFile(e.target.files[0]); }} 
              className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-rose-50 file:text-[#B80B38] hover:file:bg-rose-100 transition-all cursor-pointer" 
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading} 
            className={`px-8 py-3.5 font-bold rounded-xl text-white transition-all flex items-center gap-2 ${loading ? "bg-slate-400 cursor-not-allowed" : "bg-[#B80B38] hover:bg-rose-800 shadow-md hover:-translate-y-0.5"}`}
          >
            {loading ? (
              <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Menyimpan...</>
            ) : "Terbitkan Artikel"}
          </button>
        </form>
      </div>

      {/* KOTAK TABEL DAFTAR ARTIKEL */}
      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 text-slate-800">
        <h2 className="text-xl font-black mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">📚</span>
          Daftar Artikel Tersimpan
        </h2>
        
        {artikelList.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <p className="text-slate-500 font-medium">Belum ada artikel. Silakan buat artikel pertamamu di atas!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-left">
                  <th className="p-4 text-sm font-bold text-slate-600 rounded-tl-xl">Cover</th>
                  <th className="p-4 text-sm font-bold text-slate-600">Judul Artikel</th>
                  <th className="p-4 text-sm font-bold text-slate-600">Tanggal</th>
                  <th className="p-4 text-sm font-bold text-slate-600 text-center rounded-tr-xl">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {artikelList.map((artikel) => (
                  <tr key={artikel.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      {artikel.image_url ? (
                        <img src={artikel.image_url} alt={artikel.judul} className="w-20 h-14 object-cover rounded-lg shadow-sm" />
                      ) : (
                        <div className="w-20 h-14 bg-slate-200 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">No Img</div>
                      )}
                    </td>
                    <td className="p-4">
                      <a href={`/blog/${artikel.slug}`} target="_blank" rel="noopener noreferrer" className="font-bold text-slate-800 hover:text-[#B80B38] transition-colors line-clamp-1">
                        {artikel.judul}
                      </a>
                      <p className="text-xs text-slate-500 mt-1 font-mono bg-slate-100 inline-block px-2 py-0.5 rounded">/{artikel.slug}</p>
                    </td>
                    <td className="p-4 text-sm font-medium text-slate-600">
                      {new Date(artikel.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <a href={`/blog/${artikel.slug}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-200 transition-colors">Lihat</a>
                        <button onClick={() => triggerHapus(artikel.id)} className="px-4 py-2 bg-red-50 text-red-600 font-bold text-xs rounded-lg hover:bg-red-100 transition-colors">Hapus</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* 🔥 MODAL KONFIRMASI HAPUS ARTIKEL 🔥 */}
      {/* ============================================================== */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl text-center transform transition-transform scale-100 animate-in zoom-in-95 duration-200">
            
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-5">
               <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
               </svg>
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-2">Hapus Artikel?</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Tindakan ini tidak bisa dibatalkan. Artikel beserta isinya akan dihapus permanen dari sistem.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={executeHapus}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl font-bold text-white bg-red-600 hover:bg-red-700 shadow-md transition-all flex justify-center items-center cursor-pointer"
              >
                {isDeleting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Hapus"
                )}
              </button>

              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer"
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