import { useState, useCallback } from 'react';
import { processTextFile } from '@/utils/fileProcessor';

type TTransaction = {
  ts: string;
  payee: string;
  txn_id: string;
  utr_no: string;
  payer: string;
  kind: string[];
  currency: string;
  amount: number;
}

type TProcessingMeta = {
  processing_time_ms: number;
  count: number;
  input_length: number;
}

export function useTextProcessor() {
  const [transactions, setTransactions] = useState<TTransaction[]>([]);
  const [meta, setMeta] = useState<TProcessingMeta | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processText = useCallback((text: string) => {
    setError(null);
    setIsProcessing(true);

    try {
      const startTime = performance.now();
      const { records } = processTextFile(text);
      const processingTime = performance.now() - startTime;
      
      setTransactions(records);
      setMeta({
        processing_time_ms: processingTime,
        count: records.length,
        input_length: text.length,
      });
    } catch (err) {
      setError('Failed to process text. Please check the format and try again.');
      console.error('Text processing error:', err);
    } finally {
      setIsProcessing(false);
    }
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
    processText,
    reset,
  };
}