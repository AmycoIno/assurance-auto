'use client';
import { ArrowRight, Zap } from 'lucide-react';

export default function CtaBanner() {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-14 px-4 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
          <Zap className="w-4 h-4" />
          Devis gratuit — Réponse en 2 minutes
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Prêt à économiser sur votre<br />
          <span className="text-blue-700">assurance auto ?</span>
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          +10 000 conducteurs nous font déjà confiance. Rejoignez-les et comparez les meilleures offres du marché.
        </p>
        <button
          onClick={scrollToForm}
          className="cta-button bg-orange-500 hover:bg-orange-600 transition-colors text-white text-lg font-bold px-10 py-4 rounded-2xl inline-flex items-center gap-3"
        >
          Comparer gratuitement maintenant
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-gray-400 text-sm mt-3">Aucune carte bancaire requise · 100% gratuit</p>
      </div>
    </section>
  );
}