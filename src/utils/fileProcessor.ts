import { Transaction, ProcessingResult } from '@/types/transaction';
import { START_OF_RECORD_MARKER, AMOUNT_MARKER } from '@/constants/patterns';

function parseRecord(lines: string[]): Transaction {
  if (lines.length < 6) {
    throw new Error(`Invalid record format: expected at least 6 lines, got ${lines.length}`);
  }

  let len_r = lines.length;
  for (let i = 6; i < len_r; i++) {
    if (AMOUNT_MARKER.test(lines[i])) {
      lines = lines.slice(0, i + 1);
      break;
    }
  }

  const dateStr = `${lines[0]} ${lines[1]}`;
  const parsedDate = new Date(dateStr);
  if (isNaN(parsedDate.getTime())) {
    throw new Error(`Invalid date format: ${dateStr}`);
  }

  const amount = parseFloat(
    lines.length === 8 ? lines[7] : lines[6]?.split(" ").pop() || "0"
  );
  
  if (isNaN(amount)) {
    throw new Error(`Invalid amount format in record`);
  }

  return {
    ts: parsedDate.toISOString(),
    payee: lines[2]?.split(" ").slice(2).join(" ").replace("- ", "").trim() || "",
    txn_id: lines[3]?.split(" ").pop() || "",
    utr_no: lines[4]?.split(" ").pop() || "",
    payer: lines[5]?.split(" ").pop() || "",
    kind: lines[6]?.split(" ") || [],
    currency: lines[6]?.split(" ")[1] || "",
    amount,
  };
}

export function processTextFile(text: string): ProcessingResult {
  const lines = text
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

  let records: Transaction[] = [];
  let rec: string[] = [];

  for (const line of lines) {
    if (START_OF_RECORD_MARKER.test(line)) {
      if (rec.length) {
        try {
          records.push(parseRecord(rec));
        } catch (error) {
          console.warn('Failed to parse record:', rec, error);
        }
        rec = [];
      }
      rec.push(line);
    } else if (rec.length) {
      rec.push(line);
    }
  }
  
  if (rec.length) {
    try {
      records.push(parseRecord(rec));
    } catch (error) {
      console.warn('Failed to parse final record:', rec, error);
    }
  }

  return { records };
}