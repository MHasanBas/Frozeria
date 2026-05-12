import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { saveBarang } from '../../../actions';
import FileUploadField from '@/components/FileUploadField';
import { getBarangEditData } from '@/backend/controllers/barangController';

export default async function EditBarang(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { barang, kategori } = await getBarangEditData(params.id);

  if (!barang) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Edit Data Barang</h2>
          <p className="text-sm text-gray-500 mt-1">Perbarui informasi dan stok untuk produk ini.</p>
        </div>
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
        <form action={saveBarang}>
          <input type="hidden" name="id" value={barang.id} />

          <div className="p-6 md:p-8 space-y-8">
            <div className="space-y-6">
              <h3 className="text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2">
                Informasi Dasar
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Foto Saat Ini</label>
                  <div className="flex items-center gap-4">
                    {barang.foto ? (
                      <div className="relative h-24 w-24 rounded-md border border-gray-200 overflow-hidden bg-gray-50">
                        <Image src={`/uploads/${barang.foto}`} alt="Current" fill className="object-cover" sizes="96px" />
                      </div>
                    ) : (
                      <div className="h-24 w-24 rounded-md bg-gray-50 border border-gray-200 flex items-center justify-center text-xs text-gray-400 font-medium">No Image</div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <FileUploadField
                    id="foto"
                    name="foto"
                    label="Ganti Foto (Opsional)"
                    helper="Format JPG/PNG, maksimal 2 MB."
                    buttonText="Pilih Foto Baru"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="nama" className="block text-sm font-medium text-gray-700 mb-1">Nama Barang <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="nama"
                    id="nama"
                    defaultValue={barang.nama}
                    required
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="kategori_id" className="block text-sm font-medium text-gray-700 mb-1">Kategori <span className="text-red-500">*</span></label>
                  <select
                    name="kategori_id"
                    id="kategori_id"
                    defaultValue={barang.kategori_id || ''}
                    required
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
                  >
                    <option value="">Pilih Kategori</option>
                    {kategori.map((k) => (
                      <option key={k.id} value={k.id}>{k.nama}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="satuan" className="block text-sm font-medium text-gray-700 mb-1">Satuan Unit <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="satuan"
                    id="satuan"
                    required
                    defaultValue={barang.satuan || ''}
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2">
                Stok & Harga
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="stok" className="block text-sm font-medium text-gray-700 mb-1">Jumlah Stok Saat Ini <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    name="stok"
                    id="stok"
                    min="0"
                    defaultValue={barang.stok}
                    required
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="stok_minimum" className="block text-sm font-medium text-gray-700 mb-1">Batas Stok Minimum</label>
                  <input
                    type="number"
                    name="stok_minimum"
                    id="stok_minimum"
                    min="0"
                    defaultValue={barang.stok_minimum || 0}
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="harga_jual" className="block text-sm font-medium text-gray-700 mb-1">Harga Jual</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">Rp</span>
                    <input
                      type="number"
                      name="harga_jual"
                      id="harga_jual"
                      min="0"
                      defaultValue={barang.harga_jual || ''}
                      className="w-full border border-gray-300 rounded-md shadow-sm py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="harga_beli" className="block text-sm font-medium text-gray-700 mb-1">Harga Beli / Modal</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">Rp</span>
                    <input
                      type="number"
                      name="harga_beli"
                      id="harga_beli"
                      min="0"
                      defaultValue={barang.harga_beli || ''}
                      className="w-full border border-gray-300 rounded-md shadow-sm py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2">
                Detail Lainnya
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="berat" className="block text-sm font-medium text-gray-700 mb-1">Berat / Ukuran</label>
                  <input
                    type="text"
                    name="berat"
                    id="berat"
                    defaultValue={barang.berat || ''}
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="lokasi_simpan" className="block text-sm font-medium text-gray-700 mb-1">Lokasi Penyimpanan</label>
                  <input
                    type="text"
                    name="lokasi_simpan"
                    id="lokasi_simpan"
                    defaultValue={barang.lokasi_simpan || ''}
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="deskripsi" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Produk</label>
                  <textarea
                    name="deskripsi"
                    id="deskripsi"
                    rows={4}
                    defaultValue={barang.deskripsi || ''}
                    className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
            <Link
              href="/"
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition-colors"
            >
              Batal
            </Link>
            <button
              type="submit"
              className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
