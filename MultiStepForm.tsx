'use client';
import { useState, useCallback } from 'react';
import { Car, User, CreditCard, MapPin, Mail, Phone, CheckCircle, ChevronLeft, ChevronRight, Shield, Lock } from 'lucide-react';

const TOTAL_STEPS = 5;

const vehicleOptions = [
  { value: 'citadine', label: 'Citadine', icon: '🚗' },
  { value: 'berline', label: 'Berline', icon: '🚙' },
  { value: 'suv', label: 'SUV / 4x4', icon: '🛻' },
  { value: 'utilitaire', label: 'Utilitaire', icon: '🚐' },
  { value: 'moto', label: 'Moto / Scooter', icon: '🏍️' },
  { value: 'electrique', label: 'Véhicule Électrique', icon: '⚡' },
];

const ageOptions = [
  { value: '18-24', label: '18 – 24 ans', desc: 'Jeune conducteur' },
  { value: '25-35', label: '25 – 35 ans', desc: 'Conducteur confirmé' },
  { value: '36-45', label: '36 – 45 ans', desc: 'Conducteur expérimenté' },
  { value: '46-55', label: '46 – 55 ans', desc: 'Conducteur senior' },
  { value: '56+', label: '56 ans et +', desc: 'Conducteur chevronné' },
];

const licenseOptions = [
  { value: '-1an', label: "Moins d'1 an", desc: 'Permis récent' },
  { value: '1-3ans', label: '1 à 3 ans', desc: 'En cours de consolidation' },
  { value: '3-5ans', label: '3 à 5 ans', desc: 'Permis établi' },
  { value: '+5ans', label: 'Plus de 5 ans', desc: 'Permis solide' },
];

// FIXED: Bolt names for steps
const steps = [
  { id: 1, title: 'Votre véhicule', icon: Car },
  { id: 2, title: 'Votre âge', icon: User },
  { id: 3, title: 'Votre permis', icon: CreditCard },
  { id: 4, title: 'Votre localisation', icon: MapPin },
  { id: 5, title: 'Votre contact', icon: Mail },
];

