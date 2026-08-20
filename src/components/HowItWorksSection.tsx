import React from 'react';
import { 
  ClipboardList, 
  UserCheck, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Check, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';

interface HowItWorksSectionProps {
  onOpenMatchingWizard: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onOpenMatchingWizard }) => {
  const steps = [
    {
      number: '01',
      title: 'Expression de votre besoin',
      subtitle: 'En 2 minutes chrono',
      description: 'Remplissez notre questionnaire en ligne ou échangez directement par téléphone avec l’une de nos conseillères pédagogiques dédiées aux familles.',
      details: [
        'Analyse des points de blocage scolaires',
        'Prise en compte des sensibilités familiales',
        'Choix du rythme (hebdomadaire ou intensif)'
      ],
      icon: ClipboardList,
      color: 'from-[#5B132B] to-[#7A1D3D]'
    },
    {
      number: '02',
      title: 'Sélection & Présentation de votre Tutrice',
      subtitle: 'Matching affinitaire sur-mesure',
      description: 'Nous sélectionnons la tutrice certifiée dont l’expertise académique, la localisation et le style pédagogique correspondent parfaitement à votre fille.',
      details: [
        'Profil 100% vérifié (diplômes & casier B3)',
        'Consultation préalable de son dossier complet',
        'Validation par les parents avant le 1er cours'
      ],
      icon: UserCheck,
      color: 'from-[#A8452D] to-[#C25E47]'
    },
    {
      number: '03',
      title: 'Le Premier Cours Découverte',
      subtitle: 'Satisfait ou 100% remboursé',
      description: 'La tutrice se déplace à votre domicile pour une séance inaugurale : diagnostic des acquis, mise en confiance et établissement d’un plan de travail.',
      details: [
        'Création d’un climat bienveillant immédiat',
        'Sans aucun engagement de durée',
        'Remplacement immédiat si le feeling ne passe pas'
      ],
      icon: Sparkles,
      color: 'from-[#5B132B] to-[#A8452D]'
    },
    {
      number: '04',
      title: 'Suivi Régulier & Progression',
      subtitle: 'Compte-rendu à chaque séance',
      description: 'Après chaque cours, la tutrice vous transmet un bilan détaillé. Vous suivez les progrès, l’autonomie acquise et l’évolution des notes sur votre Espace Famille.',
      details: [
        'Rapports de séances consultables en ligne',
        'Ajustement des objectifs avant les examens',
        'Attestation fiscale URSSAF 50% automatisée'
      ],
      icon: TrendingUp,
      color: 'from-[#460E21] to-[#5B132B]'
    }
  ];

  return (
    <section id="fonctionnement" className="py-20 bg-[#FAF7F2] border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>Un Parcours Simple & Transparent</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Comment fonctionne Digitelles ?
          </h2>

          <p className="text-base text-[#554048]">
            De votre première prise de contact au bilan de fin d'année, nous vous garantissons une expérience fluide, sécurisante et sans tracas administratif.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-3xl p-6 border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-lg flex flex-col justify-between relative group"
              >
                {/* Step number badge */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-display font-extrabold text-2xl text-[#DEB4C1]">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-[#460E21]">
                      {step.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#A8452D] mt-0.5">
                      {step.subtitle}
                    </p>
                    <p className="text-xs text-[#554048] mt-2 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Details Checkmarks */}
                <div className="pt-4 mt-4 border-t border-[#F3ECE1] space-y-1.5">
                  {step.details.map((d, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-1.5 text-[11px] text-[#460E21]">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Contact Help Bar */}
        <div className="mt-12 p-6 rounded-3xl bg-[#FCFAF6] border border-[#E8DDCD] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#460E21]">Vous préférez échanger de vive voix ?</div>
              <div className="text-xs text-[#554048]">Nos conseillères sont à votre écoute au <strong>01 84 80 52 00</strong> (Appel non surtaxé, lun-sam 9h-19h)</div>
            </div>
          </div>

          <button
            onClick={onOpenMatchingWizard}
            className="px-6 py-2.5 rounded-xl bg-[#5B132B] hover:bg-[#460E21] text-white text-xs font-bold shadow-xs hover:shadow transition-all flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <span>Démarrer maintenant</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold-300" />
          </button>
        </div>

      </div>
    </section>
  );
};
