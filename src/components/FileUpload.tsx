import React from 'react';
import { SUPPORTED_FILE_EXTENSIONS } from '@/constants/patterns';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing?: boolean;
  error?: string | null;
}

export function FileUpload({ onFileSelect, isProcessing = false, error }: FileUploadProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="file-upload">
      <input
        type="file"
        accept={SUPPORTED_FILE_EXTENSIONS.join(',')}
        onChange={handleFileChange}
        disabled={isProcessing}
        className="file-input"
      />
      {isProcessing && (
        <div className="processing-indicator">
          Processing file...
        </div>
      )}
      {error && (
        <div className="error-message" style={{ color: 'red', marginTop: '0.5rem' }}>
          {error}
        </div>
      )}
    </div>
  );
}