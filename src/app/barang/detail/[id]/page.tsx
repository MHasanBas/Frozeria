import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import DeleteButton from '@/components/DeleteButton';
import { deleteBarang } from '../../../actions';
import { getBarangDetail } from '@/backend/controllers/barangController';

export default async function DetailBarang(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const barang = await getBarangDetail(params.id);

  if (!barang) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
          &larr; Kembali
        </Link>
        <div className="flex items-center gap-3">
          <Link href={`/barang/edit/${barang.id}`} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm font-medium">
            Edit Barang
          </Link>
          <div className="border border-red-200 rounded-full px-4 py-2 bg-red-50 hover:bg-red-100 text-sm font-medium">
            <DeleteButton id={barang.id} action={deleteBarang} type="barang" name={barang.nama} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden grid grid-cols-1 lg:grid-cols-5">
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-50 to-blue-50 p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r">
          {barang.foto ? (
            <Image src={barang.foto.startsWith('/') ? barang.foto : `/uploads/${barang.foto}`} alt={barang.nama} width={320} height={320} className="max-w-full max-h-80 object-contain rounded-2xl" />
          ) : (
            <div className="text-gray-400 text-center py-20">
              <svg className="w-20 h-20 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              Tidak ada foto
            </div>
          )}
        </div>

        <div className="lg:col-span-3 p-8 space-y-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-gray-900">{barang.nama}</h2>
              <span className="inline-flex bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium mt-2">
                {barang.nama_kategori || 'Tanpa Kategori'}
              </span>
            </div>
            <div className="px-4 py-3 rounded-2xl text-center shadow-sm border bg-gray-50 border-gray-200 text-gray-900">
              <div className="text-xs uppercase tracking-wider font-semibold opacity-80">Stok</div>
              <div className="text-2xl font-bold">{barang.stok}</div>
              <div className="text-xs mt-1">Min: {barang.stok_minimum || 0}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">Jumlah Stok</p>
              <p className="text-lg font-semibold text-gray-900">{barang.stok}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">Stok Minimum</p>
              <p className="text-lg font-semibold text-gray-900">{barang.stok_minimum || 0}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">Harga Jual</p>
              <p className="text-lg font-semibold text-gray-900">{barang.harga_jual ? `Rp ${barang.harga_jual.toLocaleString('id-ID')}` : '-'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">Harga Beli</p>
              <p className="text-lg font-semibold text-gray-900">{barang.harga_beli ? `Rp ${barang.harga_beli.toLocaleString('id-ID')}` : '-'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">Satuan</p>
              <p className="text-lg font-semibold text-gray-900">{barang.satuan || '-'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-gray-400">Berat / Ukuran</p>
              <p className="text-lg font-semibold text-gray-900">{barang.berat || '-'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 md:col-span-2">
              <p className="text-xs uppercase tracking-wider text-gray-400">Lokasi Simpan</p>
              <p className="text-lg font-semibold text-gray-900">{barang.lokasi_simpan || '-'}</p>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Deskripsi</h4>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {barang.deskripsi || <span className="italic text-gray-400">Tidak ada deskripsi.</span>}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
