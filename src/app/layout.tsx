import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gezi Rehberi",
  description: "Türkiye'nin şehirleri ve Avrupa ülkeleri hakkında kapsamlı gezi rehberi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-gray-50">
        <nav className="bg-blue-900 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="text-xl font-bold tracking-tight">
                🌍 Gezi Rehberi
              </Link>
              <div className="flex gap-6">
                <Link href="/" className="hover:text-blue-200 transition-colors">
                  Ana Sayfa
                </Link>
                <Link href="/sehirler" className="hover:text-blue-200 transition-colors">
                  Şehirler
                </Link>
                <Link href="/ulkeler" className="hover:text-blue-200 transition-colors">
                  Ülkeler
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="bg-blue-900 text-white text-center py-6 text-sm">
          <p>© 2026 Gezi Rehberi. Tüm hakları saklıdır.</p>
        </footer>
      </body>
    </html>
  );
}