export type Kategori = {
  id: number;
  nama: string;
  deskripsi?: string | null;
  created_at?: string | null;
};

export type KategoriListItem = Kategori & {
  jumlah_barang: number;
};