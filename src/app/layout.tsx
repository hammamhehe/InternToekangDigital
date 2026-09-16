import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// 👇 Import Wrapper yang baru saja kita buat
import LayoutWrapper from "@/components/layout-wrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Toekang Digital | Digital Agency Terbaik",
  description: "Digital Agency Terbaik Di Kota Surakarta dan Tegal, Siap Membantu Bisnis Anda Go Digital.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} antialiased flex flex-col min-h-screen`}>
        
        {/* Semua logika untuk nampilin/nyembunyiin Navbar ada di dalam Wrapper ini */}
        <LayoutWrapper>
          {children}
        </LayoutWrapper>

      </body>
    </html>
  );
}