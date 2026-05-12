'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createBarang, deleteBarangById, updateBarang, updateBarangWithFoto } from './services/barang.service';
import { deleteKategoriById, saveKategori as persistKategori } from './services/kategori.service';
import { saveUploadFile } from './services/fileUpload.service';
import type { BarangInput } from './models/barang';

export async function deleteBarang(id: number) {
  await deleteBarangById(id);
  revalidatePath('/');
}

export async function deleteKategori(id: number) {
  await deleteKategoriById(id);
  revalidatePath('/kategori');
}

export async function saveKategori(formData: FormData) {
  const id = formData.get('id') as string;
  const nama = formData.get('nama') as string;
  const deskripsi = (formData.get('deskripsi') as string) || null;

  try {
    await persistKategori({ id, nama, deskripsi });
  } catch (error: any) {
    if (error.digest?.startsWith('NEXT_REDIRECT')) {
      throw error;
    }
    // For now, we'll just redirect with an error message in query param if it's a duplicate
    const message = encodeURIComponent(error.message || 'Gagal menyimpan kategori');
    redirect(`/kategori?error=${message}`);
  }

  revalidatePath('/kategori');
  redirect('/kategori');
}

export async function saveBarang(formData: FormData) {
  const id = formData.get('id') as string | null;

  const parseNumber = (value: FormDataEntryValue | null): number | null => {
    if (value === null || value === '') return null;
    const parsed = Number(value);
    return Number.isNaN(parsed) ? null : parsed;
  };

  const toString = (value: FormDataEntryValue | null): string | null => {
    if (value === null || value === '') return null;
    return String(value);
  };

  const payload: BarangInput = {
    nama: String(formData.get('nama') || ''),
    kategori_id: parseNumber(formData.get('kategori_id')),
    stok: Number(formData.get('stok') || 0),
    stok_minimum: Math.max(0, parseNumber(formData.get('stok_minimum')) || 0),
    satuan: toString(formData.get('satuan')),
    harga_jual: parseNumber(formData.get('harga_jual')),
    harga_beli: parseNumber(formData.get('harga_beli')),
    berat: toString(formData.get('berat')),
    lokasi_simpan: toString(formData.get('lokasi_simpan')),
    deskripsi: toString(formData.get('deskripsi')),
    foto: null,
  };

  const fotoFile = formData.get('foto') as File | null;
  const fotoFilename = await saveUploadFile(fotoFile);

  if (id) {
    if (fotoFilename) {
      await updateBarangWithFoto(id, { ...payload, foto: fotoFilename });
    } else {
      await updateBarang(id, payload);
    }
  } else {
    await createBarang({ ...payload, foto: fotoFilename });
  }

  revalidatePath('/');
  redirect('/');
}