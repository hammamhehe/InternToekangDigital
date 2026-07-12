"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServiceOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const services = [
    { name: "Social Media Management", path: "#" },
    {
      name: "Website Management",
      path: "#",
      sub: ["Website Management", "Website Development", "E-Commerce", "Landing Page"],
    },
    { name: "Video Promotions", path: "#" },
    { name: "Logo & Branding", path: "#" },
    { name: "Facebook & Instagram Ads", path: "#" },
    { name: "Pembicara Digital Marketing", path: "#" },
  ];

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Tentang Kami", path: "/tentang-kami" },
    { name: "Service", path: "#", isService: true },
    { name: "Portofolio", path: "#" },
    { name: "Mitra", path: "#" },
    { name: "Blog", path: "#" },
  ];

  return (
    <nav className="bg-[#B80B38] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-sm">
              <span className="text-[#B80B38] font-black text-xl italic tracking-tighter pr-1">Td</span>
            </div>
            <div className="leading-tight">
              <div className="font-black text-lg tracking-tight">Toekang Digital</div>
              <div className="text-[10px] font-medium tracking-widest opacity-80 uppercase">Digital Agency Media</div>
            </div>
          </Link>

          {/* MENU DESKTOP */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.path;

              if (link.isService) {
                return (
                  <div key={index} className="relative" ref={dropdownRef}>
                    {/* Tombol Service */}
                    <button
                      onClick={() => setIsServiceOpen(!isServiceOpen)}
                      className={`flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                        isServiceOpen ? "text-white" : "text-white/80 hover:text-white"
                      }`}
                    >
                      Service
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${isServiceOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* DROPDOWN */}
                    <div
                      className={`absolute top-full left-0 mt-3 w-64 bg-white rounded-2xl shadow-xl ring-1 ring-black/5 overflow-hidden
                        transition-all duration-200 origin-top-right
                        ${isServiceOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}
                    >
                      {/* Garis aksen atas */}
                      <div className="h-1 bg-[#B80B38] w-full" />

                      <ul className="py-2">
                        {services.map((s, i) => (
                          <li key={i}>
                            {s.sub ? (
                              /* Induk tidak bisa diklik */
                              <div className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-400 cursor-default select-none">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-200 flex-shrink-0" />
                                {s.name}
                              </div>
                            ) : (
                              <Link
                                href={s.path}
                                onClick={() => setIsServiceOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700
                                  hover:bg-[#FFF5F7] hover:text-[#B80B38] transition-colors group"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#B80B38] transition-colors flex-shrink-0" />
                                {s.name}
                              </Link>
                            )}

                            {/* Sub-item inline */}
                            {s.sub && (
                              <ul className="pl-8 pb-1">
                                {s.sub.map((sub, si) => (
                                  <li key={si}>
                                    <Link
                                      href="#"
                                      onClick={() => setIsServiceOpen(false)}
                                      className="flex items-center gap-2 px-4 py-1.5 text-xs text-slate-500
                                        hover:text-[#B80B38] transition-colors"
                                    >
                                      <span className="w-1 h-1 rounded-full bg-slate-300 flex-shrink-0" />
                                      {sub}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>

                      {/* Divider + CTA */}
                      <div className="border-t border-slate-100 px-4 py-3">
                        <Link
                          href="#"
                          onClick={() => setIsServiceOpen(false)}
                          className="block text-center text-xs font-semibold text-[#B80B38] hover:underline underline-offset-2"
                        >
                          Lihat Semua Layanan →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={index}
                  href={link.path}
                  className={`text-sm font-medium relative py-2 transition-colors ${
                    isActive ? "text-white font-bold" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* HAMBURGER */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden bg-[#96092e] ${
          isMobileMenuOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 space-y-1">
          {navLinks.map((link, index) => {
            if (link.isService) {
              return (
                <div key={index}>
                  <button
                    onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
                    className="w-full flex justify-between items-center text-base font-bold border-b border-white/10 pb-3 py-3"
                  >
                    Service
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileServiceOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileServiceOpen ? "max-h-screen" : "max-h-0"
                    }`}
                  >
                    <div className="pl-4 pt-1 pb-2 space-y-1">
                      {services.map((s, si) => (
                        <div key={si}>
                          <Link
                            href={s.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-2 text-sm font-semibold text-white/90 py-1.5 hover:text-white"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" />
                            {s.name}
                          </Link>
                          {s.sub && (
                            <div className="pl-5 space-y-0.5">
                              {s.sub.map((subItem, ssi) => (
                                <Link
                                  key={ssi}
                                  href="#"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex items-center gap-2 text-xs text-white/60 py-1 hover:text-white"
                                >
                                  <span className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                                  {subItem}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={index}
                href={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-bold border-b border-white/10 pb-3 py-3"
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}