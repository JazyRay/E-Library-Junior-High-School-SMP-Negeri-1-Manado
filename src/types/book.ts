// Type definitions untuk data buku
export interface Book {
  id: string;
  tanggalTerima: string;
  nomorInduk: string;
  judulBuku: string;
  jilid: string;
  golonganBuku: string;
  penulis: string;
  penerbit: string;
  tempatTerbit: string;
  tahunTerbit: string;
  sumber: string;
  keterangan: string;
  coverUrl?: string;
}

export interface BorrowedBook extends Book {
  borrowedBy: string;
  borrowDate: string;
  dueDate: string;
  status: 'dipinjam' | 'terlambat' | 'dikembalikan';
}
