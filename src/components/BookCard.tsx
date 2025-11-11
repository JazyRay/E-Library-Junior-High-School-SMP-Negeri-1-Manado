'use client';

import { Book } from '@/types/book';
import { useState } from 'react';
import Image from 'next/image';

interface BookCardProps {
  book: Book;
  onViewDetail: (book: Book) => void;
}

export default function BookCard({ book, onViewDetail }: BookCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative h-64 bg-gradient-to-br from-blue-100 to-indigo-100">
        {!imageError && book.coverUrl ? (
          <Image src={book.coverUrl} alt={book.judulBuku} fill className="object-cover" onError={() => setImageError(true)} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <svg className="w-24 h-24 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
        )}
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">{book.golonganBuku}</div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">{book.judulBuku}</h3>

        <div className="space-y-2 mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Penulis:</span> {book.penulis}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Penerbit:</span> {book.penerbit}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">No. Induk:</span> {book.nomorInduk}
          </p>
        </div>

        <button
          onClick={() => onViewDetail(book)}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}
