'use client';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Est-ce que le service est vraiment gratuit ?',
    a: 'Oui, notre service de comparaison est 100% gratuit pour les conducteurs. Nous sommes rémunérés par les assureurs uniquement si vous souscrivez un contrat via notre plateforme. Vous ne payez rien, quoi qu\'il arrive.',
  },
  {
    q: 'Combien de temps prend la comparaison ?',
    a: 'Notre formulaire prend moins de 2 minutes à compléter. Vous recevrez vos devis personnalisés par email dans les minutes qui suivent. Un conseiller expert peut également vous rappeler sous 2 heures.',
  },
  {
    q: 'Quels assureurs sont comparés ?',
    a: 'Nous comparons plus de 20 assureurs dont AXA, Allianz, MAIF, Groupama, Macif, GMF, Aviva, SwissLife, April, et bien d\'autres. Nous couvrons la majorité des grands assureurs présents en France.',
  },
  {
    q: 'Mes données personnelles sont-elles sécurisées ?',
    a: 'Absolument. Vos données sont protégées conformément au RGPD (Règlement Général sur la Protection des Données). Elles ne sont jamais revendues à des tiers sans votre consentement explicite. Vous pouvez exercer vos droits à tout moment.',
  },
  {
    q: 'Puis-je changer d\'assureur en cours d\'année ?',
    a: 'Oui ! Depuis la loi Hamon (2015) et la loi Châtel, vous pouvez résilier votre assurance auto à tout moment après 1 an de contrat. En cas de nouveau véhicule ou de changement de situation, la résiliation est possible sans délai.',
  },
  {
    q: 'Quelle est la différence entre les formules tiers et tous risques ?',
    a: 'La formule au tiers couvre uniquement les dommages que vous causez aux autres. La formule tous risques vous couvre aussi pour vos propres dommages. Entre les deux, la formule intermédiaire ajoute des garanties comme le vol et l\'incendie. Nos comparatifs incluent toutes ces formules.',
  },
  {
    q: 'Suis-je obligé de souscrire une fois le devis reçu ?',
    a: 'Non, absolument pas. Recevoir un devis n\'engage à rien. Vous êtes totalement libre de comparer, réfléchir, et décider à votre propre rythme. Notre service est sans engagement.',
  },
  {
    q: 'Comment sont calculées les économies potentielles ?',
    a: 'Les économies sont calculées en comparant le prix moyen des contrats actuels pour votre profil avec les meilleures offres disponibles parmi nos partenaires. Les résultats sont indicatifs et dépendent de votre situation personnelle.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-200 ${open ? 'border-blue-200 shadow-sm' : 'border-gray-200'}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between gap-4 p-5 text-left transition-colors ${open ? 'bg-blue-50' : 'bg-white hover:bg-gray-50'}`}
      >
        <span className={`font-semibold text-sm sm:text-base ${open ? 'text-blue-800' : 'text-gray-800'}`}>{q}</span>
        <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-blue-600' : 'text-gray-400'}`} />
      </button>
      <div
        className="faq-answer bg-white transition-all duration-300"
        style={{ maxHeight: open ? '500px' : '0px', opacity: open ? 1 : 0 }}
      >
        <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <HelpCircle className="w-4 h-4" />
            Questions fréquentes
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Tout ce que vous devez savoir
          </h2>
          <p className="text-gray-500">Vos questions, nos réponses.</p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}