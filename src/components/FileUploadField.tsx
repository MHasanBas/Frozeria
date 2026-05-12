'use client';

import { useState } from 'react';

type FileUploadFieldProps = {
  id: string;
  name: string;
  label: string;
  helper?: string;
  buttonText?: string;
  accept?: string;
};

export default function FileUploadField({
  id,
  name,
  label,
  helper,
  buttonText = 'Pilih Foto',
  accept = 'image/*',
}: FileUploadFieldProps) {
  const [fileName, setFileName] = useState<string>('Belum ada file dipilih');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="mt-2 flex flex-col md:flex-row md:items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-6">
        <div className="flex-1 text-sm text-gray-500">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl border border-gray-200 bg-white flex items-center justify-center overflow-hidden">
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                <span className="text-[10px] text-gray-400">No Img</span>
              )}
            </div>
            <div>
              <p className="font-medium text-gray-700">{fileName}</p>
              {helper ? <p className="text-xs text-gray-400 mt-1">{helper}</p> : null}
            </div>
          </div>
        </div>
        <label className="inline-flex items-center px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium cursor-pointer hover:bg-blue-700">
          {buttonText}
          <input
            type="file"
            name={name}
            id={id}
            accept={accept}
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) {
                setFileName('Belum ada file dipilih');
                setPreviewUrl(null);
                return;
              }
              setFileName(file.name);
              if (!file.type.startsWith('image/')) {
                setPreviewUrl(null);
                return;
              }
              const reader = new FileReader();
              reader.onloadend = () => {
                setPreviewUrl(typeof reader.result === 'string' ? reader.result : null);
              };
              reader.readAsDataURL(file);
            }}
          />
        </label>
      </div>
    </div>
  );
}
