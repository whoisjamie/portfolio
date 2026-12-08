import { useEffect, useRef } from 'react';

// Explicit reading surfaces are excluded, including transparent timeline cards.
const PROTECTED = 'a, button, input, select, summary, dialog, img, figure, p, h1, h2, h3, dl, ul, span, strong, code, label, .glass-panel, .project-card, .work-link, .engineering-grid article, .architecture-strip, .skill-badge, [data-no-glow]';

/** Decorative, background-only light. Pointer tracking never rerenders React. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const glow = ref.current;
    if (!glow) return;
    const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    const hide = () => { cancelAnimationFrame(frame); glow.style.opacity = '0'; };
    const move = (event: PointerEvent) => {
      const target = event.target;
      if (!allowed.matches || event.pointerType === 'touch' || !(target instanceof Element) ||
        !target.closest('main') || target.closest(PROTECTED)) { hide(); return; }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`;
        glow.style.opacity = '1';
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', hide);
    document.documentElement.addEventListener('pointerleave', hide);
    document.addEventListener('scroll', hide, true);
    allowed.addEventListener('change', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', hide);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.removeEventListener('scroll', hide, true);
      allowed.removeEventListener('change', hide);
    };
  }, []);
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />;
}
