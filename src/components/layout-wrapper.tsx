"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";
import ScrollProgress from "@/components/scrollprogress";
import Link from "next/link";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // 🔥 CEK URL: Apakah kita sedang di halaman Dashboard atau Login?
  const isDashboardOrLogin = pathname.startsWith("/dashboard") || pathname.startsWith("/login");

  // Jika YA (di Dashboard/Login), tampilkan isinya saja (tanpa Navbar & Footer)
  if (isDashboardOrLogin) {
    return <>{children}</>;
  }

  // 📝 DATA MENU FOOTER
  const usefulLinks = [
    { name: "Beranda", url: "/" },
    { name: "Tentang Kami", url: "/tentang-kami" },
    { name: "Portofolio", url: "/portofolio" },
    { name: "Pricing", url: "/pricing" },
    { name: "Faq", url: "/faq" },
    { name: "Blog", url: "/blog" },
    { name: "Term Of Condition", url: "/term-of-condition" },
    { name: "Belanja", url: "/belanja" },
  ];

  const serviceLinks = [
    { name: "Social Media Management", url: "/services/social-media-management" },
    { name: "Website Management", url: "/services/website-management" },
    { name: "E-Commerce", url: "/services/e-commerce" },
    { name: "Logo & Branding Kit", url: "/services/Logo-&-Branding" },
    { name: "Facebook and Instagram Ads", url: "/services/facebook-instagram-ads" },
    { name: "Website Development", url: "/services/website-development" },
  ];

  // Jika TIDAK (di Halaman Publik), tampilkan full dengan Navbar, CTA, dan Footer
  return (
    <>
      <ScrollProgress />
      <Navbar />
      
      <main className="flex-grow">
        {children}
      </main>

      {/* CTA GLOBAL "TIM PRO" */}
      <section className="py-16 md:py-20 bg-white border-t border-slate-100 px-4 relative overflow-hidden shrink-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-[1.1] tracking-tight">
            Butuh Support Dari <span className="text-[#B80B38]">TIM PRO</span> <br className="hidden sm:block"/>
            Toekang Digital?
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium text-justify sm:text-center">
            Kami tahu mencoba dan menggunakan layanan baru itu sangat mengkhawatirkan, itu sebabnya kami memberikan layanan terbaik <strong className="text-slate-800">100% bebas risiko</strong> untuk kamu dan bisnis kamu.
          </p>
         <div className="pt-2">
            {/* 🔥 Tombol diubah jadi link WhatsApp dengan pesan otomatis */}
            <a 
              href="https://wa.me/6281239616477?text=Halo%20Tim%20Toekang%20Digital,%20saya%20butuh%20bantuan%20untuk%20mengembangkan%20bisnis%20saya.%20Bisa%20diskusi?" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-[#B80B38] hover:bg-[#96092e] text-white font-bold px-10 py-4 rounded-xl shadow-[0_15px_30px_-10px_rgba(184,11,56,0.4)] transition-all duration-300 hover:-translate-y-1 uppercase tracking-widest text-xs md:text-sm"
            >
              Hubungi Kami Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER GLOBAL */}
      <footer className="relative z-40 bg-[#910A2D] text-white pt-20 pb-12 shrink-0 border-t-[6px] border-[#B80B38]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            
            {/* Kolom 1: Logo & Bio */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-amber-400"></span>
                <span className="font-bold text-2xl tracking-tight">toekangdigital</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed font-medium">
                Digital Agency Terbaik Di Kota Surakarta dan Tegal, Siap Membantu Bisnis Anda Go Digital
              </p>
              <div className="flex gap-3 pt-2">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-900 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.64l.36-4h-4V7a1 1 0 011-1h3z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-900 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-900 flex items-center justify-center transition-all duration-300">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>

            {/* Kolom 2: Useful Links (Sudah Dinamis) */}
            <div>
              <h3 className="text-amber-400 font-bold text-lg mb-6">Useful Links</h3>
              <ul className="space-y-4 text-sm font-medium text-white/80">
                {usefulLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.url} className="hover:text-amber-400 transition-colors block">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kolom 3: Our Services (Sudah Dinamis) */}
            <div>
              <h3 className="text-amber-400 font-bold text-lg mb-6">Our Services</h3>
              <ul className="space-y-4 text-sm font-medium text-white/80">
                {serviceLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.url} className="hover:text-amber-400 transition-colors block">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kolom 4: Contact Us */}
            <div>
              <h3 className="text-amber-400 font-bold text-lg mb-6">Contact Us</h3>
              <ul className="space-y-5 text-sm font-medium text-white/80">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span>Jalan Jenggolo Utara 1 No 31<br/>Nusukan Surakarta</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <div className="space-y-1">
                    <p>Digital Ads : 0812 3961 6477</p>
                    <p>Website : 0895 3842 54111</p>
                    <p>Social Media : 0852 2535 1000</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span>hello@toekangdigital.com</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}