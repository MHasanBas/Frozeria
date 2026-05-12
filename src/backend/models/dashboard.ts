import type { BarangListItem, BarangStats } from './barang';
import type { Kategori } from './kategori';

export type DashboardData = {
  barang: BarangListItem[];
  totalFiltered: number;
  totalPages: number;
  page: number;
  limit: number;
  kategoriOptions: Kategori[];
  stats: BarangStats;
};