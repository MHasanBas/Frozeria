import { countKategori, getKategoriById, listKategori } from '../services/kategori.service';

export async function getKategoriListData(search?: string) {
  const [kategori, totalKategori] = await Promise.all([
    listKategori({ search }),
    countKategori(),
  ]);

  return { kategori, totalKategori };
}

export async function getKategoriDetail(id: string) {
  return getKategoriById(id);
}