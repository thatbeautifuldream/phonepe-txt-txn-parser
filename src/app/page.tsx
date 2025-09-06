"use client";

import React from "react";
import { useTextProcessor } from '@/hooks/use-text-processor';
import { TextInput } from '@/components/text-input';
import { MetaInfo } from '@/components/meta-info';
import { TransactionTable } from '@/components/transaction-table';
import { Button } from '@/components/ui/button';

export default function Home() {
  const { transactions, meta, isProcessing, error, processText, reset } = useTextProcessor();

  return (
    <main className="container mx-auto max-w-6xl p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">PhonePe Transaction Parser</h1>
        {meta && (
          <Button variant="outline" onClick={reset}>
            Clear All
          </Button>
        )}
      </div>
      
      <TextInput 
        onTextSubmit={processText} 
        isProcessing={isProcessing} 
        error={error} 
      />
      
      {meta && <MetaInfo meta={meta} />}
      
      <TransactionTable transactions={transactions} />
    </main>
  );
}
