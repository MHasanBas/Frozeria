'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ id, action, type, name }: { id: number, action: (id: number) => Promise<void>, type: string, name?: string }) {
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setIsDeleting(true);
    await action(id);
    setShowModal(false);
    setIsDeleting(false);
    router.refresh();
  };

  return (
    <>
      <button 
        onClick={() => setShowModal(true)}
        className="px-3 py-1 text-xs font-semibold border border-red-100 text-red-600 rounded bg-red-50 hover:bg-red-100 transition-all"
      >
        Hapus
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-4">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Hapus {type}?</h3>
              <p className="mt-3 text-sm text-gray-500">
                Data {name ? `"${name}"` : type} akan dihapus secara permanen dari sistem.
              </p>
              <p className="text-sm text-gray-500">Tindakan ini tidak dapat dibatalkan.</p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="min-w-[110px] rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                disabled={isDeleting}
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                className="min-w-[110px] rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
                disabled={isDeleting}
              >
                {isDeleting ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
