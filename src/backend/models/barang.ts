export type BarangBase = {
  id: number;
  nama: string;
  kategori_id: number | null;
  stok: number;
  stok_minimum: number | null;
  satuan: string | null;
  harga_jual: number | null;
  harga_beli: number | null;
  berat: string | null;
  lokasi_simpan: string | null;
  foto: string | null;
  deskripsi: string | null;
  created_at?: string | null;
};

export type BarangListItem = BarangBase & {
  nama_kategori?: string | null;
};

export type BarangDetail = BarangBase & {
  nama_kategori?: string | null;
};

export type BarangInput = Omit<BarangBase, 'id' | 'created_at'>;

export type BarangStats = {
  stokMenipis: number;
  stokHabis: number;
  totalBarang: number;
};