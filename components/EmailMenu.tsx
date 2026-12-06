'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { SITE } from '@/lib/site';
import { Icon } from './Icon';

/* An email link that works without a desktop mail app: click opens copy / Gmail / Outlook / mail-app options. */
export function EmailMenu({ className = '', children, email = SITE.email }: { className?: string; children: ReactNode; email?: string }) {
  // Fixed-position style for the open menu; null = closed. Rendered in <body> so no overflow-hidden parent clips it.
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const open = !!pos;
  const [copied, setCopied] = useState<'' | 'ok' | 'fail'>('');
  const box = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLSpanElement>(null);
  const setOpen = (on: boolean) => {
    const r = box.current?.getBoundingClientRect();
    if (!on || !r) return setPos(null);
    const width = Math.max(r.width, 240);
    const left = Math.min(r.left, window.innerWidth - width - 8);
    // open upward when there is not room for the four options below
    setPos(window.innerHeight - r.bottom < 240 ? { left, width, bottom: window.innerHeight - r.top + 8 } : { left, width, top: r.bottom + 8 });
  };

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { const t = e.target as Node; if (!box.current?.contains(t) && !menu.current?.contains(t)) setOpen(false); };
    const shut = () => setOpen(false);
    window.addEventListener('scroll', shut, { passive: true });
    window.addEventListener('resize', shut);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); window.removeEventListener('scroll', shut); window.removeEventListener('resize', shut); };
  }, [open]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied('ok'); } catch { setCopied('fail'); }
    setTimeout(() => setCopied(''), 2000);
  };

  const to = encodeURIComponent(email);
  const item = 'flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-cream hover:bg-raised hover:text-accent';
  return (
    <span ref={box} className="relative block">
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`w-full text-left ${className}`}>
        {children}
      </button>
      {pos && createPortal(
        <span ref={menu} role="menu" aria-label={`Email ${email}`} style={pos} className="fixed z-[90] flex flex-col rounded-xl border border-line bg-ink p-1.5 shadow-xl">
          <button type="button" role="menuitem" onClick={copy} className={item}>
            <Icon name={copied === 'ok' ? 'check' : 'doc'} size={16} className="text-accent" />
            {copied === 'ok' ? 'Copied!' : copied === 'fail' ? `Copy failed: ${email}` : 'Copy email address'}
          </button>
          <a role="menuitem" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}>
            <Icon name="mail" size={16} className="text-accent" />Open in Gmail
          </a>
          <a role="menuitem" href={`https://outlook.live.com/mail/0/deeplink/compose?to=${to}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}>
            <Icon name="mail" size={16} className="text-accent" />Open in Outlook
          </a>
          <a role="menuitem" href={`mailto:${email}`} onClick={() => setOpen(false)} className={item}>
            <Icon name="arrow" size={16} className="text-accent" />Open mail app
          </a>
        </span>,
        document.body
      )}
    </span>
  );
}
