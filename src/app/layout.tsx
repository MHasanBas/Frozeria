import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Image from 'next/image';
import { IBM_Plex_Sans } from 'next/font/google';
import Navbar from '@/components/Navbar';

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex',
});

export const metadata: Metadata = {
  title: 'Frozeria Stok - Manajemen Inventaris',
  description: 'Sistem Stok Opname Frozeria',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${plex.variable} min-h-screen flex flex-col bg-[#F3F4F6] text-gray-900 font-sans antialiased`}>
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo & Brand */}
              <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-3 group">
                  <div className="relative h-10 w-10">
                    <Image
                      src="/images/logo.png"
                      alt="Frozeria Logo"
                      fill
                      className="object-contain"
                      sizes="40px"
                      priority
                    />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                      FROZERIA
                    </h1>
                    <p className="text-[11px] font-medium text-gray-500 uppercase tracking-widest">
                      Inventory System
                    </p>
                  </div>
                </Link>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-4">
                <Navbar />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <p className="text-center text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Frozeria. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
