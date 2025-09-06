import React from 'react';
import { Transaction } from '@/types/transaction';

interface TransactionTableProps {
  transactions: Transaction[];
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  if (transactions.length === 0) return null;

  return (
    <div className="transaction-table-container" style={{ marginTop: "2rem" }}>
      <h3>Transactions ({transactions.length})</h3>
      <table style={{ 
        borderCollapse: "collapse", 
        width: "100%", 
        border: "1px solid #ddd",
        marginTop: "1rem"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#f8f9fa" }}>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Date</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Payee</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Txn ID</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>UTR No</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Payer</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Kind</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "left" }}>Currency</th>
            <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "right" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {new Date(txn.ts).toLocaleDateString()}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{txn.payee}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px", fontFamily: "monospace", fontSize: "0.9em" }}>
                {txn.txn_id}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px", fontFamily: "monospace", fontSize: "0.9em" }}>
                {txn.utr_no}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{txn.payer}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {Array.isArray(txn.kind) ? txn.kind.join(' ') : txn.kind}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{txn.currency}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px", textAlign: "right", fontWeight: "bold" }}>
                {txn.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}