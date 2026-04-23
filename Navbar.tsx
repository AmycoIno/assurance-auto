import { Shield, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 py-3 px-6 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-lg text-white">
          <Shield size={24} fill="currentColor" />
        </div>
        <span className="text-xl font-black text-blue-900 tracking-tighter">
          AutoProtect<span className="text-orange-500">.fr</span>
        </span>
      </div>
      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Offres mises à jour aujourd'hui
        </div>
        <div className="flex items-center gap-2 text-blue-900 font-bold">
          <Phone size={18} className="text-blue-600" />
          01 80 00 00 00
        </div>
      </div>
    </nav>
  );
}