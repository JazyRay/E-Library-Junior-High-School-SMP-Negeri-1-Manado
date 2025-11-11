'use client';

import { Book, BorrowedBook } from '@/types/book';

interface BookDetailModalProps {
  book: Book | BorrowedBook | null;
  isOpen: boolean;
  onClose: () => void;
}

function isBorrowedBook(book: Book | BorrowedBook): book is BorrowedBook {
  return 'borrowedBy' in book;
}

export default function BookDetailModal({ book, isOpen, onClose }: BookDetailModalProps) {
  if (!isOpen || !book) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">{book.judulBuku}</h2>
              <p className="text-blue-100">Detail Informasi Buku</p>
            </div>
            <button onClick={onClose} className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all duration-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {isBorrowedBook(book) && (
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg mb-6">
              <h3 className="font-bold text-blue-900 mb-2">Informasi Peminjaman</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Peminjam</p>
                  <p className="font-semibold text-gray-900">{book.borrowedBy}</p>
                </div>
                <div>
                  <p className="text-gray-600">Status</p>
                  <p className={`font-semibold ${book.status === 'terlambat' ? 'text-red-600' : 'text-green-600'}`}>{book.status === 'dipinjam' ? 'Sedang Dipinjam' : book.status === 'terlambat' ? 'Terlambat' : 'Dikembalikan'}</p>
                </div>
                <div>
                  <p className="text-gray-600">Tanggal Pinjam</p>
                  <p className="font-semibold text-gray-900">{formatDate(book.borrowDate)}</p>
                </div>
                <div>
                  <p className="text-gray-600">Tanggal Kembali</p>
                  <p className="font-semibold text-gray-900">{formatDate(book.dueDate)}</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Nomor Induk</p>
              <p className="font-semibold text-gray-900">{book.nomorInduk}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Tanggal Terima</p>
              <p className="font-semibold text-gray-900">{formatDate(book.tanggalTerima)}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Jilid</p>
              <p className="font-semibold text-gray-900">{book.jilid}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Golongan Buku</p>
              <p className="font-semibold text-gray-900">{book.golonganBuku}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg md:col-span-2">
              <p className="text-sm text-gray-600 mb-1">Penulis/Pengarang</p>
              <p className="font-semibold text-gray-900">{book.penulis}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Penerbit</p>
              <p className="font-semibold text-gray-900">{book.penerbit}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Tempat Terbit</p>
              <p className="font-semibold text-gray-900">{book.tempatTerbit}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Tahun Terbit</p>
              <p className="font-semibold text-gray-900">{book.tahunTerbit}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Sumber</p>
              <p className="font-semibold text-gray-900">{book.sumber}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg md:col-span-2">
              <p className="text-sm text-gray-600 mb-1">Keterangan</p>
              <p className="font-semibold text-gray-900">{book.keterangan}</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 rounded-b-2xl">
          <button onClick={onClose} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
