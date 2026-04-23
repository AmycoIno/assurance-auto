import { Shield, Star, CheckCircle } from 'lucide-react';
import MultiStepForm from './MultiStepForm';

export default function FormSection() {
  return (
    <section id="form-section" className="py-16 px-4 bg-gradient-to-b from-blue-900 to-blue-800 relative overflow-hidden">
      {/* Background decorative blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-700/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-lg mx-auto relative z-10">
        <div className="text-center mb-6 animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            Obtenez votre devis gratuit
          </h2>
          <p className="text-blue-200">En 2 minutes — Sans engagement — 100% en ligne</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">Comparaison sécurisée</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-xs text-gray-500 ml-1 font-medium">4.9/5</span>
            </div>
          </div>

          <MultiStepForm />
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-5">
          {[
            { icon: CheckCircle, label: 'Gratuit' },
            { icon: CheckCircle, label: 'Sans engagement' },
            { icon: Shield, label: 'RGPD conforme' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-blue-200 text-sm">
              <Icon className="w-4 h-4 text-green-400" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}