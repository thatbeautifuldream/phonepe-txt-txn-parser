import React from 'react';
import { ProcessingMeta } from '@/types/transaction';

interface MetaInfoProps {
  meta: ProcessingMeta;
}

export function MetaInfo({ meta }: MetaInfoProps) {
  return (
    <div className="meta-info" style={{ marginTop: "1rem", padding: "1rem", backgroundColor: "#f5f5f5", borderRadius: "4px" }}>
      <h3 style={{ margin: "0 0 0.5rem 0" }}>File Information</h3>
      <div><strong>File:</strong> {meta.original_name}</div>
      <div><strong>Type:</strong> {meta.file_type}</div>
      <div><strong>Transactions:</strong> {meta.count}</div>
      <div><strong>Processing time:</strong> {meta.processing_time_ms.toFixed(2)} ms</div>
    </div>
  );
}