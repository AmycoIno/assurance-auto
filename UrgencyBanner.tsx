import { Clock, TrendingDown } from 'lucide-react';

export default function UrgencyBanner() {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 px-4 text-center text-sm font-semibold">
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <TrendingDown className="w-4 h-4 flex-shrink-0" />
        <span>Offres spéciales disponibles aujourd&apos;hui</span>
        <span className="hidden sm:inline">—</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          Tarifs mis à jour en temps réel
        </span>
      </div>
    </div>
  );
}