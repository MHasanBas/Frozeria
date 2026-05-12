import fs from 'fs';
import path from 'path';
import type { BarangDetail, BarangInput, BarangListItem, BarangStats } from '../models/barang';
import {
  countBarangFilteredQuery,
  createBarangQuery,
  deleteBarangByIdQuery,
  getBarangByIdQuery,
  getBarangStatsQuery,
  listBarangQuery,
  updateBarangQuery,
  updateBarangWithFotoQuery,
} from '../db/barang.db';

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

export async function listBarang({ search, kategoriId, limit, offset }: BarangListParams): Promise<BarangListItem[]> {
  return listBarangQuery({ search, kategoriId, limit, offset });
}

export async function countBarangFiltered({ search, kategoriId }: CountParams): Promise<number> {
  return countBarangFilteredQuery({ search, kategoriId });
}

export async function getBarangById(id: string): Promise<BarangDetail | null> {
  return getBarangByIdQuery(id);
}

export async function getBarangStats(): Promise<BarangStats> {
  return getBarangStatsQuery();
}

export async function createBarang(data: BarangInput): Promise<void> {
  return createBarangQuery(data);
}

export async function updateBarang(id: string, data: BarangInput): Promise<void> {
  return updateBarangQuery(id, data);
}

export async function updateBarangWithFoto(id: string, data: BarangInput): Promise<void> {
  // Ambil data lama untuk menghapus foto lama jika ada
  const oldBarang = await getBarangByIdQuery(id);
  
  if (oldBarang && oldBarang.foto && oldBarang.foto !== data.foto) {
    // Hilangkan prefix /uploads/ untuk mendapatkan nama file asli
    const filename = oldBarang.foto.replace(/^\/uploads\//, '');
    const oldFilePath = path.join(process.cwd(), 'public', 'uploads', filename);
    try {
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    } catch (err) {
      console.error('Gagal menghapus foto lama:', err);
    }
  }

  return updateBarangWithFotoQuery(id, data);
}

export async function deleteBarangById(id: number): Promise<void> {
  // Ambil data barang untuk mendapatkan nama file fotonya
  const barang = await getBarangByIdQuery(id.toString());
  
  if (barang && barang.foto) {
    // Hilangkan prefix /uploads/ untuk mendapatkan nama file asli
    const filename = barang.foto.replace(/^\/uploads\//, '');
    const filePath = path.join(process.cwd(), 'public', 'uploads', filename);
    
    // Hapus file jika ada
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (err) {
      console.error('Gagal menghapus file gambar:', err);
    }
  }

  return deleteBarangByIdQuery(id);
}