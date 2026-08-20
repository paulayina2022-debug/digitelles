import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Star, 
  MapPin, 
  GraduationCap, 
  Clock, 
  Filter, 
  Search, 
  Sparkles, 
  Percent, 
  Check, 
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';
import { Tutor, EducationLevel } from '../types';
import { INITIAL_TUTORS } from '../data/mockData';

interface TutorsSectionProps {
  onSelectTutor: (tutor: Tutor) => void;
  onOpenMatchingWizard: () => void;
  presetSubject?: string;
  presetLevel?: EducationLevel | 'all';
  presetLocation?: string;
}

export const TutorsSection: React.FC<TutorsSectionProps> = ({
  onSelectTutor,
  onOpenMatchingWizard,
  presetSubject = 'all',
  presetLevel = 'all',
  presetLocation = ''
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>(presetSubject);
  const [levelFilter, setLevelFilter] = useState<EducationLevel | 'all'>(presetLevel);
  const [searchLocation, setSearchLocation] = useState<string>(presetLocation);
  const [maxHourlyRate, setMaxHourlyRate] = useState<number>(55);
  const [showOnlyFeatured, setShowOnlyFeatured] = useState<boolean>(false);

  // Synchronize when presets change from hero search
  React.useEffect(() => {
    if (presetSubject) setSubjectFilter(presetSubject);
    if (presetLevel) setLevelFilter(presetLevel);
    if (presetLocation) setSearchLocation(presetLocation);
  }, [presetSubject, presetLevel, presetLocation]);

  const filteredTutors = useMemo(() => {
    return INITIAL_TUTORS.filter((tutor) => {
      // Subject filter
      const matchesSubject = subjectFilter === 'all' || tutor.subjects.some(s => s.toLowerCase().includes(subjectFilter.toLowerCase()));
      // Level filter
      const matchesLevel = levelFilter === 'all' || tutor.levels.includes(levelFilter as EducationLevel);
      // Location filter
      const matchesLocation = !searchLocation.trim() || 
        tutor.city.toLowerCase().includes(searchLocation.toLowerCase()) || 
        tutor.postalCode.includes(searchLocation.trim());
      // Price filter
      const matchesPrice = tutor.hourlyRate <= maxHourlyRate;
      // Featured filter
      const matchesFeatured = !showOnlyFeatured || tutor.featured;

      return matchesSubject && matchesLevel && matchesLocation && matchesPrice && matchesFeatured;
    });
  }, [subjectFilter, levelFilter, searchLocation, maxHourlyRate, showOnlyFeatured]);

  return (
    <section id="tutrices" className="py-20 bg-white border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Intervenantes 100% Vérifiées & Certifiées</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
              Découvrez nos tutrices d'exception
            </h2>

            <p className="text-base text-[#554048]">
              Chaque tutrice est rigoureusement auditée : contrôle d'identité, casier judiciaire n°3 vierge, vérification des diplômes auprès des universités et entretien pédagogique.
            </p>
          </div>

          <button
            onClick={onOpenMatchingWizard}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FCFAF6] hover:bg-[#F7EBEF] text-[#5B132B] font-bold text-xs sm:text-sm border border-[#DEB4C1] shadow-xs hover:shadow transition-all flex-shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>Laisser l'algorithme trouver ma tutrice</span>
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="mt-10 p-5 rounded-3xl bg-[#FAF7F2] border border-[#E8DDCD] shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-[#5B132B] uppercase tracking-wider mb-3">
            <SlidersHorizontal className="w-4 h-4 text-[#A8452D]" />
            <span>Filtres de recherche</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Subject Select */}
            <div>
              <label className="block text-xs font-semibold text-[#554048] mb-1">Matière</label>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] outline-none focus:ring-2 focus:ring-[#5B132B]"
              >
                <option value="all">Toutes les matières</option>
                <option value="Mathématiques">Mathématiques</option>
                <option value="Français & Littérature">Français & Littérature</option>
                <option value="Physique-Chimie">Physique-Chimie</option>
                <option value="Anglais">Anglais</option>
                <option value="SVT & Biologie">SVT & Biologie</option>
                <option value="Philosophie & Humanités">Philosophie</option>
                <option value="Aide aux devoirs & Méthodologie">Aide aux devoirs</option>
                <option value="Informatique & Programmation">Informatique & Code</option>
                <option value="Piano & Éveil Musical">Piano</option>
              </select>
            </div>

            {/* Level Select */}
            <div>
              <label className="block text-xs font-semibold text-[#554048] mb-1">Niveau</label>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as EducationLevel | 'all')}
                className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] outline-none focus:ring-2 focus:ring-[#5B132B]"
              >
                <option value="all">Tous les niveaux</option>
                <option value="primaire">Primaire</option>
                <option value="college">Collège</option>
                <option value="lycee">Lycée</option>
                <option value="superieur">Supérieur / Prépa / PASS</option>
                <option value="adulte">Adulte / Reconversion</option>
              </select>
            </div>

            {/* Location Input */}
            <div>
              <label className="block text-xs font-semibold text-[#554048] mb-1">Ville ou Code postal</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Paris, Lyon, 33000..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl pl-8 pr-3 py-2.5 text-[#2D2226] outline-none focus:ring-2 focus:ring-[#5B132B]"
                />
                <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-3" />
              </div>
            </div>

            {/* Max rate slider & reset */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-[#554048]">Tarif max: {maxHourlyRate}€/h</label>
                <span className="text-[10px] text-[#A8452D] font-bold">({Math.round(maxHourlyRate * 0.5)}€ après impôt)</span>
              </div>
              <input
                type="range"
                min="30"
                max="55"
                step="2"
                value={maxHourlyRate}
                onChange={(e) => setMaxHourlyRate(Number(e.target.value))}
                className="w-full accent-[#5B132B] cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 mt-3 border-t border-[#E8DDCD]/60 text-xs">
            <span className="text-[#554048] font-medium">
              <strong>{filteredTutors.length}</strong> tutrice{filteredTutors.length > 1 ? 's' : ''} disponible{filteredTutors.length > 1 ? 's' : ''} selon vos critères
            </span>

            <button
              onClick={() => {
                setSubjectFilter('all');
                setLevelFilter('all');
                setSearchLocation('');
                setMaxHourlyRate(55);
              }}
              className="text-[#A8452D] hover:underline font-semibold cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        </div>

        {/* Tutors Grid */}
        {filteredTutors.length === 0 ? (
          <div className="p-12 text-center bg-[#FAF7F2] rounded-3xl border border-[#E8DDCD] mt-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#460E21]">Aucune tutrice ne correspond exactement à ces critères</h3>
            <p className="text-xs text-[#554048] max-w-md mx-auto">
              Élargissez vos filtres ou contactez nos conseillères pédagogiques au 01 84 80 52 00 pour un matching manuel sur votre secteur.
            </p>
            <button
              onClick={() => {
                setSubjectFilter('all');
                setLevelFilter('all');
                setSearchLocation('');
              }}
              className="px-6 py-2.5 rounded-xl bg-[#5B132B] text-white text-xs font-semibold hover:bg-[#460E21] cursor-pointer"
            >
              Afficher toutes les tutrices
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {filteredTutors.map((tutor) => {
              const netPrice = Math.round(tutor.hourlyRate * 0.5);

              return (
                <div
                  key={tutor.id}
                  className="bg-[#FCFAF6] rounded-3xl border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-xl flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-6 space-y-4">
                    
                    {/* Top Row: Avatar & Rating */}
                    <div className="flex items-start gap-4">
                      <div className="relative flex-shrink-0">
                        <img
                          src={tutor.avatar}
                          alt={tutor.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-0.5 rounded-full shadow border border-white" title="Profil 100% Vérifié">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display font-bold text-base text-[#460E21] truncate">
                            {tutor.name}
                          </h3>
                        </div>

                        <p className="text-[11px] font-semibold text-[#A8452D] line-clamp-1 mt-0.5">
                          {tutor.headline}
                        </p>

                        <div className="flex items-center gap-1 text-xs text-amber-700 font-bold mt-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{tutor.rating}</span>
                          <span className="text-gray-400 font-normal">({tutor.reviewCount} avis)</span>
                        </div>
                      </div>
                    </div>

                    {/* Verified Badges Pill */}
                    <div className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span className="truncate">Casier judiciaire vierge & diplôme certifié</span>
                    </div>

                    {/* Education */}
                    <div className="flex items-start gap-2 text-xs text-[#554048]">
                      <GraduationCap className="w-4 h-4 text-[#A8452D] flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{tutor.education}</span>
                    </div>

                    {/* City & Travel */}
                    <div className="flex items-center gap-2 text-xs text-[#554048]">
                      <MapPin className="w-3.5 h-3.5 text-[#A8452D] flex-shrink-0" />
                      <span>{tutor.city}</span>
                      <span className="text-gray-400">• Rayon {tutor.travelRadiusKm} km</span>
                    </div>

                    {/* Subjects Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tutor.subjects.map((sub) => (
                        <span key={sub} className="text-[11px] font-medium bg-[#F7EBEF] text-[#5B132B] px-2.5 py-0.5 rounded-lg">
                          {sub}
                        </span>
                      ))}
                    </div>

                    {/* Short Bio Excerpt */}
                    <p className="text-xs text-[#554048] line-clamp-2 italic leading-relaxed pt-1">
                      « {tutor.bio} »
                    </p>

                  </div>

                  {/* Bottom Footer with Price & CTA */}
                  <div className="p-4 bg-white border-t border-[#E8DDCD] flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold font-display text-[#5B132B]">{netPrice}€</span>
                        <span className="text-[10px] text-gray-500 font-medium">/h net</span>
                      </div>
                      <span className="text-[10px] text-[#A8452D] block font-semibold">
                        (Soit {tutor.hourlyRate}€ - 50% Urssaf)
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectTutor(tutor)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] hover:from-[#460E21] hover:to-[#883622] text-white text-xs font-bold shadow-xs hover:shadow transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Voir le profil</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
