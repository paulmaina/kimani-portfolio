import type { PointerEvent } from 'react';

// Tells every .card inside the element where the pointer is, so its edge lights up nearby
export const spotlight = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  for (const card of e.currentTarget.querySelectorAll<HTMLElement>('.card')) {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
};
