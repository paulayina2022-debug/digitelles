import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  Phone, 
  Mail, 
  Lock, 
  Percent, 
  CheckCircle2 
} from 'lucide-react';

interface FooterProps {
  onOpenTutorApplication: () => void;
  onOpenMatchingWizard: () => void;
  onOpenFamilyDashboard: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenTutorApplication,
  onOpenMatchingWizard,
  onOpenFamilyDashboard
}) => {
  return (
    <footer className="bg-[#2D0915] text-[#FAF7F2] pt-16 pb-12 border-t border-[#460E21]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Brand & Reassurance Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-center">
          
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7A1D3D] to-[#A8452D] flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5 text-gold-300" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Digitelles
              </span>
            </div>
            <p className="text-xs text-powder-200 leading-relaxed max-w-md">
              La première plateforme française de cours particuliers à domicile 100% féminine. Un sanctuaire d'apprentissage bienveillant, sécurisé et valorisant pour les filles et les femmes.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div className="font-bold text-white">100% Vérifiées</div>
              <div className="text-[11px] text-powder-300">Casier B3 & Diplômes</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <Percent className="w-5 h-5 text-gold-400" />
              <div className="font-bold text-white">-50% Déductibles</div>
              <div className="text-[11px] text-powder-300">Avance Urssaf immédiate</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1 col-span-2 sm:col-span-1">
              <Lock className="w-5 h-5 text-rose-300" />
              <div className="font-bold text-white">Organisme Agréé</div>
              <div className="text-[11px] text-powder-300">Services à la Personne</div>
            </div>
          </div>

        </div>

        {/* Navigation Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          
          {/* Col 1: Concept & Sécurité */}
          <div className="space-y-3">
            <h4 className="font-bold text-gold-400 uppercase tracking-wider text-[11px]">
              Notre Concept
            </h4>
            <ul className="space-y-2 text-powder-200">
              <li><a href="#concept" className="hover:text-white transition-colors">Pourquoi 100% féminin ?</a></li>
              <li><a href="#securite" className="hover:text-white transition-colors">Sécurité & 5 Vérifications</a></li>
              <li><a href="#securite" className="hover:text-white transition-colors">Charte Éthique & Déontologie</a></li>
              <li><a href="#temoignages" className="hover:text-white transition-colors">Avis & Témoignages mères</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">Conseils & Parentalité</a></li>
            </ul>
          </div>

          {/* Col 2: Matières Phares */}
          <div className="space-y-3">
            <h4 className="font-bold text-gold-400 uppercase tracking-wider text-[11px]">
              Matières & Niveaux
            </h4>
            <ul className="space-y-2 text-powder-200">
              <li><a href="#matieres" className="hover:text-white transition-colors">Mathématiques & Spé Maths</a></li>
              <li><a href="#matieres" className="hover:text-white transition-colors">Français & Bac de Français</a></li>
              <li><a href="#matieres" className="hover:text-white transition-colors">Physique-Chimie & SVT</a></li>
              <li><a href="#matieres" className="hover:text-white transition-colors">Anglais & Langues Vivantes</a></li>
              <li><a href="#matieres" className="hover:text-white transition-colors">Aide aux devoirs (Primaire/Collège)</a></li>
              <li><a href="#matieres" className="hover:text-white transition-colors">PASS Santé & Prépa Concours</a></li>
            </ul>
          </div>

          {/* Col 3: Services & Espaces */}
          <div className="space-y-3">
            <h4 className="font-bold text-gold-400 uppercase tracking-wider text-[11px]">
              Espaces & Tarifs
            </h4>
            <ul className="space-y-2 text-powder-200">
              <li><a href="#tarifs" className="hover:text-white transition-colors">Grille tarifaire & Formules</a></li>
              <li><a href="#tarifs" className="hover:text-white transition-colors">Simulateur Crédit d'impôt</a></li>
              <li>
                <button onClick={onOpenFamilyDashboard} className="hover:text-white transition-colors text-left cursor-pointer">
                  Espace Famille & Factures
                </button>
              </li>
              <li>
                <button onClick={onOpenTutorApplication} className="hover:text-white transition-colors text-left cursor-pointer text-gold-300 font-semibold">
                  Devenir Tutrice (Recrutement)
                </button>
              </li>
              <li><a href="#faq" className="hover:text-white transition-colors">Foire aux questions</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Support */}
          <div className="space-y-3">
            <h4 className="font-bold text-gold-400 uppercase tracking-wider text-[11px]">
              Assistance & Contact
            </h4>
            <div className="space-y-2 text-powder-200">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <a href="tel:0184805200" className="font-bold text-white hover:text-gold-300">01 84 80 52 00</a>
              </p>
              <p className="text-[11px] text-powder-300">Lun - Sam : 9h00 - 19h00</p>
              <p className="flex items-center gap-2 pt-1">
                <Mail className="w-3.5 h-3.5 text-gold-400" />
                <span>contact@digitelles.fr</span>
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenMatchingWizard}
                  className="px-4 py-2 rounded-xl bg-[#A8452D] hover:bg-[#C25E47] text-white font-bold text-[11px] shadow transition-colors cursor-pointer"
                >
                  Trouver ma tutrice
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Accreditations */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-powder-300">
          <div>
            © {new Date().getFullYear()} Digitelles France SAS — Organisme de Services à la Personne agréé par l'État (SAP/N°893240).
          </div>

          <div className="flex flex-wrap gap-4 text-powder-300">
            <span className="hover:text-white cursor-pointer">Mentions Légales</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Politique de Confidentialité (RGPD)</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Conditions Générales de Service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Accessibilité : Conforme</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
