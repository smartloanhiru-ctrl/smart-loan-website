import React, { useState } from 'react';
import { AlertTriangle, Image as ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';
import { uploadImageSmart } from '../../lib/supabase';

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
  folder?: string;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  imageUrl,
  onUpload,
  onDelete,
  emptyHint = 'No image uploaded yet',
  folder = 'uploads',
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [warning, setWarning] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setWarning('');
    setIsUploading(true);
    try {
      const { url, warning: uploadWarning } = await uploadImageSmart(file, folder);
      onUpload(url);
      if (uploadWarning) setWarning(uploadWarning);
    } catch {
      setWarning('Could not read or upload this image. Please try a different file.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-700">{label}</span>
        <div className="flex items-center gap-2">
          <label
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition ${
              isUploading ? 'cursor-not-allowed bg-slate-400' : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {isUploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            <span>{isUploading ? 'Uploading…' : imageUrl ? 'Replace Photo' : 'Upload Photo'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
              disabled={isUploading}
            />
          </label>
          {imageUrl && (
            <button
              type="button"
              onClick={() => {
                setWarning('');
                onDelete();
              }}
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

      {warning && (
        <div className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-[11px] font-semibold text-amber-800">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{warning}</span>
        </div>
      )}
    </div>
  );
};
