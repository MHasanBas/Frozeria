import Link from 'next/link';
import Image from 'next/image';
import DeleteButton from '@/components/DeleteButton';
import BarangFilterBar from '@/components/BarangFilterBar';
import { deleteBarang } from './actions';
import { getDashboardData } from '@/backend/controllers/dashboardController';

export const dynamic = 'force-dynamic';

export default async function Dashboard(props: {
  searchParams: Promise<{ search?: string; kategori?: string; page?: string }>;
}) {
  // Next.js 15 mewajibkan await untuk searchParams
  const searchParams = await props.searchParams;
  const search = searchParams?.search || '';
  const kategoriId = searchParams?.kategori || '';
  const page = Math.max(1, parseInt(searchParams?.page || '1', 10) || 1);
  const limit = 10;
  const { barang, totalFiltered, totalPages, kategoriOptions, stats } = await getDashboardData({
    search,
    kategoriId,
    page,
    limit,
  });

  const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
  const getPageLink = (targetPage: number) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (kategoriId) params.set('kategori', kategoriId);
    params.set('page', String(targetPage));
    return `/?${params.toString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-sm text-gray-500 mt-1">Ringkasan stok hari ini, {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-3 py-1.5 rounded border border-gray-200 text-sm font-medium text-gray-700 shadow-sm">
            {totalFiltered} Produk
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Cards with solid, clean styling */}
        <div className="bg-white p-5 rounded-md border border-gray-200 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Total Barang</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">{stats.totalBarang}</p>
            <span className="text-sm text-gray-500">Unit</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-md border border-gray-200 shadow-sm">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Kategori</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">{kategoriOptions.length}</p>
            <span className="text-sm text-gray-500">Grup</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-md border border-gray-200 shadow-sm border-l-4 border-l-amber-500">
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Stok Menipis</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">{stats.stokMenipis}</p>
            <span className="text-sm text-gray-500">Item</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-md border border-gray-200 shadow-sm border-l-4 border-l-red-600">
          <p className="text-xs font-semibold text-red-600 uppercase tracking-wide">Stok Habis</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-3xl font-bold text-gray-900">{stats.stokHabis}</p>
            <span className="text-sm text-gray-500">Item (Kosong)</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-200 bg-gray-50 flex flex-col gap-4 sm:flex-row sm:items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">Inventaris Barang</h3>
          <BarangFilterBar
            kategori={kategoriOptions}
            initialSearch={search}
            initialKategori={kategoriId}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-200 text-xs text-gray-500 uppercase tracking-wider">
                <th className="px-4 py-3 font-semibold w-12 text-center">No</th>
                <th className="px-4 py-3 font-semibold">Produk</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold">Stok</th>
                <th className="px-4 py-3 font-semibold text-right">Harga Jual</th>
                <th className="px-4 py-3 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {barang.map((b, index) => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-center text-gray-500">
                    {(page - 1) * limit + index + 1}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 relative rounded overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0">
                        {b.foto ? (
                          <Image src={b.foto.startsWith('/') ? b.foto : `/uploads/${b.foto}`} alt={b.nama} fill className="object-cover" sizes="40px" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-[9px] text-gray-400 font-medium">No Img</div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{b.nama}</div>
                        <div className="text-xs text-gray-500 md:hidden">{b.nama_kategori}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                    {b.nama_kategori || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">
                        {b.stok}
                      </span>
                      <span className="text-gray-500 text-xs">{b.satuan || ''}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900">
                    {b.harga_jual ? rupiah.format(b.harga_jual) : '-'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end items-center gap-2">
                      <Link
                        href={`/barang/detail/${b.id}`}
                        className="px-3 py-1 text-xs font-semibold border border-gray-200 text-gray-600 rounded bg-white hover:bg-gray-50 hover:border-gray-300 transition-all"
                      >
                        Detail
                      </Link>
                      <Link
                        href={`/barang/edit/${b.id}`}
                        className="px-3 py-1 text-xs font-semibold border border-blue-100 text-blue-600 rounded bg-blue-50 hover:bg-blue-100 transition-all"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={b.id} action={deleteBarang} type="barang" name={b.nama} />
                    </div>
                  </td>
                </tr>
              ))}
              {barang.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                    Tidak ada data barang yang sesuai kriteria pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="border-t border-gray-200 p-4 bg-gray-50 flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Menampilkan Halaman {page} dari {totalPages}
            </span>
            <div className="flex gap-1">
              <Link
                href={getPageLink(Math.max(1, page - 1))}
                className={`px-3 py-1.5 text-sm font-medium border rounded-md ${page === 1
                    ? 'border-gray-200 text-gray-400 pointer-events-none bg-white'
                    : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                  }`}
              >
                Prev
              </Link>
              <Link
                href={getPageLink(Math.min(totalPages, page + 1))}
                className={`px-3 py-1.5 text-sm font-medium border rounded-md ${page === totalPages
                    ? 'border-gray-200 text-gray-400 pointer-events-none bg-white'
                    : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                  }`}
              >
                Next
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
