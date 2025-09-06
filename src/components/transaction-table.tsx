import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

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

type TTransactionTableProps = {
  transactions: TTransaction[];
}

export function TransactionTable({ transactions }: TTransactionTableProps) {
  if (transactions.length === 0) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Transactions ({transactions.length})</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-32">Date</TableHead>
            <TableHead>Transaction Details</TableHead>
            <TableHead className="text-center w-20">Type</TableHead>
            <TableHead className="text-right w-32">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((txn, i) => (
            <TableRow key={i}>
              <TableCell className="align-top">
                <div className="text-sm font-medium mb-1">
                  {formatDate(txn.ts)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatTime(txn.ts)}
                </div>
              </TableCell>
              <TableCell className="align-top">
                <div className="text-sm font-medium mb-1">
                  {txn.transaction_type === 'credit' ? 'Received from' : 'Paid to'} {txn.payee}
                </div>
                <div className="text-xs text-muted-foreground space-y-0.5">
                  <div>Transaction ID : {txn.txn_id}</div>
                  <div>UTR No : {txn.utr_no}</div>
                  <div>{txn.transaction_type === 'credit' ? 'Credited to' : 'Debited from'} {txn.payer}</div>
                </div>
              </TableCell>
              <TableCell className="text-center align-middle">
                <Badge variant={txn.transaction_type === 'credit' ? 'default' : 'destructive'}>
                  {txn.transaction_type === 'credit' ? 'Credit' : 'Debit'}
                </Badge>
              </TableCell>
              <TableCell className="text-right align-middle font-semibold">
                {txn.currency} {txn.amount.toFixed(2)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}