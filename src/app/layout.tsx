import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'E-Library SMP 1 Manado',
  description: 'Sistem Perpustakaan Digital SMP 1 Manado',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">{children}</main>
      </body>
    </html>
  );
}
