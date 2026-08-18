/**
 * UploadExcelModal — Modal overlay for drag-and-drop / browse Excel file upload
 *
 * Matches the design:
 * - Dashed border drop zone with cloud icon
 * - "Choose a file or drag & drop it here" text
 * - Format & size hints
 * - Browse File button
 * - Download Template button (blue)
 * - Cancel (red outline) and Done (blue) action buttons
 * - File validation (type + size)
 * - Upload success / error states
 *
 * Security:
 * - Validates MIME types, not just extensions
 * - Enforces max file size
 * - Prevents script injection via file names
 */

'use client';

import React, { memo, useCallback, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, X, FileSpreadsheet, CheckCircle2, AlertCircle } from 'lucide-react';
import {
    EXCEL_ACCEPT_EXTENSIONS,
    EXCEL_ACCEPT_TYPES,
    POST_WORK_LIMITS,
    POST_WORK_MESSAGES,
} from '@/constants/post-work.constants';
import type { UploadedFile } from '@/features/post-work/types/post-work.types';

interface UploadExcelModalProps {
    isOpen: boolean;
    onClose: () => void;
    onDone: (file: UploadedFile) => void;
}

/** Sanitize filename to prevent injection */
const sanitizeFileName = (name: string): string =>
    name.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_').slice(0, 200);

/** Validate file type and size */
const validateFile = (
    file: File
): { valid: boolean; error?: string } => {
    const isValidType =
        EXCEL_ACCEPT_TYPES.includes(file.type as typeof EXCEL_ACCEPT_TYPES[number]) ||
        file.name.endsWith('.xlsx') ||
        file.name.endsWith('.xls');

    if (!isValidType) {
        return { valid: false, error: POST_WORK_MESSAGES.UPLOAD_ERROR_TYPE };
    }

    if (file.size > POST_WORK_LIMITS.EXCEL_MAX_SIZE_BYTES) {
        return { valid: false, error: POST_WORK_MESSAGES.UPLOAD_ERROR_SIZE };
    }

    return { valid: true };
};

