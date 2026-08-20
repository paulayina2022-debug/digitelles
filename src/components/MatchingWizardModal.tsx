import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Star, 
  Heart,
  Send,
  User,
  GraduationCap
} from 'lucide-react';
import { EducationLevel, BookingRequest, Tutor } from '../types';
import { INITIAL_TUTORS } from '../data/mockData';

interface MatchingWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRequest) => void;
  presetSubject?: string;
}

export const MatchingWizardModal: React.FC<MatchingWizardModalProps> = ({
  isOpen,
  onClose,
  onConfirmBooking,
  presetSubject
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<number>(1);
  const [studentName, setStudentName] = useState<string>('');
  const [studentAge, setStudentAge] = useState<string>('');
  const [level, setLevel] = useState<EducationLevel>('college');
  
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    presetSubject && presetSubject !== 'all' ? [presetSubject] : ['Mathématiques']
  );
  const [primaryGoal, setPrimaryGoal] = useState<string>('Redonner confiance et débloquer les notes');
  
  const [preferredDays, setPreferredDays] = useState<string[]>(['Mercredi après-midi', 'Samedi matin']);
  const [format, setFormat] = useState<'domicile' | 'visio' | 'hybride'>('domicile');
  const [city, setCity] = useState<string>('Paris');
  const [postalCode, setPostalCode] = useState<string>('75014');
  
  const [parentName, setParentName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [matchedTutor, setMatchedTutor] = useState<Tutor | null>(null);

  const availableSubjects = [
    'Mathématiques',
    'Français & Littérature',
    'Physique-Chimie',
    'Anglais',
    'SVT & Biologie',
    'Philosophie & Humanités',
    'Aide aux devoirs & Méthodologie',
    'Informatique & Programmation',
    'Espagnol & Italien',
    'Piano & Éveil Musical'
  ];

  const goalsOptions = [
    'Combler des lacunes et remonter la moyenne',
    'Redonner confiance et supprimer le stress',
    'Préparer le Brevet ou le Baccalauréat 2026',
    'Viser une mention / Préparer un concours sélectif',
    'Acquérir une méthode de travail et de l’autonomie',
    'Reprise d’études ou reconversion professionnelle'
  ];

  const daysOptions = [
    'Lundi soir',
    'Mardi soir',
    'Mercredi après-midi',
    'Jeudi soir',
    'Vendredi soir',
    'Samedi matin',
    'Samedi après-midi',
    'Dimanche'
  ];

  const toggleSubject = (sub: string) => {
    if (selectedSubjects.includes(sub)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter(s => s !== sub));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, sub]);
    }
  };

  const toggleDay = (day: string) => {
    if (preferredDays.includes(day)) {
      if (preferredDays.length > 1) {
        setPreferredDays(preferredDays.filter(d => d !== day));
      }
    } else {
      setPreferredDays([...preferredDays, day]);
    }
  };

  const handleCalculateMatch = (e: React.FormEvent) => {
    e.preventDefault();
    // Match tutor by subject or fallback to first tutor
    const match = INITIAL_TUTORS.find(t => 
      t.subjects.some(s => selectedSubjects.includes(s)) && 
      t.levels.includes(level)
    ) || INITIAL_TUTORS[0];

    setMatchedTutor(match);

    const newBooking: BookingRequest = {
      id: `match-${Date.now()}`,
      tutorId: match.id,
      tutorName: match.name,
      studentName: studentName || 'Élève',
      parentName,
      email,
      phone,
      city,
      postalCode,
      level,
      subject: selectedSubjects.join(', '),
      goals: primaryGoal,
      preferredDays,
      preferredTimeSlot: 'Après-midi',
      format,
      createdAt: new Date().toISOString(),
      status: 'en attente de matching',
      estimatedCostHour: match.hourlyRate,
      netCostAfterTaxCredit: Math.round(match.hourlyRate * 0.5)
    };

    onConfirmBooking(newBooking);
    setStep(5); // Success confirmation step
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#FCFAF6] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DDCD] relative">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#554048] hover:text-[#5B132B] shadow-sm z-20 cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Wizard Progress Header */}
        <div className="mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#5B132B] uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-gold-500" />
              Assistant de Matching Intelligent Digitelles
            </span>
            <span>Étape {step} sur 4</span>
          </div>

          <div className="w-full h-2 bg-[#F3ECE1] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#5B132B] to-[#A8452D] transition-all duration-300 rounded-full"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Student Profile */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Qui est la future apprenante ?
              </h3>
              <p className="text-xs text-[#554048]">
                Nos tutrices adaptent leur pédagogie selon l'âge et la maturité de l'élève.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Prénom de l'élève *</label>
                <input
                  type="text"
                  placeholder="Ex: Sarah, Léa, Amina..."
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full text-sm bg-white border border-[#DEB4C1] rounded-xl px-4 py-2.5 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Âge de l'élève (facultatif)</label>
                <input
                  type="number"
                  placeholder="Ex: 14"
                  value={studentAge}
                  onChange={(e) => setStudentAge(e.target.value)}
                  className="w-full text-sm bg-white border border-[#DEB4C1] rounded-xl px-4 py-2.5 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-2">Niveau scolaire actuel *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'primaire', label: 'Primaire (CP au CM2)' },
                    { id: 'college', label: 'Collège (6ème à la 3ème)' },
                    { id: 'lycee', label: 'Lycée (2nde, 1ère, Terminale)' },
                    { id: 'superieur', label: 'Supérieur / Prépa / Concours' },
                    { id: 'adulte', label: 'Adulte / Reconversion / CRPE' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLevel(item.id as EducationLevel)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left border flex items-center justify-between cursor-pointer ${
                        level === item.id
                          ? 'bg-[#5B132B] text-white border-[#5B132B]'
                          : 'bg-white text-[#554048] border-[#E8DDCD] hover:bg-[#F7EBEF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {level === item.id && <CheckCircle2 className="w-4 h-4 text-gold-300" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
              >
                <span>Étape suivante</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Subjects & Goals */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Quelles sont les matières & objectifs ?
              </h3>
              <p className="text-xs text-[#554048]">
                Sélectionnez les matières prioritaires (possibilité de cumuler).
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-2">Matière(s) recherchée(s) *</label>
                <div className="flex flex-wrap gap-2">
                  {availableSubjects.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => toggleSubject(sub)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                        selectedSubjects.includes(sub)
                          ? 'bg-[#5B132B] text-white border-[#5B132B]'
                          : 'bg-white text-[#554048] border-[#DEB4C1] hover:bg-[#F7EBEF]'
                      }`}
                    >
                      {sub} {selectedSubjects.includes(sub) && '✓'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-2">Objectif prioritaire</label>
                <div className="space-y-2">
                  {goalsOptions.map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => setPrimaryGoal(goal)}
                      className={`w-full p-2.5 rounded-xl text-xs text-left border flex items-center justify-between cursor-pointer ${
                        primaryGoal === goal
                          ? 'bg-[#A8452D] text-white border-[#A8452D] font-bold'
                          : 'bg-white text-[#554048] border-[#E8DDCD] hover:bg-[#FAF3E0]'
                      }`}
                    >
                      <span>{goal}</span>
                      {primaryGoal === goal && <CheckCircle2 className="w-3.5 h-3.5 text-gold-300" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#5B132B] hover:bg-[#F7EBEF] flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Retour</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>Étape suivante</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Logistics & Location */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Disponibilités & Localisation
              </h3>
              <p className="text-xs text-[#554048]">
                Pour vous attribuer une tutrice intervenant directement près de chez vous.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#460E21] mb-1">Ville *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ex: Lyon"
                    className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#460E21] mb-1">Code Postal *</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Ex: 69006"
                    className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Format souhaité</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['domicile', 'visio', 'hybride'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFormat(f)}
                      className={`p-2.5 rounded-xl text-xs font-semibold capitalize border cursor-pointer ${
                        format === f
                          ? 'bg-[#5B132B] text-white border-[#5B132B]'
                          : 'bg-white text-[#554048] border-[#E8DDCD]'
                      }`}
                    >
                      {f === 'domicile' ? '🏠 À domicile' : f === 'visio' ? '💻 Visio' : '🔄 Hybride'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Jours / moments préférés</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {daysOptions.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`p-2 rounded-xl text-[11px] font-medium border text-center cursor-pointer ${
                        preferredDays.includes(day)
                          ? 'bg-[#A8452D] text-white border-[#A8452D] font-bold'
                          : 'bg-white text-[#554048] border-[#DEB4C1]'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#5B132B] hover:bg-[#F7EBEF] flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Retour</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>Finaliser mon profil</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Contact details & Match calculation */}
        {step === 4 && (
          <form onSubmit={handleCalculateMatch} className="space-y-5">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Coordonnées de contact
              </h3>
              <p className="text-xs text-[#554048]">
                Pour recevoir la proposition de tutrice certifiée et planifier le 1er cours d'essai.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Nom complet du parent / référent *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Madame Sophie Martin"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#460E21] mb-1">Téléphone portable *</label>
                  <input
                    type="tel"
                    required
                    placeholder="06 12 34 56 78"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#460E21] mb-1">Adresse Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="sophie.martin@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2.5 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                  />
                </div>
              </div>

              {/* Tax Credit Reassurance box */}
              <div className="p-3.5 rounded-2xl bg-[#FAF3E0] border border-[#E8DDCD] text-xs space-y-1">
                <div className="font-bold text-[#5B132B] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Rappel Avantage Fiscal :
                </div>
                <p className="text-[11px] text-[#554048]">
                  Avec l'avance immédiate Urssaf, vous ne paierez que <strong>16€ à 23€ / heure</strong> directement (50% pris en charge par l'État).
                </p>
              </div>
            </div>

            <div className="pt-3 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#5B132B] hover:bg-[#F7EBEF] flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Retour</span>
              </button>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-gold-300" />
                <span>Trouver ma tutrice idéale maintenant</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 5: Success matching result */}
        {step === 5 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10 text-[#5B132B]" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Votre demande a été traitée avec succès !
              </h3>
              <p className="text-xs text-[#554048] max-w-md mx-auto">
                Notre équipe pédagogique a identifié le profil le plus compatible avec les besoins de <strong>{studentName || 'votre fille'}</strong>.
              </p>
            </div>

            {matchedTutor && (
              <div className="p-4 rounded-3xl bg-white border border-[#E8DDCD] shadow-sm max-w-md mx-auto text-left flex items-center gap-4">
                <img
                  src={matchedTutor.avatar}
                  alt={matchedTutor.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#5B132B]"
                />
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-[#460E21]">{matchedTutor.name}</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-[11px] text-[#A8452D] font-medium">{matchedTutor.headline}</p>
                  <div className="flex items-center gap-2 text-[10px] text-gray-500">
                    <span>★ {matchedTutor.rating} ({matchedTutor.reviewCount} avis)</span>
                    <span>• {Math.round(matchedTutor.hourlyRate * 0.5)}€/h net</span>
                  </div>
                </div>
              </div>
            )}

            <div className="p-3 bg-[#FCFAF6] rounded-2xl border border-[#E8DDCD] max-w-md mx-auto text-xs text-[#554048]">
              Une conseillère pédagogique Digitelles va vous appeler sous 2 heures au <strong>{phone}</strong> pour confirmer le créneau et les détails pratiques.
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-[#5B132B] text-white font-bold text-xs sm:text-sm hover:bg-[#460E21] transition-all cursor-pointer shadow-md"
            >
              Fermer et explorer l'espace Digitelles
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
