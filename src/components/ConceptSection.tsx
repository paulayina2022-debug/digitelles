import React from 'react';
import { 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  Lock, 
  GraduationCap, 
  Smile, 
  Check,
  ChevronRight
} from 'lucide-react';

interface ConceptSectionProps {
  onOpenMatchingWizard: () => void;
}

export const ConceptSection: React.FC<ConceptSectionProps> = ({ onOpenMatchingWizard }) => {
  const audiences = [
    {
      title: 'Parents d’élèves (filles du CP à la Terminale)',
      tag: 'Sérénité Familiale',
      description: 'L’assurance d’une tutrice de confiance franchissant votre porte, capable d’écouter, de motiver et d’inspirer votre fille sans pression ni jugement.',
      benefits: ['Confiance en soi restaurée', 'Suivi personnalisé après chaque cours', 'Modèle féminin positif et inspirant'],
      badgeColor: 'bg-[#F7EBEF] text-[#5B132B] border-[#DEB4C1]'
    },
    {
      title: 'Étudiantes (Supérieur, Prépa, PASS Médecine)',
      tag: 'Excellence & Mentorat',
      description: 'Un accompagnement méthodologique rigoureux avec des pairs et des tutrices ayant brillamment réussi les mêmes concours sélectifs.',
      benefits: ['Méthodes de travail intensives', 'Coaching anti-stress pour les partiels', 'Partage d’expérience directe de grandes écoles'],
      badgeColor: 'bg-[#FAF3E0] text-[#A8452D] border-[#E8DDCD]'
    },
    {
      title: 'Femmes adultes & Reconversion',
      tag: 'Émancipation Professionnelle',
      description: 'Remise à niveau en français, apprentissage des langues vivantes, programmation ou préparation de concours administratifs (CRPE, IRA).',
      benefits: ['Bienveillance et zéro jugement', 'Rythme adapté aux contraintes familiales', 'Apprentissage valorisant'],
      badgeColor: 'bg-[#EED6DE] text-[#5B132B] border-[#DEB4C1]'
    },
    {
      title: 'Familles attentives aux convenances personnelles',
      tag: 'Respect & Tranquillité',
      description: 'Pour toutes les familles dont les préférences personnelles, éducatives ou culturelles requièrent une intervenante exclusivement féminine à domicile.',
      benefits: ['Respect total de votre intimité', 'Cadre 100% transparent et garanti', 'Tutrices ponctuelles et courtoises'],
      badgeColor: 'bg-[#F7EBEF] text-[#A8452D] border-[#DEB4C1]'
    }
  ];

  return (
    <section id="concept" className="py-20 bg-white border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
            <Heart className="w-3.5 h-3.5 fill-[#5B132B]" />
            <span>Notre Vocation & Philosophie</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Pourquoi une plateforme de cours particuliers <br className="hidden sm:inline" />
            <span className="text-[#A8452D] italic">100% féminine</span> ?
          </h2>

          <p className="text-base text-[#554048] leading-relaxed">
            Chez Digitelles, nous croyons qu'un apprentissage réussi commence par un climat de sécurité psychologique et de sérénité absolue au sein du foyer. Ni militantisme, ni exclusion : simplement un espace dédié où chaque apprenante se sent pleinement légitime, écoutée et valorisée.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          {audiences.map((audience, idx) => (
            <div 
              key={idx}
              className="p-7 rounded-3xl bg-[#FCFAF6] border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-lg space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${audience.badgeColor}`}>
                    {audience.tag}
                  </span>
                  <span className="text-xs font-medium text-gray-400">0{idx + 1}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#460E21]">
                  {audience.title}
                </h3>

                <p className="text-sm text-[#554048] leading-relaxed">
                  {audience.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8DDCD]/80 space-y-2">
                <div className="text-xs font-bold text-[#5B132B] uppercase tracking-wider mb-1">
                  Bénéfices clés :
                </div>
                {audience.benefits.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-2 text-xs text-[#460E21]">
                    <Check className="w-4 h-4 text-[#A8452D] flex-shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Banner */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#460E21] to-[#7A1D3D] text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="font-display text-2xl font-bold text-white flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-6 h-6 text-gold-300" />
              Prête à offrir le meilleur cadre d'apprentissage ?
            </h3>
            <p className="text-sm text-powder-200 max-w-2xl">
              Faites le test sans aucun engagement : bénéficiez d'une mise en relation rapide avec une tutrice rigoureusement sélectionnée et vérifiée.
            </p>
          </div>

          <button
            onClick={onOpenMatchingWizard}
            className="px-6 py-3.5 rounded-xl bg-white text-[#5B132B] hover:bg-[#FAF3E0] font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 flex-shrink-0 cursor-pointer"
          >
            <span>Trouver ma tutrice idéale</span>
            <ChevronRight className="w-4 h-4 text-[#5B132B]" />
          </button>
        </div>

      </div>
    </section>
  );
};
