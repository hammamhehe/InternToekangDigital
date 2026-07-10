import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar"; 

// Konfigurasi Font Poppins
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"] 
});

export const metadata: Metadata = {
  title: "Toekang Digital | Partner Marketing Digital",
  description: "Digital Agency Terbaik Di Kota Surakarta dan Tegal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      {/* Tambahan min-h-screen dan flex flex-col agar footer tidak naik ke atas */}
      <body className={`${poppins.className} bg-[#FEF5E4] text-slate-900 selection:bg-[#B80B38]/10 selection:text-[#B80B38] antialiased overflow-x-hidden min-h-screen flex flex-col`}>
        
        {/* NAVBAR TERPISAH */}
        <Navbar />

        {/* KONTEN UTAMA (Page.tsx masuk ke sini, flex-grow mendorong footer ke bawah) */}
        <main className="flex-grow">
          {children}
        </main>

        {/* FOOTER KOMPLIT */}
        <footer className="bg-[#96092e] text-white pt-20 pb-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            
            {/* Top Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
              
              {/* Col 1: Brand */}
              <div className="space-y-6">
                <div className="text-2xl font-black tracking-tight flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span>toekang<span className="font-light opacity-90">digital</span></span>
                </div>
                <p className="text-white/80 text-sm leading-relaxed pr-4">
                  Digital Agency Terbaik Di Kota Surakarta dan Tegal, Siap Membantu Bisnis Anda Go Digital
                </p>
                <div className="flex gap-4">
                  {/* Social Icons Mini */}
                  {[
                    { name: 'FB', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.64l.36-4h-4V7a1 1 0 011-1h3z' },
                    { name: 'IG', icon: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z M17.5 6.5h.01' },
                    { name: 'IN', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z M2 9h4v12H2z M4 2a2 2 0 11-2 2 2 2 0 012-2z' }
                  ].map(soc => (
                    <a key={soc.name} href="#" aria-label={soc.name} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-400 hover:text-slate-900 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                         <path d={soc.icon}/>
                         {soc.name === 'IG' && <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Col 2: Useful Links */}
              <div>
                <h3 className="font-bold text-lg mb-6 tracking-wide text-amber-400">Useful Links</h3>
                <ul className="space-y-3">
                  {["Beranda", "Tentang Kami", "Portofolio", "Pricing", "Faq", "Blog", "Term Of Condition", "Belanja"].map(link => (
                    <li key={link}>
                      <a href="#" className="text-white/80 hover:text-white text-sm flex items-center gap-2 transition-colors group">
                        <span className="text-amber-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all font-bold">›</span> {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 3: Our Services */}
              <div>
                <h3 className="font-bold text-lg mb-6 tracking-wide text-amber-400">Our Services</h3>
                <ul className="space-y-3">
                  {["Social Media Management", "Website Management", "Marketplace Management", "Logo & Branding Kit", "Mobile App Development", "Website Development"].map(link => (
                    <li key={link}>
                      <a href="#" className="text-white/80 hover:text-white text-sm flex items-center gap-2 transition-colors group">
                        <span className="text-amber-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all font-bold">›</span> {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 4: Contact Us */}
              <div>
                <h3 className="font-bold text-lg mb-6 tracking-wide text-amber-400">Contact Us</h3>
                <ul className="space-y-5 text-sm text-white/80">
                  <li className="flex gap-3 items-start group">
                    <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <span>Jalan Jenggolo Utara 1 No 31 Nusukan Surakarta</span>
                  </li>
                  <li className="flex gap-3 items-start group">
                    <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    <div className="space-y-1.5">
                      <p>Digital Ads : 0812 3961 6477</p>
                      <p>Website : 0895 3842 54111</p>
                      <p>Social Media : 0852 2535 1000</p>
                    </div>
                  </li>
                  <li className="flex gap-3 items-start group">
                    <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    <span>hello@toekangdigital.com</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom Border */}
            <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
              <p>Copyright {new Date().getFullYear()}, <span className="text-white font-bold">toekangdigital</span>. All Rights Reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-amber-300 transition-colors">Terms of Services</a>
                <a href="#" className="hover:text-amber-300 transition-colors">Privacy Policy</a>
              </div>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}