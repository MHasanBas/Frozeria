import type { DashboardData } from '../models/dashboard';
import { countBarangFiltered, getBarangStats, listBarang } from '../services/barang.service';
import { listKategoriOptions } from '../services/kategori.service';

export async function getDashboardData(options: {
  search?: string;
  kategoriId?: string;
  page: number;
  limit: number;
}): Promise<DashboardData> {
  const { search, kategoriId, page, limit } = options;
  const offset = (page - 1) * limit;

  const [barang, totalFiltered, stats, kategoriOptions] = await Promise.all([
    listBarang({ search, kategoriId, limit, offset }),
    countBarangFiltered({ search, kategoriId }),
    getBarangStats(),
    listKategoriOptions(),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));

  return {
    barang,
    totalFiltered,
    totalPages,
    page,
    limit,
    kategoriOptions,
    stats,
  };
}