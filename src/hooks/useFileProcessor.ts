import { useState, useCallback } from 'react';
import { Transaction, ProcessingMeta } from '@/types/transaction';
import { processTextFile } from '@/utils/fileProcessor';
import { SUPPORTED_FILE_TYPES, ERROR_MESSAGES } from '@/constants/patterns';

export function useFileProcessor() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [meta, setMeta] = useState<ProcessingMeta | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback((file: File) => {
    setError(null);
    setIsProcessing(true);

    if (!SUPPORTED_FILE_TYPES.includes(file.type)) {
      setError(ERROR_MESSAGES.UNSUPPORTED_FILE_TYPE);
      setIsProcessing(false);
      return;
    }

    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const startTime = performance.now();
        const { records } = processTextFile(text);
        const processingTime = performance.now() - startTime;
        
        setTransactions(records);
        setMeta({
          file_type: file.type,
          original_name: file.name,
          processing_time_ms: processingTime,
          count: records.length,
        });
      } catch (err) {
        setError(ERROR_MESSAGES.FILE_PROCESSING_ERROR);
        console.error('File processing error:', err);
      } finally {
        setIsProcessing(false);
      }
    };

    reader.onerror = () => {
      setError(ERROR_MESSAGES.FILE_PROCESSING_ERROR);
      setIsProcessing(false);
    };

    reader.readAsText(file);
  }, []);

  const reset = useCallback(() => {
    setTransactions([]);
    setMeta(null);
    setError(null);
    setIsProcessing(false);
  }, []);

  return {
    transactions,
    meta,
    isProcessing,
    error,
    processFile,
    reset,
  };
}