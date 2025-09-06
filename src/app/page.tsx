"use client";

import React from "react";
import { useFileProcessor } from '@/hooks/useFileProcessor';
import { FileUpload } from '@/components/FileUpload';
import { MetaInfo } from '@/components/MetaInfo';
import { TransactionTable } from '@/components/TransactionTable';

export default function Home() {
  const { transactions, meta, isProcessing, error, processFile, reset } = useFileProcessor();

  return (
    <main style={{ padding: "2rem", maxWidth: "1200px", margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ margin: 0 }}>PhonePe Transaction Parser</h1>
        {meta && (
          <button 
            onClick={reset} 
            style={{ 
              padding: "0.5rem 1rem", 
              backgroundColor: "#f0f0f0", 
              border: "1px solid #ccc", 
              borderRadius: "4px", 
              cursor: "pointer" 
            }}
          >
            Clear
          </button>
        )}
      </div>
      
      <FileUpload 
        onFileSelect={processFile} 
        isProcessing={isProcessing} 
        error={error} 
      />
      
      {meta && <MetaInfo meta={meta} />}
      
      <TransactionTable transactions={transactions} />
    </main>
  );
}
