import React, { useState } from 'react';
import { 
  Percent, 
  Check, 
  Sparkles, 
  HelpCircle, 
  ShieldCheck, 
  Calculator,
  ArrowRight
} from 'lucide-react';
import { EducationLevel } from '../types';

interface PricingSectionProps {
  onOpenMatchingWizard: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenMatchingWizard }) => {
  const [calcLevel, setCalcLevel] = useState<EducationLevel>('college');
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(2);

  const baseRates: Record<EducationLevel, { label: string; grossRate: number; desc: string }> = {
    primaire: {
      label: 'Primaire (CP au CM2)',
      grossRate: 32,
      desc: 'Apprentissage de la lecture, bases du calcul, éveil et aide aux devoirs quotidienne.'
    },
    college: {
      label: 'Collège (6ème à 3ème)',
      grossRate: 36,
      desc: 'Consolidation méthodologique, préparation au Brevet des Collèges et autonomie.'
    },
    lycee: {
      label: 'Lycée (2nde, 1ère, Terminale)',
      grossRate: 40,
      desc: 'Spécialités exigeantes (Maths, PC, NSI, HGGSP, HLP), Baccalauréat et Grand Oral.'
    },
    superieur: {
      label: 'Supérieur & Concours',
      grossRate: 48,
      desc: 'Classes Prépa (CPGE), PASS/LAS Médecine, Droit, Écoles de commerce, Partiels.'
    },
    adulte: {
      label: 'Reconversion & Adulte',
      grossRate: 42,
      desc: 'Remise à niveau, perfectionnement en langues, concours CRPE et certifications.'
    }
  };

  const selectedTier = baseRates[calcLevel];
  const grossMonthly = selectedTier.grossRate * hoursPerWeek * 4;
  const netMonthly = Math.round(grossMonthly * 0.5);
  const netHourly = Math.round(selectedTier.grossRate * 0.5);

  return (
    <section id="tarifs" className="py-20 bg-[#FAF7F2] border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3E0] text-[#A8452D] text-xs font-bold uppercase tracking-wider border border-[#E8DDCD]">
            <Percent className="w-3.5 h-3.5 text-[#A8452D]" />
            <span>Tarifs Clairs & Avance Immédiate 50%</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Une tarification transparente, sans frais cachés
          </h2>

          <p className="text-base text-[#554048]">
            Grâce à notre agrément Services à la Personne (SAP) et au partenariat URSSAF, vous bénéficiez immédiatement de 50% de crédit d’impôt déduit à la source.
          </p>
        </div>

        {/* Urssaf Banner */}
        <div className="mt-10 p-6 rounded-3xl bg-gradient-to-r from-[#5B132B] to-[#7A1D3D] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-14 h-14 rounded-2xl bg-gold-400/20 text-gold-300 flex items-center justify-center font-bold text-2xl flex-shrink-0 mx-auto md:mx-0">
              -50%
            </div>
            <div>
              <div className="text-base font-bold text-white flex items-center justify-center md:justify-start gap-2">
                <span>Avance Immédiate du Crédit d'Impôt</span>
                <span className="text-[10px] bg-emerald-500 text-white font-semibold px-2 py-0.5 rounded-full">Actif</span>
              </div>
              <p className="text-xs text-powder-200 mt-1">
                Aucune avance de trésorerie ! Si votre heure de cours est à 36€, seuls <strong>18€ sont prélevés</strong> sur votre compte bancaire lors du paiement.
              </p>
            </div>
          </div>

          <div className="text-xs text-powder-300 bg-black/20 p-3 rounded-2xl border border-white/10 flex-shrink-0 text-center">
            Service officiel de l'URSSAF & DGFIP
          </div>
        </div>

        {/* 3 Pricing Packages Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          {/* Card 1: À la Carte */}
          <div className="bg-white rounded-3xl p-7 border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#554048] uppercase tracking-wider">Formule Liberté</span>
                <h3 className="font-display font-bold text-xl text-[#460E21]">À la carte</h3>
                <p className="text-xs text-[#554048]">Idéal pour un besoin ponctuel ou une révision avant un devoir sur table.</p>
              </div>

              <div className="pt-2 border-t border-[#F3ECE1]">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold font-display text-[#5B132B]">Dès 16€</span>
                  <span className="text-xs text-gray-500 font-medium">/h net</span>
                </div>
                <div className="text-[11px] text-gray-400 font-medium">
                  Soit 32€ brut avant crédit d'impôt
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#460E21]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Sans aucun engagement de durée</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Tutrice diplômée et vérifiée</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Paiement à chaque fin de cours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Garantie satisfait ou remboursé</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenMatchingWizard}
              className="w-full py-3 rounded-xl border border-[#DEB4C1] text-[#5B132B] hover:bg-[#F7EBEF] font-bold text-xs cursor-pointer transition-colors"
            >
              Choisir la formule liberté
            </button>
          </div>

          {/* Card 2: Forfait Trimestriel (POPULAR) */}
          <div className="bg-[#FCFAF6] rounded-3xl p-7 border-2 border-[#5B132B] shadow-xl flex flex-col justify-between space-y-6 relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#5B132B] text-white text-[10px] font-bold px-3.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow">
              <Sparkles className="w-3 h-3 text-gold-300" />
              Formule Recommandée (-10%)
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#A8452D] uppercase tracking-wider">Formule Trimestre</span>
                <h3 className="font-display font-bold text-xl text-[#460E21]">Suivi Régulier</h3>
                <p className="text-xs text-[#554048]">Pour ancrer de vraies méthodes de travail et observer un bond significatif des notes.</p>
              </div>

              <div className="pt-2 border-t border-[#F3ECE1]">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold font-display text-[#5B132B]">Dès 14,40€</span>
                  <span className="text-xs text-gray-500 font-medium">/h net</span>
                </div>
                <div className="text-[11px] text-[#A8452D] font-semibold">
                  Remise de 10% sur le pack 24h de cours
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#460E21]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Même tutrice dédiée toute l'année</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Bilan pédagogique mensuel complet</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Support devoirs par messagerie inclus</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Paiement échelonné en 3x sans frais</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenMatchingWizard}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] text-white font-bold text-xs shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Réserver mon forfait régulier
            </button>
          </div>

          {/* Card 3: Forfait Annuel / Examens */}
          <div className="bg-white rounded-3xl p-7 border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#554048] uppercase tracking-wider">Formule Objectif Mention</span>
                <h3 className="font-display font-bold text-xl text-[#460E21]">Pack Réussite 2026</h3>
                <p className="text-xs text-[#554048]">Préparation intensive au Brevet, Baccalauréat, Concours PASS ou CPGE.</p>
              </div>

              <div className="pt-2 border-t border-[#F3ECE1]">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold font-display text-[#5B132B]">Dès 13,60€</span>
                  <span className="text-xs text-gray-500 font-medium">/h net</span>
                </div>
                <div className="text-[11px] text-[#A8452D] font-semibold">
                  Remise de 15% sur le pack 48h de cours
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#460E21]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Examens blancs corrigés avec barème</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Coaching gestion du stress & oral</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Accès prioritaire aux stages de vacances</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Échelonnement mensuel sans frais</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenMatchingWizard}
              className="w-full py-3 rounded-xl border border-[#DEB4C1] text-[#5B132B] hover:bg-[#F7EBEF] font-bold text-xs cursor-pointer transition-colors"
            >
              Choisir le pack Réussite
            </button>
          </div>

        </div>

        {/* Interactive Tax Credit Simulator */}
        <div className="mt-16 p-8 rounded-3xl bg-white border border-[#E8DDCD] shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-[#A8452D] uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4 text-[#5B132B]" />
            <span>Simulateur en temps réel</span>
          </div>

          <h3 className="font-display text-2xl font-bold text-[#460E21] mb-6">
            Calculez votre reste à charge mensuel avec l'Avance Immédiate
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Controls */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-2">Niveau scolaire de l'élève</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(Object.keys(baseRates) as EducationLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setCalcLevel(lvl)}
                      className={`p-2.5 rounded-xl text-xs font-semibold border cursor-pointer text-left ${
                        calcLevel === lvl
                          ? 'bg-[#5B132B] text-white border-[#5B132B]'
                          : 'bg-[#FAF7F2] text-[#554048] border-[#DEB4C1] hover:bg-[#F7EBEF]'
                      }`}
                    >
                      {baseRates[lvl].label.split('(')[0].trim()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-[#460E21]">Volume hebdomadaire :</label>
                  <span className="text-xs font-bold text-[#5B132B]">{hoursPerWeek} heure{hoursPerWeek > 1 ? 's' : ''} par semaine</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  step="0.5"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-[#5B132B] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>1h/semaine (Léger)</span>
                  <span>2h/semaine (Recommandé)</span>
                  <span>4h+/semaine (Intensif)</span>
                </div>
              </div>

              <p className="text-xs text-[#554048] italic">
                {selectedTier.desc}
              </p>
            </div>

            {/* Live Result Box */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#FAF7F2] to-[#F7EBEF] p-6 rounded-3xl border border-[#DEB4C1] space-y-4">
              <div className="text-xs font-bold text-[#5B132B] uppercase tracking-wider">
                Récapitulatif mensuel estimé
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#554048]">
                  <span>Montant brut initial :</span>
                  <span className="line-through">{grossMonthly}€ / mois</span>
                </div>

                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Déduction Urssaf 50% (Crédit d'impôt) :</span>
                  <span>- {netMonthly}€ / mois</span>
                </div>

                <div className="pt-3 border-t border-[#DEB4C1] flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-[#460E21] font-bold block">Votre reste à charge réel :</span>
                    <span className="text-[11px] text-gray-500">Soit {netHourly}€ / heure</span>
                  </div>
                  <span className="font-display text-3xl font-extrabold text-[#5B132B]">
                    {netMonthly}€ <span className="text-xs font-normal text-gray-500">/mois</span>
                  </span>
                </div>
              </div>

              <button
                onClick={onOpenMatchingWizard}
                className="w-full py-3 rounded-xl bg-[#5B132B] hover:bg-[#460E21] text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Demander cette formule</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
