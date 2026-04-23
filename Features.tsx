export default function Features() {
  const steps = [
    { title: "Rapide", desc: "Obtenez vos tarifs en moins de 2 minutes." },
    { title: "Gratuit", desc: "Aucun frais de dossier, service 100% gratuit." },
    { title: "Économique", desc: "Économisez en moyenne 250€ sur votre contrat." }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
        {steps.map((step, i) => (
          <div key={i} className="p-6 rounded-xl bg-gray-50 border border-gray-100">
            <div className="text-blue-600 text-3xl mb-4 font-bold">{i + 1}</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">{step.title}</h3>
            <p className="text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}