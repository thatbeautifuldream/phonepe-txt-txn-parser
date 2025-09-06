export const START_OF_RECORD_MARKER = /^[A-Z][a-z][a-z]\s\d{1,2},\s20\d{2}$/;
export const AMOUNT_MARKER = /[\d]+\.[\d]{2}$/;

export const SUPPORTED_FILE_TYPES = ["text/plain"];
export const SUPPORTED_FILE_EXTENSIONS = [".txt"];

export const ERROR_MESSAGES = {
  UNSUPPORTED_FILE_TYPE: "Only .txt files are supported",
  FILE_PROCESSING_ERROR: "Error processing file",
  INVALID_FILE_FORMAT: "Invalid file format",
} as const;