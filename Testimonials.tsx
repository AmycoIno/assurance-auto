import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sophie L.',
    city: 'Lyon',
    avatar: 'SL',
    rating: 5,
    savings: '312€ économisés',
    text: 'Incroyable ! En moins de 3 minutes j\'ai trouvé une assurance 38% moins chère que mon contrat actuel. Le processus est très simple et les résultats sont vraiment personnalisés. Je recommande à tous.',
    vehicle: 'Renault Clio',
    ago: 'il y a 2 jours',
  },
  {
    name: 'Marc D.',
    city: 'Paris',
    avatar: 'MD',
    rating: 5,
    savings: '276€ économisés',
    text: 'J\'étais sceptique au départ mais le service est vraiment sérieux. Mon conseiller m\'a rappelé rapidement et m\'a guidé dans le choix de la meilleure offre. Très professionnel.',
    vehicle: 'Peugeot 3008',
    ago: 'il y a 4 jours',
  },
  {
    name: 'Isabelle M.',
    city: 'Bordeaux',
    avatar: 'IM',
    rating: 5,
    savings: '198€ économisés',
    text: 'Outil très pratique qui m\'a permis de comparer facilement les offres. J\'ai pu changer d\'assureur en quelques clics. Le tout sans engagement et entièrement gratuit. Parfait !',
    vehicle: 'Citroën C3',
    ago: 'il y a 1 semaine',
  },
  {
    name: 'Thomas R.',
    city: 'Marseille',
    avatar: 'TR',
    rating: 5,
    savings: '425€ économisés',
    text: 'Excellent service ! J\'avais un vieux contrat trop cher depuis des années. En 2 minutes je l\'ai remplacé par une offre bien meilleure. Merci AutoProtect.fr !',
    vehicle: 'Toyota Yaris',
    ago: 'il y a 1 semaine',
  },
  {
    name: 'Camille B.',
    city: 'Nantes',
    avatar: 'CB',
    rating: 4,
    savings: '156€ économisés',
    text: 'Très bonne expérience globale. Le formulaire est rapide et intuitif. J\'ai reçu mes devis par email très rapidement. Je suis passé chez un nouvel assureur et je suis très content.',
    vehicle: 'Ford Fiesta',
    ago: 'il y a 2 semaines',
  },
  {
    name: 'Pierre F.',
    city: 'Toulouse',
    avatar: 'PF',
    rating: 5,
    savings: '341€ économisés',
    text: 'Service au top ! J\'ai économisé plus de 340€ sur mon assurance annuelle. La sélection d\'offres est vraiment adaptée à mon profil. Je recommande vivement à tous les conducteurs.',
    vehicle: 'BMW Série 3',
    ago: 'il y a 3 semaines',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex -space-x-1">
              {['SL', 'MD', 'IM'].map(i => (
                <div key={i} className="w-8 h-8 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                  {i[0]}
                </div>
              ))}
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">4.9/5 — +2 400 avis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Ils ont économisé grâce à{' '}
            <span className="text-blue-700">AutoProtect.fr</span>
          </h2>
          <p className="text-gray-500 text-lg">Témoignages vérifiés de conducteurs français</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card bg-gray-50 border border-gray-100 rounded-2xl p-5 flex flex-col">
              <Quote className="w-6 h-6 text-blue-200 mb-3 flex-shrink-0" />
              <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-4">&quot;{t.text}&quot;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.city} · {t.vehicle}</div>
                  </div>
                </div>
                <div className="text-right">
                  <StarRating rating={t.rating} />
                  <div className="text-green-600 font-bold text-xs mt-1">{t.savings}</div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-400">{t.ago}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}