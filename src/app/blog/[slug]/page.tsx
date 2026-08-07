import { client } from "@/sanity/lib/client";
import Link from "next/link";
import { PortableText } from "@portabletext/react"; // 👈 Ini alat penerjemah isi artikelnya

// Memaksa Next.js mengambil data terbaru (mematikan cache)
export const revalidate = 0;

async function getPost(slug: string) {
  const query = `*[_type == "post" && slug.current == "${slug}"][0]`;
  const post = await client.fetch(query);
  return post;
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = await getPost(resolvedParams.slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h1 className="text-2xl font-bold text-slate-800">Artikel tidak ditemukan 😢</h1>
        <p className="text-slate-500">Slug yang dicari: {resolvedParams.slug}</p>
        <Link href="/" className="text-[#B80B38] font-bold underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Tombol Kembali */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-[#B80B38] font-bold mb-8 hover:text-amber-500 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Beranda
        </Link>

        {/* Kotak Artikel Utama */}
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
          <div className="inline-block px-3 py-1 mb-6 rounded-full bg-amber-100 text-amber-700 font-bold text-xs uppercase tracking-widest">
            Artikel
          </div>
          
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="w-full h-[1px] bg-slate-200 mb-8" />

          {/* 👇 BAGIAN ISI ARTIKEL DARI SANITY 👇 */}
          <div className="prose prose-lg prose-slate text-slate-700 max-w-none space-y-4">
            {post.body ? (
              <PortableText value={post.body} />
            ) : (
              <p className="italic text-slate-400">Belum ada isi konten pada artikel ini.</p>
            )}
          </div>
          {/* 👆 BATAS ISI ARTIKEL 👆 */}

        </div>
      </div>
    </main>
  );
}