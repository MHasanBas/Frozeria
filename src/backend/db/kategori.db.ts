import { db } from './client';
import type { Kategori, KategoriListItem } from '../models/kategori';

type KategoriListParams = {
  search?: string;
};

export async function listKategoriQuery({ search }: KategoriListParams): Promise<KategoriListItem[]> {
  return db.all(
    `
      SELECT k.*, COUNT(b.id) as jumlah_barang
      FROM kategori k
      LEFT JOIN barang b ON b.kategori_id = k.id
      ${search ? 'WHERE k.nama ILIKE $1' : ''}
      GROUP BY k.id
      ORDER BY k.nama ASC
    `,
    search ? [`%${search}%`] : []
  );
}

export async function listKategoriOptionsQuery(): Promise<Kategori[]> {
  return db.all('SELECT * FROM kategori ORDER BY nama ASC');
}

export async function countKategoriQuery(): Promise<number> {
  const result = await db.get('SELECT COUNT(*) as count FROM kategori');
  return Number(result?.count || 0);
}

export async function getKategoriByIdQuery(id: string): Promise<Kategori | null> {
  return db.get('SELECT * FROM kategori WHERE id = $1', [id]);
}

export async function getKategoriByNameQuery(nama: string): Promise<Kategori | null> {
  return db.get('SELECT * FROM kategori WHERE LOWER(nama) = LOWER($1)', [nama]);
}

export async function insertKategoriQuery(data: { nama: string; deskripsi: string | null }): Promise<void> {
  await db.run('INSERT INTO kategori (nama, deskripsi) VALUES ($1, $2)', [data.nama, data.deskripsi]);
}

export async function updateKategoriQuery(data: { id: string; nama: string; deskripsi: string | null }): Promise<void> {
  await db.run('UPDATE kategori SET nama = $1, deskripsi = $2 WHERE id = $3', [data.nama, data.deskripsi, data.id]);
}

export async function deleteKategoriByIdQuery(id: number): Promise<void> {
  await db.run('DELETE FROM kategori WHERE id = $1', [id]);
}