-- Hapus tabel jika sudah ada (Opsional)
-- DROP TABLE IF EXISTS barang;
-- DROP TABLE IF EXISTS kategori;

-- Buat tabel kategori
CREATE TABLE kategori (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(255) NOT NULL UNIQUE,
    deskripsi TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Buat tabel barang
CREATE TABLE barang (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    kategori_id INTEGER,
    stok INTEGER NOT NULL DEFAULT 0,
    stok_minimum INTEGER DEFAULT 0,
    satuan VARCHAR(50),
    harga_jual INTEGER,
    harga_beli INTEGER,
    berat VARCHAR(100),
    lokasi_simpan VARCHAR(255),
    foto TEXT,
    deskripsi TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Contoh data awal (Opsional)
INSERT INTO kategori (nama) VALUES ('Makanan Beku'), ('Daging'), ('Sayuran');
