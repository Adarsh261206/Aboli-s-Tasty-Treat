import { useEffect } from 'react';

const BASE = "Aboli's Tasty Treat";

export function usePageTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE}` : `${BASE} — Artisan Cake Atelier`;
  }, [title]);
}
