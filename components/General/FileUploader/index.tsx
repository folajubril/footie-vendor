'use client';

import React, { useRef } from 'react';
import UploadIcon from '@/components/SVG/uploadIcon';
import TrashIcon from '@/components/SVG/TrashIcon';
import FileIcon from '@/components/SVG/FileIcon'; // Assuming there is a FileIcon or we can reuse one
import Button from '@/components/General/Button';

interface FileUploaderProps {
    label?: string;
    file: File | null;
    onFileSelect: (file: File) => void;
    onFileRemove: () => void;
    accept?: string;
    className?: string; // Add className prop
}

export default function FileUploader({
    label,
    file,
    onFileSelect,
    onFileRemove,
    accept = '.jpg,.jpeg,.png,.pdf,.mp4',
    className = '', // Default to empty string
}: FileUploaderProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    const handleBrowseClick = () => {
        fileInputRef.current?.click();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onFileSelect(e.dataTransfer.files[0]); // Only take the first file
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    return (
        <div className={`flex flex-col w-full ${className}`}>
            {label && <p className='text-[14px] font-medium text-[#0A0D14] mb-2'>{label}</p>}

            {!file ? (
                <label
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    className='flex flex-col items-center justify-center border border-dashed border-[#D1D1D1] w-full min-h-[202px] rounded-[12px] p-8 gap-5 cursor-pointer bg-white hover:bg-gray-50 transition-colors'
                >
                    <UploadIcon fill="#5C5C5C" width="24px" />
                    <div className='text-center gap-1.5'>
                        <p className='text-[#171717] text-[14px] font-medium'>Choose a file or drag & drop it here.</p>
                        <p className='text-[#5C5C5C] text-[12px] font-normal'>JPEG, PNG, PDF, and MP4 formats, up to 5 MB.</p>
                    </div>
                    <span className='border border-[#EBEBEB] rounded-xl bg-white text-[#5C5C5C] text-[14px] font-medium px-4 py-2 shadow-sm'>Browse File</span>
                    <input
                        type='file'
                        className='hidden'
                        accept={accept}
                        onChange={handleFileChange}
                        ref={fileInputRef}
                    />
                </label>
            ) : (
                <div className='flex items-center justify-between border border-[#E2E4E9] w-full min-h-[60px] rounded-[12px] p-4 bg-white'>
                    <div className='flex items-center gap-3 overflow-hidden'>
                        <div className='bg-[#F6F8FA] p-2 rounded-lg'>
                            {/* Using UploadIcon as generic file icon if FileIcon not suitable, strictly speaking we should use a Document icon */}
                            <UploadIcon fill="#5C5C5C" width="20px" />
                        </div>
                        <div className='flex flex-col overflow-hidden'>
                            <p className='text-[#0A0D14] text-[14px] font-medium truncate max-w-[200px] md:max-w-[300px]'>{file.name}</p>
                            <p className='text-[#5C5C5C] text-[12px]'>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                    </div>
                    <button
                        onClick={onFileRemove}
                        className='p-2 hover:bg-red-50 rounded-lg transition-colors group cursor-pointer'
                        title="Remove file"
                    >
                        <TrashIcon />
                    </button>
                </div>
            )}
        </div>
    );
}
