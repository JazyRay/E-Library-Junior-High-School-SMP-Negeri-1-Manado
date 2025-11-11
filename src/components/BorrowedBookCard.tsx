'use client';

import { BorrowedBook } from '@/types/book';

interface BorrowedBookCardProps {
  book: BorrowedBook;
  onViewDetail: (book: BorrowedBook) => void;
}

export default function BorrowedBookCard({ book, onViewDetail }: BorrowedBookCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'dipinjam':
        return 'bg-green-500';
      case 'terlambat':
        return 'bg-red-500';
      case 'dikembalikan':
        return 'bg-gray-500';
      default:
        return 'bg-blue-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'dipinjam':
        return 'Sedang Dipinjam';
      case 'terlambat':
        return 'Terlambat';
      case 'dikembalikan':
        return 'Dikembalikan';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{book.judulBuku}</h3>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-semibold">Peminjam:</span> {book.borrowedBy}
            </p>
          </div>
          <span className={`${getStatusColor(book.status)} text-white px-3 py-1 rounded-full text-xs font-semibold`}>{getStatusText(book.status)}</span>
        </div>

        <div className="border-t border-gray-200 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">No. Induk:</span>
            <span className="font-semibold text-gray-800">{book.nomorInduk}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Penulis:</span>
            <span className="font-semibold text-gray-800">{book.penulis}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tanggal Pinjam:</span>
            <span className="font-semibold text-gray-800">{formatDate(book.borrowDate)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tanggal Kembali:</span>
            <span className={`font-semibold ${book.status === 'terlambat' ? 'text-red-600' : 'text-gray-800'}`}>{formatDate(book.dueDate)}</span>
          </div>
        </div>

        <button
          onClick={() => onViewDetail(book)}
          className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}
