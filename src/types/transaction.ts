export interface Transaction {
  ts: string;
  payee: string;
  txn_id: string;
  utr_no: string;
  payer: string;
  kind: string[];
  currency: string;
  amount: number;
}

export interface ProcessingMeta {
  file_type: string;
  original_name: string;
  processing_time_ms: number;
  count: number;
}

export interface ProcessingResult {
  records: Transaction[];
}