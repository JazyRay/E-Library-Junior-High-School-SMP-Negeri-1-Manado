'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="bg-white rounded-lg p-1 hover:scale-105 transition-transform">
                <Image src="/Logo SMP 1.png" alt="Logo SMP 1 Manado" width={56} height={56} className="object-cover rounded-md" priority />
              </div>
              <div>
                <h1 className="text-white font-bold text-xl">E-Library</h1>
                <p className="text-blue-200 text-xs">SMP Negeri 1 Manado</p>
              </div>
            </Link>
          </div>

          <div className="flex space-x-4">
            <Link href="/" className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive('/') ? 'bg-white text-blue-600 shadow-lg' : 'text-white hover:bg-blue-500'}`}>
              Daftar Buku
            </Link>
            <Link href="/borrowed" className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive('/borrowed') ? 'bg-white text-blue-600 shadow-lg' : 'text-white hover:bg-blue-500'}`}>
              Buku Dipinjam
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
