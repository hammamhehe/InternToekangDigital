"use client";

import { useState, useEffect } from "react";

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 h-1.5 bg-gradient-to-r from-[#B80B38] to-amber-400 z-[100] transition-all duration-300 ease-out rounded-r-full shadow-[0_0_10px_rgba(251,191,36,0.5)]" 
      style={{ width: `${scrollProgress * 100}%` }} 
    />
  );
}