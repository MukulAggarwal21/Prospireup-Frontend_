'use client';

import React, { useRef } from 'react';
import { Upload, Trash2, Building2 } from 'lucide-react';

interface LogoUploadProps {
  preview: string | null;
  onFileChange: (file: File | null, preview: string | null) => void;
}

export const LogoUpload = ({ preview, onFileChange }: LogoUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onFileChange(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    onFileChange(null, null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex items-center gap-5">
      {/* Avatar circle */}
      <div className="w-16 h-16 rounded-full bg-zinc-100 border-2 border-zinc-200 flex items-center justify-center overflow-hidden shrink-0">
        {preview ? (
          <img src={preview} alt="Company logo" className="w-full h-full object-cover" />
        ) : (
          <Building2 className="w-7 h-7 text-zinc-400" />
        )}
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-zinc-300 rounded-md text-zinc-700 hover:bg-zinc-50 transition-colors"
        >
          <Upload className="w-3.5 h-3.5" />
          Update
        </button>

        {preview && (
          <button
            type="button"
            onClick={handleRemove}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-red-200 rounded-md text-red-500 hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        id="logo-upload-input"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
      />
    </div>
  );
};
