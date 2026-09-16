import { supabase } from "@/lib/supabase";
import Link from "next/link";

// Memaksa Next.js mengambil data terbaru (mematikan cache)
export const revalidate = 0;

async function getPost(slug: string) {
  const { data, error } = await supabase
    .from("artikel")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching post:", error);
    return null;
  }
  return data;
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await getPost(resolvedParams.slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Artikel tidak ditemukan 😢</h1>
        <p className="text-slate-500">Slug yang dicari: {resolvedParams.slug}</p>
        <Link href="/blog" className="text-[#B80B38] font-bold underline">Kembali ke Daftar Artikel</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-[720px] mx-auto px-6"> {/* max-w diperkecil sedikit agar panjang baris ideal untuk mata */}
        
        {/* Tombol Kembali */}
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-[#B80B38] font-bold mb-10 hover:text-amber-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Daftar Artikel
        </Link>

        {/* Kotak Artikel Utama */}
        <div className="bg-white p-6 sm:p-10 md:p-14 rounded-[2.5rem] border border-slate-100 shadow-sm">
          
          <div className="flex justify-between items-center mb-8">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#FEF5E4] text-[#B80B38] font-bold text-xs uppercase tracking-widest">
              {post.kategori || "Artikel"}
            </div>
            <span className="text-sm font-medium text-slate-400">
              {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.2] tracking-tight">
            {post.judul}
          </h1>

          {/* Menampilkan Gambar Cover (Jika Ada) */}
          {post.image_url && (
            <div className="w-full aspect-[16/9] mb-12 overflow-hidden rounded-3xl bg-slate-100 border border-slate-100 shadow-md">
              <img src={post.image_url} alt={post.judul} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="w-full h-[1px] bg-slate-100 mb-10" />

          {/* 👇 KELAS CSS TYPOGRAPHY PREMIUM UNTUK BLOG 👇 */}
          <div className="
            w-full overflow-x-hidden text-slate-700
            
            /* Aturan Paragraf (Lebih besar, jarak ideal 1.8, ada margin bawah) */
            [&_p]:mb-7 [&_p]:leading-[1.85] [&_p]:text-[17px] md:[&_p]:text-[19px]
            
            /* Aturan Heading (Sub-judul di dalam artikel) */
            [&_h1]:mt-12 [&_h1]:mb-6 [&_h1]:font-black [&_h1]:text-4xl [&_h1]:text-slate-900 [&_h1]:leading-tight
            [&_h2]:mt-12 [&_h2]:mb-6 [&_h2]:font-extrabold [&_h2]:text-3xl [&_h2]:text-slate-900 [&_h2]:leading-tight
            [&_h3]:mt-10 [&_h3]:mb-4 [&_h3]:font-bold [&_h3]:text-2xl [&_h3]:text-slate-900
            
            /* Aturan List (Bullet & Angka) */
            [&_ul]:my-8 [&_ul]:pl-6 [&_ul]:list-disc [&_ul_li]:mb-3 [&_ul_li]:leading-[1.85] [&_ul_li]:text-[17px] md:[&_ul_li]:text-[19px] [&_ul_li]:pl-2
            [&_ol]:my-8 [&_ol]:pl-6 [&_ol]:list-decimal [&_ol_li]:mb-3 [&_ol_li]:leading-[1.85] [&_ol_li]:text-[17px] md:[&_ol_li]:text-[19px] [&_ol_li]:pl-2
            
            /* Aturan Link (Tautan) */
            [&_a]:text-[#B80B38] [&_a]:underline [&_a]:font-semibold hover:[&_a]:text-amber-500 [&_a]:transition-colors
            
            /* Aturan Gambar di dalam konten */
            [&_img]:w-full [&_img]:h-auto [&_img]:rounded-2xl [&_img]:my-12 [&_img]:shadow-lg
            
            /* Aturan Kutipan (Blockquote) */
            [&_blockquote]:border-l-4 [&_blockquote]:border-[#B80B38] [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-slate-500 [&_blockquote]:my-10 [&_blockquote]:text-xl md:[&_blockquote]:text-2xl [&_blockquote]:leading-relaxed
            
            /* Aturan Kode (Code Block) */
            [&_pre]:overflow-x-auto [&_pre]:p-6 [&_pre]:rounded-2xl [&_pre]:bg-[#0f172a] [&_pre]:text-slate-50 [&_pre]:text-sm [&_pre]:my-8 [&_pre]:shadow-md
          ">
            {post.konten ? (
              // Jurus penyapu spasi berlebih dari React Quill
              <div dangerouslySetInnerHTML={{ __html: post.konten.replace(/&nbsp;/g, ' ') }} />
            ) : (
              <p className="italic text-slate-400">Belum ada isi konten pada artikel ini.</p>
            )}
          </div>
          {/* 👆 BATAS ISI ARTIKEL 👆 */}

          {/* Profil Penulis di Bawah Artikel */}
          <div className="mt-16 pt-8 border-t border-slate-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#B80B38] flex items-center justify-center text-white font-black text-xl shadow-md">
              TD
            </div>
            <div>
              <p className="font-bold text-slate-900 text-lg">Tim Toekang Digital</p>
              <p className="text-sm text-slate-500 font-medium">Content Writer & Digital Strategist</p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}