'use client';
import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';

export default function LiveCounter() {
  const [count, setCount] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        const delta = Math.random() < 0.5 ? 1 : -1;
        const next = prev + delta;
        return Math.max(1, Math.min(8, next));
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="counter-badge inline-flex items-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold px-4 py-2 rounded-full">
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
        <Users className="w-4 h-4" />
      </div>
      <span>
        <span className="font-bold text-orange-600">{count} personnes</span> consultent cette offre actuellement
      </span>
    </div>
  );
}