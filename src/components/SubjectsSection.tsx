import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  CheckCircle2,
  GraduationCap
} from 'lucide-react';
import { SubjectItem, SubjectCategory, EducationLevel } from '../types';
import { SUBJECTS_LIST } from '../data/mockData';
import { DynamicIcon } from './DynamicIcon';

interface SubjectsSectionProps {
  onSelectSubject: (subjectName: string) => void;
}

export const SubjectsSection: React.FC<SubjectsSectionProps> = ({ onSelectSubject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLevelFilter, setActiveLevelFilter] = useState<string>('all');

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'Toutes les matières' },
    { id: 'scientifique', label: 'Sciences & Maths' },
    { id: 'litteraire', label: 'Français, Philo & Lettres' },
    { id: 'langues', label: 'Langues Vivantes' },
    { id: 'methodologie', label: 'Aide aux devoirs & Méthode' },
    { id: 'informatique', label: 'Informatique & Tech' },
    { id: 'concours', label: 'Reconversion & Concours' },
    { id: 'artistique', label: 'Musique & Arts' },
  ];

  const levelLabels: Record<EducationLevel, string> = {
    primaire: 'Primaire',
    college: 'Collège',
    lycee: 'Lycée',
    superieur: 'Supérieur',
    adulte: 'Adulte'
  };

  const filteredSubjects = SUBJECTS_LIST.filter((sub) => {
    const matchesCategory = activeCategory === 'all' || sub.category === activeCategory;
    const matchesLevel = activeLevelFilter === 'all' || sub.popularLevels.includes(activeLevelFilter as EducationLevel);
    return matchesCategory && matchesLevel;
  });

  return (
    <section id="matieres" className="py-20 bg-[#FAF7F2] border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3E0] text-[#A8452D] text-xs font-bold uppercase tracking-wider border border-[#E8DDCD]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Catalogue Pédagogique Complet</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Nos matières & niveaux d'accompagnement
          </h2>

          <p className="text-base text-[#554048]">
            Du CP aux classes préparatoires et à la reconversion professionnelle, nos tutrices maîtrisent les programmes officiels de l'Éducation Nationale et les exigences des concours.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mt-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#5B132B] text-white shadow-md'
                  : 'bg-white text-[#554048] border border-[#E8DDCD] hover:border-[#DEB4C1] hover:bg-[#F7EBEF]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Level Quick Toggle */}
        <div className="flex items-center justify-center gap-2 mt-4 text-xs font-medium text-[#554048]">
          <span className="text-gray-400">Filtrer par niveau :</span>
          {(['all', 'primaire', 'college', 'lycee', 'superieur', 'adulte'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setActiveLevelFilter(lvl)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                activeLevelFilter === lvl
                  ? 'bg-[#A8452D] text-white font-bold'
                  : 'bg-white/80 hover:bg-white text-[#554048] border border-[#E8DDCD]'
              }`}
            >
              {lvl === 'all' ? 'Tous' : levelLabels[lvl]}
            </button>
          ))}
        </div>

        {/* Subjects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filteredSubjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white rounded-3xl p-6 border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-lg flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#F7EBEF] text-[#5B132B] group-hover:bg-[#5B132B] group-hover:text-white transition-colors flex items-center justify-center shadow-xs">
                    <DynamicIcon name={subject.iconName} className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8452D] bg-[#FAF3E0] px-2.5 py-0.5 rounded-full border border-[#E8DDCD]">
                    {subject.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-[#460E21]">
                    {subject.name}
                  </h3>
                  <p className="text-xs text-[#554048] mt-1.5 leading-relaxed">
                    {subject.description}
                  </p>
                </div>

                {/* Popular Levels Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {subject.popularLevels.map((lvl) => (
                    <span
                      key={lvl}
                      className="text-[10px] font-semibold bg-[#F7EBEF] text-[#5B132B] px-2 py-0.5 rounded-md"
                    >
                      {levelLabels[lvl]}
                    </span>
                  ))}
                </div>

                {/* Subject Tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {subject.tags.map((tag) => (
                    <span key={tag} className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5 mt-4 border-t border-[#F3ECE1]">
                <button
                  onClick={() => onSelectSubject(subject.name)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#5B132B] bg-[#FCFAF6] hover:bg-[#5B132B] hover:text-white border border-[#DEB4C1] transition-all flex items-center justify-center gap-2 group-hover:border-[#5B132B] cursor-pointer"
                >
                  <span>Trouver une tutrice en {subject.name.split('&')[0].trim()}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pedagogical Approach Deep Dive */}
        <div className="mt-14 p-8 rounded-3xl bg-white border border-[#E8DDCD] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A8452D] uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-gold-500" />
                <span>La Méthode Digitelles</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Une pédagogie personnalisée, active et bienveillante
              </h3>
              <p className="text-xs text-[#554048] leading-relaxed">
                Apprendre ne consiste pas à répéter machinalement des formules. Nos tutrices adaptent leur méthode au profil cognitif et affectif de chaque élève.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-[#E8DDCD] space-y-1.5">
                <div className="font-bold text-xs text-[#5B132B] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  1. Dédramatisation de l'erreur
                </div>
                <p className="text-[11px] text-[#554048]">
                  L'erreur n'est plus une punition, mais un point de départ indispensable pour comprendre le raisonnement logique.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-[#E8DDCD] space-y-1.5">
                <div className="font-bold text-xs text-[#5B132B] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  2. Valorisation & Renforcement positif
                </div>
                <p className="text-[11px] text-[#554048]">
                  Chaque progrès est souligné pour reconstruire l'estime de soi scolaire, particulièrement fragilisée chez les jeunes filles.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-[#E8DDCD] space-y-1.5">
                <div className="font-bold text-xs text-[#5B132B] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  3. Fiches de synthèse actives
                </div>
                <p className="text-[11px] text-[#554048]">
                  Création systématique de fiches visuelles claires pour stimuler la mémorisation à long terme et l'autonomie.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-[#E8DDCD] space-y-1.5">
                <div className="font-bold text-xs text-[#5B132B] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  4. Bilan après chaque séance
                </div>
                <p className="text-[11px] text-[#554048]">
                  Les parents reçoivent un compte-rendu clair des notions abordées, des acquis et des exercices à consolider.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
