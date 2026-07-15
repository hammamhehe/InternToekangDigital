"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Tipe data agar TypeScript tidak error
interface MenuItem {
  name: string;
  path: string;
  sub?: MenuItem[];
}

// Struktur Data Menu
const menuItems: MenuItem[] = [
  { name: "Beranda", path: "/" },
  { name: "Tentang Kami", path: "/tentang-kami" },
  {
    name: "Service",
    path: "#",
    sub: [
      { name: "Social Media Management", path: "/services/social-media-management" },
      {
        name: "Website Management",
        path: "#", // Induk dari sub-menu, tidak perlu link
        sub: [
          { name: "Website Management", path: "/services/website-management" },
          { name: "Website Development", path: "/services/website-development" },
          { name: "E-Commerce", path: "/services/e-commerce" },
          { name: "Landing Page", path: "/services/landing-page" },
        ],
      },
      { name: "Video Promotions", path: "/services/video-promotions" },
      { name: "Logo & Branding", path: "/services/Logo-&-Branding" },
      { name: "Facebook & Instagram Ads", path: "/services/facebook-instagram-ads" },
      { name: "Pembicara Digital Marketing", path: "/services/pembicara" },
    ],
  },
  { name: "Portofolio", path: "/portofolio" },
  { name: "Mitra", path: "/mitra" },
  { name: "Blog", path: "/blog" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <nav className="bg-[#B80B38] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center">
              <span className="text-[#B80B38] font-black text-xs">td</span>
            </span>
            <span className="font-bold text-xl tracking-tight">Toekang Digital</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.sub ? (
                  // Jika punya sub-menu (Dropdown)
                  <button
                    className="flex items-center gap-1 font-bold text-white/90 hover:text-white transition-colors py-2"
                    onMouseEnter={() => setOpenDropdown(item.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.name}
                    <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </button>
                ) : (
                  // Jika menu biasa
                  <Link
                    href={item.path}
                    className={`font-bold transition-colors py-2 ${pathname === item.path ? "text-amber-300" : "text-white/90 hover:text-white"}`}
                  >
                    {item.name}
                  </Link>
                )}

                {/* Desktop Dropdown Panel */}
                {item.sub && (
                  <div 
                    className={`absolute top-full left-0 w-64 bg-white text-slate-800 shadow-xl rounded-2xl p-3 border border-slate-100 transition-all duration-200 origin-top-left ${openDropdown === item.name ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}
                    onMouseEnter={() => setOpenDropdown(item.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.sub.map((subItem) => (
                      <div key={subItem.name} className="relative group/nested">
                        <Link
                          href={subItem.path}
                          className="block px-4 py-2.5 text-sm font-medium hover:text-[#B80B38] hover:bg-slate-50 rounded-xl transition-colors"
                        >
                          {subItem.name}
                        </Link>

                        {/* Nested Dropdown (Website Management) */}
                        {subItem.sub && (
                          <div className="pl-4 mt-1 mb-2 border-l-2 border-slate-100 space-y-1">
                            {subItem.sub.map((nestedItem) => (
                              <Link
                                key={nestedItem.name}
                                href={nestedItem.path}
                                className="flex items-center gap-2 px-4 py-1.5 text-xs text-slate-500 hover:text-[#B80B38] transition-colors"
                              >
                                <span className="w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                                {nestedItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-amber-300 p-2"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-[#96092e] border-t border-white/10 shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
            {menuItems.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.path}
                  onClick={() => !item.sub && setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 font-bold text-white border-b border-white/5"
                >
                  {item.name}
                </Link>

                {/* Sub Menu Mobile */}
                {item.sub && (
                  <div className="pl-6 bg-black/10 py-2">
                    {item.sub.map((subItem) => (
                      <div key={subItem.name}>
                        <Link
                          href={subItem.path}
                          onClick={() => !subItem.sub && setIsMobileMenuOpen(false)}
                          className="block px-3 py-2 text-sm text-white/90 hover:text-amber-300"
                        >
                          {subItem.name}
                        </Link>

                        {/* Nested Sub Menu Mobile */}
                        {subItem.sub && (
                          <div className="pl-6 py-1 space-y-1">
                            {subItem.sub.map((nestedItem) => (
                              <Link
                                key={nestedItem.name}
                                href={nestedItem.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center gap-2 px-3 py-1.5 text-xs text-white/70 hover:text-amber-300"
                              >
                                <span className="w-1 h-1 rounded-full bg-white/50 shrink-0" />
                                {nestedItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}