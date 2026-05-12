'use server';

import {
	deleteBarang as backendDeleteBarang,
	deleteKategori as backendDeleteKategori,
	saveBarang as backendSaveBarang,
	saveKategori as backendSaveKategori,
} from '@/backend/actions';

export async function deleteBarang(id: number) {
	return backendDeleteBarang(id);
}

export async function deleteKategori(id: number) {
	return backendDeleteKategori(id);
}

export async function saveKategori(formData: FormData) {
	return backendSaveKategori(formData);
}

export async function saveBarang(formData: FormData) {
	return backendSaveBarang(formData);
}
