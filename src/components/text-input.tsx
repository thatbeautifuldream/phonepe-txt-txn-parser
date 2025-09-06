import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

type TTextInputProps = {
  onTextSubmit: (text: string) => void;
  isProcessing?: boolean;
  error?: string | null;
}

export function TextInput({ onTextSubmit, isProcessing = false, error }: TTextInputProps) {
  const [textContent, setTextContent] = useState('');

  const handleSubmit = () => {
    if (textContent.trim()) {
      onTextSubmit(textContent.trim());
    }
  };

  const handleClear = () => {
    setTextContent('');
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Paste your PhonePe transaction text here:
        </label>
        <Textarea
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
          disabled={isProcessing}
          placeholder="Paste your PhonePe transaction text content here..."
          rows={10}
          className="font-mono text-sm resize-y max-h-96"
        />
      </div>
      
      <div className="flex gap-2">
        <Button
          onClick={handleSubmit}
          disabled={isProcessing || !textContent.trim()}
        >
          {isProcessing ? 'Processing...' : 'Parse Transactions'}
        </Button>
        
        <Button
          variant="outline"
          onClick={handleClear}
          disabled={isProcessing}
        >
          Clear
        </Button>
      </div>

      {error && (
        <div className="text-destructive text-sm">
          {error}
        </div>
      )}
    </div>
  );
}