'use client';
import { useEffect, useState } from 'react';

/** The code of a module, large, with a button that copies it. */
export function CopyCode({ code }: { code: string }) {
  const [said, setSaid] = useState('');
  useEffect(() => {
    if (!said) return;
    const t = setTimeout(() => setSaid(''), 2500);
    return () => clearTimeout(t);
  }, [said]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setSaid('Copied'); } catch { setSaid('Press and hold the code to copy it'); }
  };
  return (
    <div className="code">
      <p><span>Code</span><b>{code}</b></p>
      <button type="button" onClick={copy}>Copy<span className="sr"> the code {code}</span></button>
      <span className="code-said" role="status">{said}</span>
    </div>
  );
}
