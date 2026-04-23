'use client';
import { CheckCircle, ArrowDown } from 'lucide-react';
import LiveCounter from './LiveCounter';

const features = [
  'Devis 100% gratuit',
  '+20 assureurs comparés',
  'Sans engagement',
  'Réponse en 2 minutes',
];

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-gradient bg-gradient-to-br from-blue-900 to-blue-800 pt-28 pb-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-6 animate-fade-in-up">
          <LiveCounter />
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Comparez +20 assurances auto<br />
          <span className="text-orange-400">et économisez jusqu&apos;à 40%</span>
        </h1>

        <p className="text-blue-100 text-lg sm:text-xl max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Devis gratuit en 2 minutes — Sans engagement — 100% en ligne
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {features.map((f) => (
            <div key={f} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-full border border-white/20">
              <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>

        <button
          onClick={scrollToForm}
          className="cta-button bg-orange-500 hover:bg-orange-600 transition-colors text-white text-lg font-bold px-10 py-4 rounded-2xl inline-flex items-center gap-3 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          Comparer mes offres gratuitement
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </button>

        <p className="text-blue-300 text-sm mt-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Rejoignez +10 000 conducteurs satisfaits en France
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 px-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        {[
          { value: '+10 000', label: 'Utilisateurs satisfaits' },
          { value: '40%', label: 'Économies moyennes' },
          { value: '2 min', label: "Temps d'obtention" },
          { value: '20+', label: 'Assureurs partenaires' },
        ].map((stat) => (
          <div key={stat.label} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
            <div className="text-2xl sm:text-3xl font-extrabold text-orange-400">{stat.value}</div>
            <div className="text-blue-200 text-xs sm:text-sm mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}