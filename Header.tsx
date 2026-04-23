import { Shield, Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-700 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-blue-900 font-800 text-lg font-extrabold tracking-tight">AutoProtect</span>
            <span className="text-orange-500 font-extrabold text-lg">.fr</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Offres mises à jour aujourd&apos;hui</span>
          </div>
          <a
            href="tel:+33180000000"
            className="flex items-center gap-1.5 text-blue-700 font-semibold text-sm hover:text-blue-800 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">01 80 00 00 00</span>
          </a>
        </div>
      </div>
    </header>
  );
}