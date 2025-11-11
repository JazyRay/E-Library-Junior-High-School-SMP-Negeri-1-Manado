'use client';

import { useState } from 'react';
import BorrowedBookCard from '@/components/BorrowedBookCard';
import BookDetailModal from '@/components/BookDetailModal';
import { borrowedBooks } from '@/data/mockData';
import { BorrowedBook } from '@/types/book';

export default function BorrowedPage() {
  const [selectedBook, setSelectedBook] = useState<BorrowedBook | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('Semua');

  const statusOptions = ['Semua', 'Sedang Dipinjam', 'Terlambat'];

  const filteredBooks = borrowedBooks.filter((book) => {
    if (filterStatus === 'Semua') return true;
    if (filterStatus === 'Sedang Dipinjam') return book.status === 'dipinjam';
    if (filterStatus === 'Terlambat') return book.status === 'terlambat';
    return true;
  });

  const handleViewDetail = (book: BorrowedBook) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const dipinjamCount = borrowedBooks.filter((b) => b.status === 'dipinjam').length;
  const terlambatCount = borrowedBooks.filter((b) => b.status === 'terlambat').length;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Buku yang
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 pb-2">Sedang Dipinjam</span>
        </h1>
        <p className="text-gray-600 text-lg">Pantau status peminjaman buku perpustakaan</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Dipinjam</p>
              <p className="text-3xl font-bold text-gray-800">{borrowedBooks.length}</p>
            </div>
            <div className="bg-blue-100 rounded-full p-3">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Sedang Dipinjam</p>
              <p className="text-3xl font-bold text-gray-800">{dipinjamCount}</p>
            </div>
            <div className="bg-green-100 rounded-full p-3">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Terlambat</p>
              <p className="text-3xl font-bold text-gray-800">{terlambatCount}</p>
            </div>
            <div className="bg-red-100 rounded-full p-3">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">Filter Status:</span>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {statusOptions.map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 ${
                  filterStatus === status ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Books List */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Daftar Peminjaman
          <span className="text-blue-600"> ({filteredBooks.length})</span>
        </h2>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <BorrowedBookCard key={book.id} book={book} onViewDetail={handleViewDetail} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada peminjaman</h3>
          <p className="text-gray-500">Belum ada buku yang dipinjam dengan status ini</p>
        </div>
      )}

      {/* Modal */}
      <BookDetailModal book={selectedBook} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
