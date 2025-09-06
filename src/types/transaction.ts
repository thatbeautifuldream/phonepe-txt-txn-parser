export type TTransaction = {
  ts: string;
  payee: string;
  txn_id: string;
  utr_no: string;
  payer: string;
  kind: string[];
  currency: string;
  amount: number;
  transaction_type?: 'credit' | 'debit';
}

export type TProcessingMeta = {
  file_type: string;
  original_name: string;
  processing_time_ms: number;
  count: number;
}

export type TProcessingResult = {
  records: TTransaction[];
}