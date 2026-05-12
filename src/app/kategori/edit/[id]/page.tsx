import Link from 'next/link';
import { notFound } from 'next/navigation';
import { saveKategori } from '../../../actions';
import { getKategoriDetail } from '@/backend/controllers/kategoriController';

export default async function EditKategori(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const kategori = await getKategoriDetail(params.id);
  
  if (!kategori) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-gray-500">Perbarui data kategori</p>
          <h2 className="text-2xl font-semibold text-gray-800">Edit Kategori</h2>
        </div>
        <Link href="/kategori" className="text-gray-500 hover:text-gray-700">&larr; Kembali</Link>
      </div>
      
      <div className="bg-white p-8 rounded-2xl shadow-sm border">
        <form action={saveKategori} className="space-y-6">
          <input type="hidden" name="id" value={kategori.id} />
          
          <div>
            <label htmlFor="nama" className="block text-sm font-medium text-gray-700">Nama Kategori *</label>
            <input 
              type="text" 
              name="nama" 
              id="nama" 
              defaultValue={kategori.nama}
              required
              className="mt-1 block w-full border border-gray-300 rounded-xl shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" 
            />
          </div>

          <div>
            <label htmlFor="deskripsi" className="block text-sm font-medium text-gray-700">Deskripsi</label>
            <textarea
              name="deskripsi"
              id="deskripsi"
              rows={3}
              defaultValue={kategori.deskripsi || ''}
              placeholder="Produk berbahan dasar ayam beku..."
              className="mt-1 block w-full border border-gray-300 rounded-xl shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Link href="/kategori" className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-full shadow-sm text-sm font-medium hover:bg-gray-50 focus:outline-none">
              Batal
            </Link>
            <button type="submit" className="bg-blue-600 border border-transparent text-white px-4 py-2 rounded-full shadow-sm text-sm font-medium hover:bg-blue-700 focus:outline-none">
              Simpan Kategori
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
