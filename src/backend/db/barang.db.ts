import { db } from './client';
import type { BarangDetail, BarangInput, BarangListItem, BarangStats } from '../models/barang';

type BarangListParams = {
  search?: string;
  kategoriId?: string;
  limit: number;
  offset: number;
};

type CountParams = {
  search?: string;
  kategoriId?: string;
};

export async function listBarangQuery({ search, kategoriId, limit, offset }: BarangListParams): Promise<BarangListItem[]> {
  let query = `
    SELECT b.*, k.nama as nama_kategori
    FROM barang b
    LEFT JOIN kategori k ON b.kategori_id = k.id
    WHERE 1=1
  `;
  const params: Array<string | number> = [];
  let paramCount = 1;

  if (search) {
    query += ` AND b.nama ILIKE $${paramCount++}`;
    params.push(`%${search}%`);
  }

  if (kategoriId) {
    query += ` AND b.kategori_id = $${paramCount++}`;
    params.push(kategoriId);
  }

  query += ' ORDER BY b.id DESC';
  query += ` LIMIT $${paramCount++} OFFSET $${paramCount++}`;
  params.push(limit, offset);

  return db.all(query, params);
}

export async function countBarangFilteredQuery({ search, kategoriId }: CountParams): Promise<number> {
  const countQuery = `
    SELECT COUNT(*) as count
    FROM barang b
    LEFT JOIN kategori k ON b.kategori_id = k.id
    WHERE 1=1
    ${search ? `AND b.nama ILIKE $1` : ''}
    ${kategoriId ? `AND b.kategori_id = $${search ? 2 : 1}` : ''}
  `;
  const countParams: Array<string | number> = [];
  if (search) countParams.push(`%${search}%`);
  if (kategoriId) countParams.push(kategoriId);
  const result = await db.get(countQuery, countParams);
  return Number(result?.count || 0);
}

export async function getBarangByIdQuery(id: string): Promise<BarangDetail | null> {
  return db.get(
    `
      SELECT b.*, k.nama as nama_kategori
      FROM barang b
      LEFT JOIN kategori k ON b.kategori_id = k.id
      WHERE b.id = $1
    `,
    [id]
  );
}

export async function getBarangStatsQuery(): Promise<BarangStats> {
  const [stokMenipis, stokHabis, totalBarang] = await Promise.all([
    db.get('SELECT COUNT(*) as count FROM barang WHERE stok > 0 AND stok < 20'),
    // db.get('SELECT COUNT(*) as count FROM barang WHERE stok > 0 AND stok < stok_minimum'),
    db.get('SELECT COUNT(*) as count FROM barang WHERE stok = 0'),
    //  db.get('SELECT COUNT(*) as count FROM barang WHERE stok > 0 AND stok <= stok_minimum'),
    db.get('SELECT COUNT(*) as count FROM barang'),
  ]);

  return {
    stokMenipis: Number(stokMenipis?.count || 0),
    stokHabis: Number(stokHabis?.count || 0),
    totalBarang: Number(totalBarang?.count || 0),
  };
}

export async function createBarangQuery(data: BarangInput): Promise<void> {
  await db.run(
    'INSERT INTO barang (nama, kategori_id, stok, stok_minimum, satuan, harga_jual, harga_beli, berat, lokasi_simpan, deskripsi, foto) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)',
    [
      data.nama,
      data.kategori_id,
      data.stok,
      data.stok_minimum,
      data.satuan,
      data.harga_jual,
      data.harga_beli,
      data.berat,
      data.lokasi_simpan,
      data.deskripsi,
      data.foto,
    ]
  );
}

export async function updateBarangQuery(id: string, data: BarangInput): Promise<void> {
  await db.run(
    'UPDATE barang SET nama=$1, kategori_id=$2, stok=$3, stok_minimum=$4, satuan=$5, harga_jual=$6, harga_beli=$7, berat=$8, lokasi_simpan=$9, deskripsi=$10 WHERE id=$11',
    [
      data.nama,
      data.kategori_id,
      data.stok,
      data.stok_minimum,
      data.satuan,
      data.harga_jual,
      data.harga_beli,
      data.berat,
      data.lokasi_simpan,
      data.deskripsi,
      id,
    ]
  );
}

export async function updateBarangWithFotoQuery(id: string, data: BarangInput): Promise<void> {
  await db.run(
    'UPDATE barang SET nama=$1, kategori_id=$2, stok=$3, stok_minimum=$4, satuan=$5, harga_jual=$6, harga_beli=$7, berat=$8, lokasi_simpan=$9, deskripsi=$10, foto=$11 WHERE id=$12',
    [
      data.nama,
      data.kategori_id,
      data.stok,
      data.stok_minimum,
      data.satuan,
      data.harga_jual,
      data.harga_beli,
      data.berat,
      data.lokasi_simpan,
      data.deskripsi,
      data.foto,
      id,
    ]
  );
}

export async function deleteBarangByIdQuery(id: number): Promise<void> {
  await db.run('DELETE FROM barang WHERE id = $1', [id]);
}