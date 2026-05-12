import type { Kategori, KategoriListItem } from '../models/kategori';
import {
  countKategoriQuery,
  deleteKategoriByIdQuery,
  getKategoriByIdQuery,
  getKategoriByNameQuery,
  insertKategoriQuery,
  listKategoriOptionsQuery,
  listKategoriQuery,
  updateKategoriQuery,
} from '../db/kategori.db';

type KategoriListParams = {
  search?: string;
};

export async function listKategori({ search }: KategoriListParams): Promise<KategoriListItem[]> {
  const rows = await listKategoriQuery({ search });

  return rows.map((row: KategoriListItem) => ({
    ...row,
    jumlah_barang: Number(row.jumlah_barang || 0),
  }));
}

export async function listKategoriOptions(): Promise<Kategori[]> {
  return listKategoriOptionsQuery();
}

export async function countKategori(): Promise<number> {
  return countKategoriQuery();
}

export async function getKategoriById(id: string): Promise<Kategori | null> {
  return getKategoriByIdQuery(id);
}

export async function saveKategori(data: { id?: string; nama: string; deskripsi: string | null }): Promise<void> {
  if (data.id) {
    const existing = await getKategoriByNameQuery(data.nama);
    if (existing && existing.id.toString() !== data.id.toString()) {
      throw new Error(`Kategori dengan nama "${data.nama}" sudah ada.`);
    }
    await updateKategoriQuery({ id: data.id, nama: data.nama, deskripsi: data.deskripsi });
    return;
  }

  const existing = await getKategoriByNameQuery(data.nama);
  if (existing) {
    throw new Error(`Kategori dengan nama "${data.nama}" sudah ada.`);
  }

  await insertKategoriQuery({ nama: data.nama, deskripsi: data.deskripsi });
}

export async function deleteKategoriById(id: number): Promise<void> {
  return deleteKategoriByIdQuery(id);
}