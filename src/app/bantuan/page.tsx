import Link from 'next/link';

export default function Bantuan() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-3xl font-semibold text-gray-900 mb-6">Panduan Penggunaan Sistem</h2>
        
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <section>
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Cara menambah barang baru</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Buka halaman <strong>Dashboard</strong>, klik tombol <strong>+ Tambah Barang</strong> di kanan atas.</li>
              <li>Unggah foto barang (opsional), lalu isi formulir: nama, kategori, satuan, jumlah stok, harga, dan lainnya.</li>
              <li>Klik <strong>Simpan Barang</strong>. Barang akan muncul di daftar dashboard.</li>
            </ol>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Cara update stok barang masuk</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Temukan barang di dashboard menggunakan kolom pencarian atau filter kategori.</li>
              <li>Klik tombol <strong>Edit</strong> pada baris barang tersebut.</li>
              <li>Ubah nilai <strong>Jumlah stok</strong> sesuai kondisi saat ini, lalu klik <strong>Simpan Barang</strong>.</li>
            </ol>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Cara mengelola kategori</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Buka halaman <Link href="/kategori" className="text-blue-600 hover:underline">Kategori</Link> dari navigasi atas.</li>
              <li>Tambah, edit, atau hapus kategori sesuai kebutuhan toko.</li>
              <li>Menghapus kategori tidak akan menghapus barang - barang akan menjadi tidak berkategori.</li>
            </ol>
          </section>

          <div className="rounded-2xl bg-slate-50 border border-slate-100 px-6 py-4 text-sm text-slate-600">
            <strong>Info:</strong> Satuan barang diisi bebas sesuai kebutuhan - misalnya: <strong>pcs</strong>, <strong>pack</strong>, <strong>box</strong>, <strong>kg</strong>, <strong>liter</strong>, dan lain-lain.
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
        <h3 className="text-lg font-semibold text-blue-800 mb-4">Informasi Developer</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <p><span className="font-medium inline-block w-24">Nama</span>: M. Hasan Basri</p>
            <p><span className="font-medium inline-block w-24">NIM</span>: 2241760139</p>
            <p><span className="font-medium inline-block w-24">Kelas</span>: SIB-4A</p>
          </div>
          <div>
            <p><span className="font-medium inline-block w-24">Alamat</span>: Jl. Soekarno Hatta No. 9, Malang</p>
            <p><span className="font-medium inline-block w-24">No. Telp</span>: 089525478110</p>
            <p><span className="font-medium inline-block w-24">Email</span>: 2241760139@student.polinema.ac.id</p>
          </div>
        </div>
      </div>
    </div>
  );
}
