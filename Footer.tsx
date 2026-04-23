import { Shield, Lock, ExternalLink } from 'lucide-react';

const partners = ['AXA', 'Allianz', 'MAIF', 'Groupama', 'Macif', 'GMF', 'Aviva', 'April'];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4">
        <div className="py-10 border-b border-gray-800">
          <p className="text-center text-gray-500 text-sm font-medium mb-5 uppercase tracking-wider">Nos assureurs partenaires</p>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map(p => (
              <span key={p} className="bg-gray-800 text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium">{p}</span>
            ))}
            <span className="bg-gray-800 text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium">+12 autres</span>
          </div>
        </div>

        <div className="py-10 grid sm:grid-cols-3 gap-8 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-extrabold text-lg">AutoProtect<span className="text-orange-400">.fr</span></span>
            </div>
            <p className="text-sm leading-relaxed">
              Comparateur d&apos;assurance auto en ligne. Service gratuit, sans engagement, disponible partout en France.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Liens utiles</h4>
            <ul className="space-y-2 text-sm">
              {['Mentions légales', 'Politique de confidentialité', 'Gestion des cookies', 'Conditions générales', 'Nous contacter'].map(link => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                    {link} <ExternalLink className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>01 80 00 00 00</p>
              <p>contact@autoprotect.fr</p>
              <p>Lun – Ven : 9h – 19h</p>
              <p>Sam : 10h – 17h</p>
            </div>
          </div>
        </div>

        <div className="py-6 space-y-4">
          <div className="bg-gray-800 rounded-xl p-4 text-xs leading-relaxed text-gray-500">
            <div className="flex items-start gap-2">
              <Lock className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-gray-300 font-semibold">Conformité RGPD — Protection de vos données :</span>{' '}
                Les informations collectées via ce formulaire sont utilisées dans le seul but de vous proposer des devis d&apos;assurance auto personnalisés. Elles sont transmises à nos partenaires assureurs agréés par l&apos;ACPR (Autorité de Contrôle Prudentiel et de Résolution). Conformément au Règlement Général sur la Protection des Données (RGPD - Règlement UE 2016/679) et à la loi Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression, de limitation du traitement et de portabilité de vos données. Pour exercer ces droits, contactez-nous à : dpo@autoprotect.fr. Vous avez également le droit d&apos;introduire une réclamation auprès de la CNIL (www.cnil.fr).
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <p>© 2024 AutoProtect.fr — Tous droits réservés</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3" /> SSL Sécurisé
              </span>
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3" /> RGPD Conforme
              </span>
              <span>ACPR Agréé</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}