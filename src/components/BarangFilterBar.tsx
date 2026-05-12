'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { Kategori } from '@/backend/models/kategori';

type BarangFilterBarProps = {
  kategori: Kategori[];
  initialSearch: string;
  initialKategori: string;
};

export default function BarangFilterBar({ kategori, initialSearch, initialKategori }: BarangFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(initialSearch);
  const [kategoriId, setKategoriId] = useState(initialKategori);
  const debounceRef = useRef<number | null>(null);

  const buildQuery = useMemo(() => {
    return (nextSearch: string, nextKategori: string) => {
      const params = new URLSearchParams();
      if (nextSearch.trim()) params.set('search', nextSearch.trim());
      if (nextKategori) params.set('kategori', nextKategori);
      params.set('page', '1');
      return params.toString();
    };
  }, []);

  useEffect(() => {
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }
    debounceRef.current = window.setTimeout(() => {
      const query = buildQuery(search, kategoriId);
      router.replace(query ? `${pathname}?${query}` : pathname);
    }, 400);

    return () => {
      if (debounceRef.current) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, [buildQuery, kategoriId, pathname, router, search]);

  return (
    <div className="flex flex-col gap-2 w-full md:w-auto md:flex-row">
      <select
        name="kategori"
        value={kategoriId}
        onChange={(event) => setKategoriId(event.target.value)}
        className="border border-gray-200 rounded-full px-4 py-2 text-sm bg-gray-50 flex-1 md:w-48"
      >
        <option value="">Semua kategori</option>
        {kategori.map((k) => (
          <option key={k.id} value={String(k.id)}>{k.nama}</option>
        ))}
      </select>
      <input
        type="text"
        name="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Cari nama barang..."
        className="border border-gray-200 rounded-full px-4 py-2 text-sm bg-gray-50 flex-1 md:w-64"
      />
      <button
        type="button"
        onClick={() => {
          const query = buildQuery(search, kategoriId);
          router.replace(query ? `${pathname}?${query}` : pathname);
        }}
        className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition"
      >
        Cari
      </button>
    </div>
  );
}
