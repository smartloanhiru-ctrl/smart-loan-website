import React from 'react';
import { Image as ImageIcon, Trash2, Upload } from 'lucide-react';

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

interface ImageUploadFieldProps {
  label: string;
  imageUrl: string;
  onUpload: (dataUrl: string) => void;
  onDelete: () => void;
  emptyHint?: string;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  imageUrl,
  onUpload,
  onDelete,
  emptyHint = 'No image uploaded yet',
}) => {
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    onUpload(dataUrl);
    e.target.value = '';
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-700">{label}</span>
        <div className="flex items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800">
            <Upload className="h-3.5 w-3.5" />
            <span>{imageUrl ? 'Replace Photo' : 'Upload Photo'}</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </label>
          {imageUrl && (
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </button>
          )}
        </div>
      </div>

      {imageUrl ? (
        <div className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5">
          <img
            src={imageUrl}
            alt={label}
            className="max-h-40 w-full rounded object-contain"
          />
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-4 text-xs text-slate-400">
          <ImageIcon className="h-4 w-4 shrink-0" />
          <span>{emptyHint}</span>
        </div>
      )}
    </div>
  );
};
