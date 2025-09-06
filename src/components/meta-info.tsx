import React from 'react';

type TProcessingMeta = {
  processing_time_ms: number;
  count: number;
  input_length: number;
}

type TMetaInfoProps = {
  meta: TProcessingMeta;
}

export function MetaInfo({ meta }: TMetaInfoProps) {
  return (
    <div className="border rounded-lg p-4 bg-muted/10">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Processing Information</h3>
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center">
          <div className="font-medium">{meta.input_length.toLocaleString()}</div>
          <div className="text-muted-foreground">characters</div>
        </div>
        <div className="text-center">
          <div className="font-medium">{meta.count}</div>
          <div className="text-muted-foreground">transactions</div>
        </div>
        <div className="text-center">
          <div className="font-medium">{meta.processing_time_ms.toFixed(2)} ms</div>
          <div className="text-muted-foreground">processing time</div>
        </div>
      </div>
    </div>
  );
}