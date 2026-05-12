import { getBarangById, listBarang } from '../services/barang.service';
import { listKategoriOptions } from '../services/kategori.service';

export async function getBarangDetail(id: string) {
  return getBarangById(id);
}

export async function getBarangFormOptions() {
  return listKategoriOptions();
}

export async function getBarangEditData(id: string) {
  const [barang, kategori] = await Promise.all([
    getBarangById(id),
    listKategoriOptions(),
  ]);

  return { barang, kategori };
}

export async function getBarangDashboardSlice(options: {
  search?: string;
  kategoriId?: string;
  limit: number;
  offset: number;
}) {
  return listBarang(options);
}