import { useState, useCallback } from 'react';
import { useToast } from '../components/Toast';

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const copy = useCallback(async (text: string, msg = 'Copied!') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast(msg);
      setTimeout(() => setCopied(false), 1500);
      return true;
    } catch {
      toast('Could not copy', 'err');
      return false;
    }
  }, [toast]);
  return { copied, copy };
}
