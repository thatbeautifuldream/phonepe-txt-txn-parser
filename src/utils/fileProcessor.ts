import { TTransaction, TProcessingResult } from '@/types/transaction';
import { START_OF_RECORD_MARKER, AMOUNT_MARKER } from '@/constants/patterns';

function parseRecord(lines: string[]): TTransaction {
  console.log(`Parsing record with ${lines.length} lines:`, lines);
  
  if (lines.length < 6) {
    throw new Error(`Invalid record format: expected at least 6 lines, got ${lines.length}. Lines: ${JSON.stringify(lines)}`);
  }
  
  // Handle cases where transactions might have extra lines (like page breaks in middle)
  const cleanedLines = lines.filter(line => !isFooterLine(line) && !/^Page \d+ of \d+$/.test(line));
  
  if (cleanedLines.length < 6) {
    throw new Error(`Invalid record format after cleaning: expected at least 6 lines, got ${cleanedLines.length}. Original: ${lines.length}, Cleaned: ${JSON.stringify(cleanedLines)}`);
  }

  // Use cleaned lines for parsing
  const workingLines = cleanedLines;
  
  // Parse date from first line (e.g., "May 01, 2024")
  const parsedDate = new Date(workingLines[0]);
  if (isNaN(parsedDate.getTime())) {
    throw new Error(`Invalid date format: ${workingLines[0]}`);
  }

  // Parse time from second line (e.g., "08:14 PM")
  const timeStr = workingLines[1];
  
  // Parse payee from third line (e.g., "Paid to Ashapura Chemist And Druggist" or "Received from Vishwajeet Raj")
  const payeeLine = workingLines[2];
  let payee = "";
  let transaction_type: 'credit' | 'debit' = 'debit';
  
  if (payeeLine.startsWith("Paid to ")) {
    payee = payeeLine.replace("Paid to ", "").trim();
    transaction_type = 'debit';
  } else if (payeeLine.startsWith("Received from ")) {
    payee = payeeLine.replace("Received from ", "").trim();
    transaction_type = 'credit';
  }

  // Parse Transaction ID from fourth line
  const txnIdLine = workingLines[3];
  const txnIdMatch = txnIdLine.match(/Transaction ID\s*:\s*(.+)$/);
  const txn_id = txnIdMatch ? txnIdMatch[1].trim() : "";

  // Parse UTR No from fifth line  
  const utrLine = workingLines[4];
  const utrMatch = utrLine.match(/UTR No\s*:\s*(.+)$/);
  const utr_no = utrMatch ? utrMatch[1].trim() : "";

  // Parse payer from sixth line (e.g., "Debited from XX9256" or "Credited to XX9256")
  const payerLine = workingLines[5];
  let payer = "";
  
  if (payerLine.startsWith("Debited from ")) {
    payer = payerLine.replace("Debited from ", "").trim();
    transaction_type = 'debit';
  } else if (payerLine.startsWith("Credited to ")) {
    payer = payerLine.replace("Credited to ", "").trim(); 
    transaction_type = 'credit';
  }

  // Find the amount line (should be last line with Credit/Debit INR format)
  let amountLine = "";
  let amountMatch = null;
  
  // Look for amount line from the end
  for (let i = workingLines.length - 1; i >= 0; i--) {
    const line = workingLines[i];
    const match = line.match(/^(Credit|Debit)\s+(INR)\s+(\d+\.?\d*)$/);
    if (match) {
      amountLine = line;
      amountMatch = match;
      break;
    }
  }
  
  if (!amountMatch) {
    // Try more flexible amount parsing
    for (let i = workingLines.length - 1; i >= 0; i--) {
      const line = workingLines[i];
      const match = line.match(/(Credit|Debit)\s+INR\s+(\d+\.?\d*)/i);
      if (match) {
        amountLine = line;
        amountMatch = [line, match[1], 'INR', match[2]];
        break;
      }
    }
  }
  
  if (!amountMatch) {
    throw new Error(`Could not parse amount from any line. Lines: ${JSON.stringify(workingLines)}`);
  }
  
  const currency = amountMatch[2];
  const amountValue = parseFloat(amountMatch[3]);
  
  if (isNaN(amountValue)) {
    throw new Error(`Invalid amount value: ${amountMatch[3]}`);
  }

  // Verify transaction type consistency
  const amountLineType = amountMatch[1].toLowerCase() as 'credit' | 'debit';
  if (amountLineType !== transaction_type) {
    console.warn(`Transaction type mismatch: ${transaction_type} vs ${amountLineType}, using amount line type`);
    transaction_type = amountLineType;
  }

  const result = {
    ts: parsedDate.toISOString(),
    payee,
    txn_id,
    utr_no, 
    payer,
    kind: [amountMatch[1]], // ["Credit"] or ["Debit"]
    currency,
    amount: amountValue,
    transaction_type,
  };
  
  console.log(`Parsed record:`, result);
  return result;
}