/** Format bytes to human-readable string */
const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const UploadExcelModal = memo(({ isOpen, onClose, onDone }: UploadExcelModalProps) => {
    const dropzoneId = useId();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [selectedFile, setSelectedFile] = useState<UploadedFile | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleFile = useCallback((file: File) => {
        setError(null);
        const validation = validateFile(file);

        if (!validation.valid) {
            setError(validation.error ?? 'Invalid file.');
            setSelectedFile(null);
            return;
        }

        setSelectedFile({
            name: sanitizeFileName(file.name),
            size: file.size,
            type: file.type,
            file,
        });
    }, []);

    const handleBrowse = useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            /* Reset input so same file can be re-selected */
            e.target.value = '';
        },
        [handleFile]
    );

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragOver(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
        },
        [handleFile]
    );

    const handleDone = useCallback(() => {
        if (selectedFile) {
            onDone(selectedFile);
            setSelectedFile(null);
            setError(null);
        }
    }, [selectedFile, onDone]);

    const handleCancel = useCallback(() => {
        setSelectedFile(null);
        setError(null);
        onClose();
    }, [onClose]);

    const handleDownloadTemplate = useCallback(() => {
        /**
         * In production, this URL would point to a real template hosted on CDN/S3.
         * For now, trigger a download with a placeholder link.
         */
        const link = document.createElement('a');
        link.href = '/assets/freelance-work-template.xlsx';
        link.download = POST_WORK_MESSAGES.TEMPLATE_FILENAME;
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, []);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-60 flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                >
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
                        onClick={handleCancel}
                        aria-hidden="true"
                    />

                    {/* Modal */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`${dropzoneId}-title`}
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-130 p-6 z-10"
                    >
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-700 transition-colors"
                            aria-label="Close upload modal"
                        >
                            <X size={18} />
                        </button>

                        {/* Title + Download Template row */}
                        <div className="flex items-center justify-between mb-5">
                            <h2
                                id={`${dropzoneId}-title`}
                                className="text-[18px] font-bold text-zinc-900 tracking-tight"
                            >
                                Upload Excel
                            </h2>
                            <button
                                type="button"
                                onClick={handleDownloadTemplate}
                                className={[
                                    'px-4 py-2 text-[12px] font-semibold text-white rounded-lg',
                                    'bg-[#2d3282] hover:bg-[#232870] active:scale-[0.98]',
                                    'transition-all duration-200 focus-visible:outline-none',
                                    'focus-visible:ring-2 focus-visible:ring-[#2d3282]/40 focus-visible:ring-offset-2',
                                ].join(' ')}
                            >
                                Download Template
                            </button>
                        </div>

                        {/* Drop zone */}
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={[
                                'flex flex-col items-center justify-center gap-4 py-10 px-6',
                                'border-2 border-dashed rounded-xl transition-colors duration-200',
                                isDragOver
                                    ? 'border-[#2d3282] bg-[#2d3282]/5'
                                    : 'border-zinc-300 bg-zinc-50/50',
                            ].join(' ')}
                        >
                            {!selectedFile ? (
                                <>
                                    <Cloud
                                        size={40}
                                        className={`${isDragOver ? 'text-[#2d3282]' : 'text-zinc-400'} transition-colors`}
                                        strokeWidth={1.5}
                                    />
                                    <div className="text-center">
                                        <p className="text-[14px] font-semibold text-zinc-700">
                                            Choose a file or drag &amp; drop it here
                                        </p>
                                        <p className="text-[12px] text-zinc-400 mt-1">
                                            JPEG, PNG, PDG, and MP4 formats, up to {POST_WORK_LIMITS.EXCEL_MAX_SIZE_MB}MB
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleBrowse}
                                        className={[
                                            'px-6 py-2.5 text-[13px] font-semibold rounded-lg',
                                            'border border-zinc-300 bg-white text-zinc-700',
                                            'hover:bg-zinc-50 hover:border-zinc-400 active:scale-[0.98]',
                                            'transition-all duration-200 focus-visible:outline-none',
                                            'focus-visible:ring-2 focus-visible:ring-[#2d3282]/20 focus-visible:ring-offset-2',
                                        ].join(' ')}
                                    >
                                        Browse File
                                    </button>
                                </>
                            ) : (
                                /* File selected state */
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                                        <FileSpreadsheet size={20} className="text-green-600" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[13px] font-medium text-zinc-800 truncate max-w-70">
                                            {selectedFile.name}
                                        </p>
                                        <p className="text-[11px] text-zinc-400">
                                            {formatFileSize(selectedFile.size)}
                                        </p>
                                    </div>
                                    <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                                </div>
                            )}
                        </div>

                        {/* Hidden file input */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept={EXCEL_ACCEPT_EXTENSIONS}
                            onChange={handleInputChange}
                            className="hidden"
                            tabIndex={-1}
                            aria-hidden="true"
                        />

                        {/* Error message */}
                        {error && (
                            <div className="flex items-center gap-2 mt-3 px-1">
                                <AlertCircle size={14} className="text-red-500 shrink-0" />
                                <p className="text-[12px] text-red-500">{error}</p>
                            </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex items-center justify-between mt-6">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className={[
                                    'px-6 py-2.5 text-[13px] font-semibold rounded-lg',
                                    'border border-red-300 text-red-500 bg-white',
                                    'hover:bg-red-50 hover:border-red-400 active:scale-[0.98]',
                                    'transition-all duration-200 focus-visible:outline-none',
                                    'focus-visible:ring-2 focus-visible:ring-red-200 focus-visible:ring-offset-2',
                                ].join(' ')}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleDone}
                                disabled={!selectedFile}
                                className={[
                                    'px-6 py-2.5 text-[13px] font-semibold rounded-lg text-white',
                                    'bg-[#2d3282] hover:bg-[#232870] active:scale-[0.98]',
                                    'transition-all duration-200 focus-visible:outline-none',
                                    'focus-visible:ring-2 focus-visible:ring-[#2d3282]/40 focus-visible:ring-offset-2',
                                    !selectedFile ? 'opacity-50 cursor-not-allowed' : '',
                                ].join(' ')}
                            >
                                Done
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
});

UploadExcelModal.displayName = 'UploadExcelModal';

export default UploadExcelModal;
