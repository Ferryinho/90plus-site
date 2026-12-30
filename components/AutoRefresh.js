'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Recharge les données de la page toutes les 30 secondes, et dès qu'on revient sur l'onglet.
export default function AutoRefresh({ every = 30000 }) {
  const router = useRouter();
  useEffect(() => {
    const id = setInterval(() => router.refresh(), every);
    const onShow = () => { if (document.visibilityState === 'visible') router.refresh(); };
    document.addEventListener('visibilitychange', onShow);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onShow); };
  }, [router, every]);
  return null;
}