// Patterns to detect footer/non-transaction content
const FOOTER_PATTERNS = [
  /^Page \d+ of \d+$/,
  /^This is an automatically generated statement/,
  /^Visit https?:\/\//,
  /^Do not fall prey to fictitious offers/,
  /^The contents of this email/,
  /^errors in the statement at/,
  /^emails and calls\.$/,
  /^received this message by mistake/,
  /^the recipient's details are corrected\.$/,
];

function isFooterLine(line: string): boolean {
  return FOOTER_PATTERNS.some(pattern => pattern.test(line));
}

export function processTextFile(text: string): TProcessingResult {
  const lines = text
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

  let records: TTransaction[] = [];
  let rec: string[] = [];
  let totalRecordsFound = 0;
  let failedRecords = 0;

  console.log(`Total lines after filtering: ${lines.length}`);

  for (const line of lines) {
    // Skip footer content entirely
    if (isFooterLine(line)) {
      console.log(`Skipping footer line: "${line}"`);
      // If we have an incomplete record when we hit footer, try to parse it
      if (rec.length) {
        try {
          records.push(parseRecord(rec));
          console.log(`Successfully parsed record before footer ${records.length}`);
        } catch (error) {
          console.error('❌ Failed to parse record before footer:', {
            recordNumber: records.length + 1,
            lines: rec,
            error: error.message
          });
          failedRecords++;
        }
        rec = [];
      }
      continue;
    }

    if (START_OF_RECORD_MARKER.test(line)) {
      console.log(`Found new record starting with: "${line}"`);
      totalRecordsFound++;
      
      if (rec.length) {
        try {
          records.push(parseRecord(rec));
          console.log(`Successfully parsed record ${records.length}`);
        } catch (error) {
          console.error('❌ Failed to parse record:', {
            recordNumber: records.length + 1,
            lines: rec,
            error: error.message
          });
          failedRecords++;
        }
        rec = [];
      }
      rec.push(line);
    } else if (rec.length) {
      // Only add to record if it's not a footer line and we're currently building a record
      rec.push(line);
      
      // Check if we've completed a standard transaction (7 lines: date, time, payee, txn_id, utr, payer, amount)
      if (rec.length >= 7) {
        // Check if the last line looks like an amount line
        const lastLine = rec[rec.length - 1];
        if (/^(Credit|Debit)\s+INR\s+\d+\.?\d*$/.test(lastLine)) {
          // This looks like a complete transaction, parse it now
          try {
            records.push(parseRecord(rec));
            console.log(`Successfully parsed complete record ${records.length}`);
            rec = [];
          } catch (error) {
            console.error('❌ Failed to parse complete record:', {
              recordNumber: records.length + 1,
              lines: rec,
              error: error.message
            });
            failedRecords++;
            rec = [];
          }
        }
      }
    }
  }
  
  // Handle any remaining record (shouldn't happen with the new logic)
  if (rec.length) {
    try {
      records.push(parseRecord(rec));
      console.log(`Successfully parsed final record ${records.length}`);
    } catch (error) {
      console.error('❌ Failed to parse final record:', {
        recordNumber: records.length + 1,
        lines: rec,
        error: error.message
      });
      failedRecords++;
    }
  }

  console.log(`Summary: Found ${totalRecordsFound} potential records, successfully parsed ${records.length}, failed ${failedRecords}`);
  return { records };
}