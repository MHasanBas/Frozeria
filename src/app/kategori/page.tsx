import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';
import { deleteKategori } from '../actions';
import { getKategoriListData } from '@/backend/controllers/kategoriController';

export const dynamic = 'force-dynamic';

export default async function Kategori(props: { searchParams: Promise<{ search?: string; error?: string }> }) {
  const searchParams = await props.searchParams;
  const search = searchParams?.search || '';
  const error = searchParams?.error || '';
  const { kategori, totalKategori } = await getKategoriListData(search);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-md flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="text-sm font-medium">{error}</span>
          </div>
          <Link href="/kategori" className="text-red-500 hover:text-red-700 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </Link>
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Manajemen Kategori</h2>
          <p className="text-sm text-gray-500 mt-1">Kelola daftar kategori dan kelompok barang.</p>
        </div>
        <Link 
          href="/kategori/tambah" 
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Tambah Kategori
        </Link>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-200 bg-gray-50 flex flex-col gap-4 sm:flex-row sm:items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">Daftar Kategori</h3>
          <form className="flex items-center w-full sm:w-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input
              type="text"
              name="search"
              defaultValue={search}
              placeholder="Cari kategori..."
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
            <button type="submit" className="sr-only">Cari</button>
          </form>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wider">
                <th className="px-5 py-3 font-semibold">Nama Kategori</th>
                <th className="px-5 py-3 font-semibold text-center w-32">Jumlah Item</th>
                <th className="px-5 py-3 font-semibold">Tgl. Dibuat</th>
                <th className="px-5 py-3 font-semibold text-center w-32">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {kategori.map((k) => (
                <tr key={k.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 font-medium text-gray-900">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                      </div>
                      {k.nama}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                      {k.jumlah_barang || 0}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-500">
                    {k.created_at ? new Date(k.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' }) : '-'}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex justify-end items-center gap-2">
                      <Link
                        href={`/kategori/edit/${k.id}`}
                        className="px-3 py-1 text-xs font-semibold border border-blue-100 text-blue-600 rounded bg-blue-50 hover:bg-blue-100 transition-all"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={k.id} action={deleteKategori} type="kategori" name={k.nama} />
                    </div>
                  </td>
                </tr>
              ))}
              {kategori.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <svg className="h-8 w-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                      <p>Tidak ada data kategori ditemukan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-gray-200 bg-gray-50 text-xs text-gray-500 font-medium">
          Total kategori aktif: {totalKategori}
        </div>
      </div>
    </div>
  );
}
