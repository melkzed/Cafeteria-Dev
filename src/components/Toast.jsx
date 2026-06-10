import { useEffect } from 'react';

export default function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(onDone, 2500);
    return () => window.clearTimeout(timer);
  }, [message, onDone]);

  return (
    <div className={`toast ${message ? 'show' : ''}`} role="status" aria-live="polite">
      <span className="toast-icon">☕</span>
      <span>{message}</span>
    </div>
  );
}
