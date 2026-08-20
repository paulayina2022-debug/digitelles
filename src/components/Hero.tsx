import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  Search, 
  Star, 
  GraduationCap, 
  HeartHandshake, 
  Award,
  CheckCircle2,
  Clock,
  Percent
} from 'lucide-react';
import { EducationLevel } from '../types';

interface HeroProps {
  onSearch: (subject: string, level: EducationLevel | 'all', postalCode: string) => void;
  onOpenMatchingWizard: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, onOpenMatchingWizard }) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel | 'all'>('all');
  const [locationInput, setLocationInput] = useState<string>('');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedSubject, selectedLevel, locationInput);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-[#FDF8F5] border-b border-[#E8D3D1]">
      {/* Subtle decorative background shapes */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-[#FAF2EE] rounded-full blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-[#F3E4E2] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF2EE] border border-[#E8D3D1] text-[#6D213C] text-xs font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#B35D4C] animate-pulse" />
              <span>Plateforme 100% Féminine de Soutien Scolaire & Tutorat</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#4A2C2C] font-display leading-[1.15]">
              L'excellence scolaire et la sérénité dans un cadre{' '}
              <span className="relative inline-block text-[#B35D4C] italic font-serif">
                100% féminin
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#B35D4C]/40" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M0,0 Q50,12 100,0" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>

            {/* Subtitle / Context description */}
            <p className="text-base sm:text-lg text-[#554048] leading-relaxed max-w-2xl font-normal">
              Digitelles met en relation des tutrices diplômées et certifiées avec des élèves (filles du primaire au supérieur, et femmes en reconversion) pour des cours à domicile fondés sur la bienveillance, la sécurité absolue et l'émancipation intellectuelle.
            </p>

            {/* Key Trust Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-sm text-[#4A2C2C]">
                <ShieldCheck className="w-5 h-5 text-[#2D5A27] flex-shrink-0" />
                <span><strong>Casier judiciaire & diplômes vérifiés</strong></span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#4A2C2C]">
                <Percent className="w-5 h-5 text-[#B35D4C] flex-shrink-0" />
                <span><strong>50% de crédit d'impôt immédiat</strong></span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#4A2C2C]">
                <HeartHandshake className="w-5 h-5 text-[#6D213C] flex-shrink-0" />
                <span><strong>Cadre rassurant & sans jugement</strong></span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#4A2C2C]">
                <Award className="w-5 h-5 text-[#B35D4C] flex-shrink-0" />
                <span><strong>Premier cours satisfait ou remboursé</strong></span>
              </div>
            </div>

            {/* Interactive Quick Search Card */}
            <div className="bg-white p-5 sm:p-6 rounded-[24px] border border-[#E8D3D1] shadow-sm mt-4">
              <div className="text-xs font-bold text-[#6D213C] uppercase tracking-wider mb-3.5 flex items-center gap-2">
                <Search className="w-4 h-4 text-[#B35D4C]" />
                <span>Trouvez votre tutrice idéale en 3 clics</span>
              </div>

              <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Matière Select */}
                <div>
                  <label className="block text-xs font-semibold text-[#4A2C2C] mb-1.5">Matière</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full text-sm bg-[#FAF2EE] border border-[#E8D3D1] rounded-xl px-3 py-2.5 text-[#4A2C2C] focus:ring-2 focus:ring-[#B35D4C] focus:border-transparent outline-none transition-all"
                  >
                    <option value="all">Toutes les matières</option>
                    <option value="Mathématiques">Mathématiques</option>
                    <option value="Français & Littérature">Français & Littérature</option>
                    <option value="Physique-Chimie">Physique-Chimie</option>
                    <option value="Anglais">Anglais</option>
                    <option value="SVT & Biologie">SVT & Biologie</option>
                    <option value="Philosophie & Humanités">Philosophie & Humanités</option>
                    <option value="Aide aux devoirs & Méthodologie">Aide aux devoirs</option>
                    <option value="Informatique & Programmation">Informatique & Code</option>
                    <option value="Piano & Éveil Musical">Piano & Musique</option>
                    <option value="Remise à niveau & Formation Adulte">Reconversion & Adultes</option>
                  </select>
                </div>

                {/* Niveau Select */}
                <div>
                  <label className="block text-xs font-semibold text-[#4A2C2C] mb-1.5">Niveau scolaire</label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value as EducationLevel | 'all')}
                    className="w-full text-sm bg-[#FAF2EE] border border-[#E8D3D1] rounded-xl px-3 py-2.5 text-[#4A2C2C] focus:ring-2 focus:ring-[#B35D4C] focus:border-transparent outline-none transition-all"
                  >
                    <option value="all">Tous les niveaux</option>
                    <option value="primaire">Primaire (CP à CM2)</option>
                    <option value="college">Collège (6ème à 3ème)</option>
                    <option value="lycee">Lycée (2nde, 1ère, Terminale)</option>
                    <option value="superieur">Supérieur & Concours</option>
                    <option value="adulte">Adulte & Reconversion</option>
                  </select>
                </div>

                {/* Ville / Code postal & CTA */}
                <div>
                  <label className="block text-xs font-semibold text-[#4A2C2C] mb-1.5">Ville ou Code Postal</label>
                  <input
                    type="text"
                    placeholder="Ex: 75014, Lyon, Lille..."
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="w-full text-sm bg-[#FAF2EE] border border-[#E8D3D1] rounded-xl px-3 py-2.5 text-[#4A2C2C] placeholder:text-[#4A2C2C]/50 focus:ring-2 focus:ring-[#B35D4C] focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div className="sm:col-span-3 flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#B35D4C] hover:bg-[#9E4E3E] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer"
                  >
                    <Search className="w-4 h-4 text-[#D4AF37]" />
                    <span>Afficher les tutrices disponibles</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenMatchingWizard}
                    className="w-full sm:w-auto text-xs font-semibold text-[#6D213C] hover:text-[#B35D4C] flex items-center justify-center gap-1.5 underline decoration-[#E8D3D1] underline-offset-4 cursor-pointer py-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Besoin d'un conseil ? Lancer le questionnaire d'orientation guidé</span>
                  </button>
                </div>
              </form>
            </div>

          </div>

          {/* Right Column: Hero Visual & Verified Tutors Spotlight */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card with Real Imagery */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=900"
                  alt="Tutrice et élève travaillant en toute sérénité à domicile"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2C]/90 via-[#4A2C2C]/30 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium text-[#D4AF37] mb-2 w-fit">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Séance à domicile à Paris 15e
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug">
                    « Sarah a redonné à ma fille l'envie et le goût d'exceller en sciences. »
                  </h3>
                  <p className="text-xs text-[#FAF2EE] mt-1">
                    Nathalie L., maman de Léa (1ère Spé Maths)
                  </p>
                </div>
              </div>

              {/* Floating Verified Tutor Badge #1 */}
              <div className="absolute -top-4 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#E8D3D1] shadow-lg flex items-center gap-3 animate-fade-in">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
                  alt="Dr. Sarah Benali"
                  className="w-12 h-12 rounded-xl object-cover border-2 border-[#6D213C]"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-xs text-[#4A2C2C]">Dr. Sarah B.</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2D5A27]" />
                  </div>
                  <p className="text-[11px] text-[#B35D4C] font-medium">Doctorat Mathématiques (Sorbonne)</p>
                  <div className="flex items-center gap-1 text-[11px] text-[#C58B3A] font-semibold mt-0.5">
                    <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                    <span>4.98/5 (47 avis vérifiés)</span>
                  </div>
                </div>
              </div>

              {/* Floating Tax Credit Badge #2 */}
              <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-gradient-to-br from-[#6D213C] to-[#4A2C2C] text-white p-3.5 rounded-2xl shadow-xl border border-white/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center font-bold text-base">
                  50%
                </div>
                <div>
                  <div className="text-xs font-bold text-white leading-tight">Crédit d'impôt immédiat</div>
                  <div className="text-[11px] text-[#FAF2EE]">Un cours à 38€ ne coûte que 19€</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 3 Core Highlights Bar below Hero */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-[#E8D3D1]">
          
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E8D3D1] shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF2EE] text-[#6D213C] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-[#4A2C2C]">Sérénité & Sécurité 100%</h4>
              <p className="text-xs text-[#554048] mt-1 leading-relaxed">
                Intervenantes exclusivement féminines, identité contrôlée, casier judiciaire n°3 vierge et références vérifiées avant toute mission.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E8D3D1] shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF2EE] text-[#B35D4C] flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-[#4A2C2C]">Excellence Académique</h4>
              <p className="text-xs text-[#554048] mt-1 leading-relaxed">
                Tutrices issues des plus grandes universités, ENS, Sciences Po, grandes écoles d'ingénieurs et agrégées de l'Éducation Nationale.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E8D3D1] shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF2EE] text-[#6D213C] flex items-center justify-center flex-shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-[#4A2C2C]">Bienveillance & Modèles</h4>
              <p className="text-xs text-[#554048] mt-1 leading-relaxed">
                Une approche sans pression, propice au déblocage des freins psychologiques et à l'autonomie pérenne des jeunes filles et des femmes.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
