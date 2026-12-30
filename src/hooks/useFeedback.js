import { useEffect, useRef, useState } from 'react';

export default function useFeedback() {
  const [toast, setToast] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const toastTimer = useRef();
  const copyTimer = useRef();

  useEffect(() => () => {
    clearTimeout(toastTimer.current);
    clearTimeout(copyTimer.current);
  }, []);

  function flashToast(message) {
    clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }

  async function copyText(text, key) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      flashToast('COULD NOT COPY TO CLIPBOARD');
      return;
    }

    clearTimeout(copyTimer.current);
    setCopiedKey(key);
    copyTimer.current = setTimeout(() => setCopiedKey(null), 1500);
    flashToast('COPIED TO CLIPBOARD');
  }

  return { toast, copiedKey, flashToast, copyText };
}
