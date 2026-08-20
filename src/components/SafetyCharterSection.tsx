import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Lock, 
  UserCheck, 
  Award, 
  CheckCircle2, 
  HeartHandshake, 
  Download, 
  Eye, 
  X,
  Sparkles
} from 'lucide-react';

export const SafetyCharterSection: React.FC = () => {
  const [showCharterModal, setShowCharterModal] = useState<boolean>(false);

  const pillars = [
    {
      icon: UserCheck,
      title: '1. Contrôle d’identité strict',
      description: 'Vérification biométrique de la pièce d’identité, du justificatif de domicile récent et du statut légal de chaque intervenante avant toute validation de profil.',
      badge: '100% Certifié'
    },
    {
      icon: Lock,
      title: '2. Casier Judiciaire Bulletin n°3 Vierge',
      description: 'Exigence formelle et non négociable d’un extrait de casier judiciaire (bulletin n°3) vierge, réactualisé annuellement. Tolérance zéro.',
      badge: 'Contrôle Annuel'
    },
    {
      icon: Award,
      title: '3. Authentification des Diplômes',
      description: 'Vérification directe des attestations de diplômes (Licence, Master, Grandes Écoles, Doctorat, CRPE, Agrégation) auprès des universités et des rectorats.',
      badge: 'Bac+3 Minimum'
    },
    {
      icon: ShieldCheck,
      title: '4. Entretien Pédagogique en Situation',
      description: 'Test de mise en situation réelle avec nos inspectrices pédagogiques pour évaluer la patience, l’élocution, la clarté explicative et la bienveillance. Seules 12% des candidates sont retenues.',
      badge: 'Taux de sélection 12%'
    },
    {
      icon: HeartHandshake,
      title: '5. Signature de la Charte Éthique',
      description: 'Engagement solennel sur le respect de la confidentialité du foyer, la neutralité, la bienveillance absolue et l’interdiction stricte de toute forme de violence verbale ou de dévalorisation.',
      badge: 'Engagement Formel'
    }
  ];

  return (
    <section id="securite" className="py-20 bg-white border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Votre Sécurité : Notre Priorité Absolue</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Un protocole de vérification en 5 étapes rigoureuses
          </h2>

          <p className="text-base text-[#554048]">
            Faire entrer un professeur particulier à domicile exige une confiance totale. Découvrez les engagements stricts et les contrôles systématiques qui protègent votre foyer.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-[#FCFAF6] rounded-3xl p-6 border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-lg flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                      {p.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-[#460E21]">
                    {p.title}
                  </h3>

                  <p className="text-xs text-[#554048] leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Vérifié pour 100% de nos intervenantes</span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Charter Modal Trigger */}
          <div className="bg-gradient-to-br from-[#5B132B] to-[#7A1D3D] text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white/20 text-gold-300 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                La Charte Éthique Digitelles
              </h3>
              <p className="text-xs text-powder-200 leading-relaxed">
                Consultez l'ensemble des règles de déontologie, de respect de la vie privée et de pédagogie positive signées par chaque tutrice.
              </p>
            </div>

            <button
              onClick={() => setShowCharterModal(true)}
              className="w-full py-2.5 rounded-xl bg-white text-[#5B132B] hover:bg-[#FAF3E0] font-bold text-xs shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Consulter la Charte Éthique</span>
            </button>
          </div>
        </div>

        {/* Security Metric Counters */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-[#FAF7F2] border border-[#E8DDCD] text-center">
          <div className="p-3">
            <div className="font-display text-3xl font-extrabold text-[#5B132B]">100%</div>
            <div className="text-xs text-[#554048] mt-1 font-medium">Casier B3 & Diplômes vérifiés</div>
          </div>
          <div className="p-3">
            <div className="font-display text-3xl font-extrabold text-[#A8452D]">12%</div>
            <div className="text-xs text-[#554048] mt-1 font-medium">Taux d'admission des candidates</div>
          </div>
          <div className="p-3">
            <div className="font-display text-3xl font-extrabold text-[#5B132B]">4.98/5</div>
            <div className="text-xs text-[#554048] mt-1 font-medium">Note moyenne de satisfaction</div>
          </div>
          <div className="p-3">
            <div className="font-display text-3xl font-extrabold text-[#A8452D]">0</div>
            <div className="text-xs text-[#554048] mt-1 font-medium">Incident signalé depuis le lancement</div>
          </div>
        </div>

      </div>

      {/* Ethical Charter Modal */}
      {showCharterModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DDCD] relative space-y-5">
            
            <button
              onClick={() => setShowCharterModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#460E21]">
                  Charte Éthique & Déontologique Digitelles
                </h3>
                <p className="text-xs text-gray-500">Document contractuel signé par toutes nos enseignantes</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#554048] leading-relaxed max-h-80 overflow-y-auto pr-2">
              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DDCD]">
                <h4 className="font-bold text-[#5B132B] mb-1">Article 1 : Cadre 100% Féminin & Sérénité</h4>
                <p>L'intervenante s'engage à œuvrer exclusivement auprès d'apprenantes femmes et jeunes filles dans un esprit de sororité, de confiance réciproque et de respect des sensibilités individuelles et familiales.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DDCD]">
                <h4 className="font-bold text-[#5B132B] mb-1">Article 2 : Bienveillance & Interdiction du Jugement</h4>
                <p>Toute remarque dévalorisante, moquerie ou manifestation d'impatience est formellement bannie. La pédagogie Digitelles repose sur le renforcement positif et le droit inaliénable à l'erreur.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DDCD]">
                <h4 className="font-bold text-[#5B132B] mb-1">Article 3 : Intimité & Confidentialité du Foyer</h4>
                <p>L'intervenante respecte scrupuleusement les règles et l'intimité du foyer d'accueil. Tout élément de la vie privée découvert au cours de la mission reste strictement confidentiel.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DDCD]">
                <h4 className="font-bold text-[#5B132B] mb-1">Article 4 : Neutralité & Laïcité</h4>
                <p>Les cours se déroulent dans une stricte neutralité idéologique et religieuse, dans le seul but de la réussite et de l'émancipation académique de l'élève.</p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowCharterModal(false)}
                className="px-6 py-2.5 rounded-xl bg-[#5B132B] text-white font-bold text-xs hover:bg-[#460E21] cursor-pointer"
              >
                J'ai pris connaissance de la charte
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
