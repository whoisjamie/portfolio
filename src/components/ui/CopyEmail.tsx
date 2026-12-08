import { useEffect, useRef, useState } from 'react';
import { PROFILE, type Lang } from '@/constants/translations';
import { INTERACTIONS } from '@/constants/interactions';

export default function CopyEmail({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mounted = useRef(true);
  const t = INTERACTIONS[lang];
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; clearTimeout(timer.current); };
  }, []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      // Clipboard permission can fail on insecure hosts or in embedded browsers.
      await navigator.clipboard.writeText(PROFILE.email);
      if (!mounted.current) return;
      setStatus('copied');
      timer.current = setTimeout(() => setStatus('idle'), 3000);
    } catch { if (mounted.current) setStatus('error'); }
  }

  return <div className="copy-email">
    <button type="button" className="btn-glow" onClick={copy}>{t.copy}</button>
    <span className="small-note copy-status" role="status">{status === 'copied' ? `✓ ${t.copied}` : status === 'error' ? t.copyFailed : ''}</span>
    {status === 'error' && <input className="copy-fallback" aria-label={t.copy} readOnly value={PROFILE.email} onFocus={event => event.currentTarget.select()} />}
  </div>;
}