function ProgressBar({ step }: { step: number }) {
  const progress = ((step - 1) / (TOTAL_STEPS - 1)) * 100;
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-blue-700">Étape {step} sur {TOTAL_STEPS}</span>
        <span className="text-sm text-gray-500 font-medium">{Math.round(progress)}% complété</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
        <div className="progress-bar-fill h-2.5 rounded-full" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex justify-between mt-3 px-1">
        {steps.map((s) => {
          const Icon = s.icon;
          const isCompleted = step > s.id;
          const isCurrent = step === s.id;
          return (
            <div key={s.id} className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                isCompleted ? 'bg-green-500 text-white' : isCurrent ? 'bg-blue-700 text-white ring-4 ring-blue-100' : 'bg-gray-100 text-gray-400'
              }`}>
                {isCompleted ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-[10px] hidden sm:block font-medium ${isCurrent ? 'text-blue-700 font-bold' : 'text-gray-400'}`}>{s.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SelectionCard({ label, desc, icon, selected, onClick }: any) {
  return (
    <button type="button" onClick={onClick} className={`step-card w-full text-left border-2 rounded-xl p-4 flex items-center gap-3 active:scale-[0.98] ${
      selected ? 'selected border-blue-700 bg-blue-50' : 'border-gray-200 bg-white hover:border-blue-300'
    }`}>
      {icon && <span className="text-2xl">{icon}</span>}
      <div className="flex-1 min-w-0">
        <div className={`font-bold text-sm ${selected ? 'text-blue-800' : 'text-gray-800'}`}>{label}</div>
        {desc && <div className="text-xs text-gray-500 mt-0.5">{desc}</div>}
      </div>
      {selected && <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />}
    </button>
  );
}

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [animKey, setAnimKey] = useState(0);

  const [form, setForm] = useState({
    vehicle_type: '',
    driver_age: '',
    license_type: '',
    postal_code: '',
    email: '',
    full_name: '',
    phone: '',
    gdpr_consent: false,
  });

  const updateField = useCallback((field: string, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  }, []);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (step === 1 && !form.vehicle_type) newErrors.vehicle_type = 'Sélectionnez un véhicule.';
    if (step === 2 && !form.driver_age) newErrors.driver_age = 'Sélectionnez votre âge.';
    if (step === 3 && !form.license_type) newErrors.license_type = 'Sélectionnez l\'ancienneté.';
    if (step === 4 && !form.postal_code) newErrors.postal_code = 'Entrez votre code postal.';
    if (step === 5) {
      if (!form.full_name) newErrors.full_name = 'Nom requis.';
      if (!form.phone) newErrors.phone = 'Téléphone requis.';
      if (!form.email) newErrors.email = 'Email requis.';
      if (!form.gdpr_consent) newErrors.gdpr_consent = 'Consentement requis.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (!validate()) return;
    if (step === TOTAL_STEPS) { handleSubmit(); return; }
    setAnimKey(k => k + 1);
    setStep(s => s + 1);
  };

  const prevStep = () => {
    if (step === 1) return;
    setAnimKey(k => k + 1);
    setStep(s => s - 1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setLoadingProgress(0);
    const intervals = [
      setTimeout(() => setLoadingProgress(30), 500),
      setTimeout(() => setLoadingProgress(70), 1500),
      setTimeout(() => setLoadingProgress(100), 2500),
    ];
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch (e) { console.error(e); }
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 3000);
  };

  if (isLoading) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Recherche des meilleures offres...</h3>
        <div className="max-w-sm mx-auto">
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden mb-2">
            <div className="h-3 rounded-full bg-blue-600 transition-all duration-700" style={{ width: `${loadingProgress}%` }} />
          </div>
          <p className="text-sm text-gray-400">Analyse en cours</p>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="text-center py-10 animate-fade-in px-4">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-black text-gray-900 mb-2">Vos offres sont prêtes !</h3>
        <p className="text-gray-600 mb-6 text-sm">Un conseiller va vous contacter sous 2 heures.</p>
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-green-800 font-bold">Économie estimée : jusqu&apos;à 40%</div>
      </div>
    );
  }

  return (
    <div>
      <ProgressBar step={step} />
      <div key={animKey} className="step-enter">
        
        {/* STEP 1: VEHICLE */}
        {step === 1 && (
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Quel est le type de votre véhicule ?</h3>
            <p className="text-gray-500 text-sm mb-5">Sélectionnez pour obtenir les offres adaptées</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {vehicleOptions.map(opt => (
                <SelectionCard key={opt.value} {...opt} selected={form.vehicle_type === opt.value} onClick={() => updateField('vehicle_type', opt.value)} />
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: AGE */}
        {step === 2 && (
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Quel est votre âge ?</h3>
            <p className="text-gray-500 text-sm mb-5">Cela nous permet de trouver les tarifs adaptés à votre profil</p>
            <div className="flex flex-col gap-3">
              {ageOptions.map(opt => (
                <SelectionCard key={opt.value} {...opt} selected={form.driver_age === opt.value} onClick={() => updateField('driver_age', opt.value)} />
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: LICENSE */}
        {step === 3 && (
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Ancienneté de votre permis de conduire</h3>
            <p className="text-gray-500 text-sm mb-5">Les assureurs tiennent compte de votre expérience</p>
            <div className="flex flex-col gap-3">
              {licenseOptions.map(opt => (
                <SelectionCard key={opt.value} {...opt} selected={form.license_type === opt.value} onClick={() => updateField('license_type', opt.value)} />
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: ZIP CODE */}
        {step === 4 && (
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Quel est votre code postal ?</h3>
            <p className="text-gray-500 text-sm mb-5">Les tarifs varient selon votre département</p>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" maxLength={5} placeholder="Ex. 75001" value={form.postal_code}
                onChange={e => updateField('postal_code', e.target.value.replace(/\D/g, ''))}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl text-lg font-bold outline-none focus:border-blue-600" />
            </div>
          </div>
        )}

        {/* STEP 5: CONTACT (MATCHES BOLT IMAGE 4) */}
        {step === 5 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900 mb-1">Vos informations de contact</h3>
            <p className="text-gray-500 text-sm mb-5">Pour que notre équipe puisse vous contacter rapidement</p>
            
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Jean Dupont" value={form.full_name} onChange={e => updateField('full_name', e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-600 font-medium" />
            </div>

            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="tel" placeholder="+33 6 12 34 56 78" value={form.phone} onChange={e => updateField('phone', e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-600 font-medium" />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="email" placeholder="votre@email.fr" value={form.email} onChange={e => updateField('email', e.target.value)}
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl outline-none focus:border-blue-600 font-medium" />
            </div>
            
            <label className="flex items-start gap-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <input type="checkbox" checked={form.gdpr_consent} onChange={e => updateField('gdpr_consent', e.target.checked)} className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600" />
              <span className="text-[11px] text-gray-500 leading-relaxed">
                J&apos;accepte que mes données personnelles soient utilisées par AutoProtect.fr et ses partenaires assureurs pour me contacter avec des offres d&apos;assurance auto adaptées. Voir notre <span className="text-blue-600 underline cursor-pointer">politique de confidentialite</span>.
              </span>
            </label>

            <div className="flex items-center gap-2 pt-2">
              <Lock className="w-4 h-4 text-gray-400" />
              <span className="text-[11px] text-gray-400 font-medium">Connexion sécurisée SSL — Vos données sont en sécurité</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-8">
        {step > 1 && (
          <button type="button" onClick={prevStep} className="flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all">
            <ChevronLeft className="w-4 h-4" /> Retour
          </button>
        )}
        <button type="button" onClick={nextStep} className="cta-button flex-1 flex items-center justify-center gap-2 text-white font-bold py-4 rounded-xl shadow-lg">
          {step === TOTAL_STEPS ? <>Recevoir mes devis gratuits <CheckCircle className="w-5 h-5" /></> : <>Continuer <ChevronRight className="w-5 h-5" /></>}
        </button>
      </div>
    </div>
  );
}