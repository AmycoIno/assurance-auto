import { Zap, PiggyBank, Clock, Shield, Award, Headphones } from 'lucide-react';

const benefits = [
  {
    icon: PiggyBank,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    title: 'Économisez jusqu\'à 40%',
    desc: 'Nos algorithmes de comparaison identifient les meilleures offres pour votre profil exact parmi +10 assureurs.',
  },
  {
    icon: Zap,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    title: 'Résultats en 2 minutes',
    desc: 'Remplissez notre formulaire rapide et recevez immédiatement vos devis personnalisés par email.',
  },
  {
    icon: Clock,
    color: 'text-green-600',
    bg: 'bg-green-50',
    title: '100% gratuit',
    desc: 'Notre service de comparaison est entièrement gratuit. Vous ne payez que si vous souscrivez.',
  },
  {
    icon: Shield,
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    title: 'Sans engagement',
    desc: 'Aucune obligation d\'achat. Comparez librement et prenez votre décision à votre rythme.',
  },
  {
    icon: Award,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    title: '+20 assureurs partenaires',
    desc: 'AXA, Allianz, MAIF, Groupama, Macif, GMF, Aviva... Toutes les grandes marques en un seul endroit.',
  },
  {
    icon: Headphones,
    color: 'text-green-600',
    bg: 'bg-green-50',
    title: 'Accompagnement personnalisé',
    desc: 'Nos conseillers experts sont disponibles 7j/7 pour répondre à toutes vos questions.',
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <Award className="w-4 h-4" />
            Pourquoi nous choisir ?
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            La comparaison d&apos;assurance auto<br />
            <span className="text-blue-700">la plus simple et la plus efficace</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Des milliers de conducteurs français économisent chaque année grâce à notre plateforme.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="trust-badge bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div className={`w-12 h-12 ${b.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${b.color}`} />
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}