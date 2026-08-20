import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  GraduationCap, 
  ShieldCheck, 
  HeartHandshake, 
  Coins, 
  Calendar, 
  CheckCircle2, 
  Send,
  FileText
} from 'lucide-react';
import { EducationLevel, TutorApplication } from '../types';

interface TutorRecruitmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplicationSubmitted?: (app: TutorApplication) => void;
}

export const TutorRecruitmentModal: React.FC<TutorRecruitmentModalProps> = ({
  isOpen,
  onClose,
  onApplicationSubmitted
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'info' | 'form' | 'success'>('info');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [postalCode, setPostalCode] = useState<string>('');
  const [highestDiploma, setHighestDiploma] = useState<string>('Master 2 / Grande École');
  const [currentSchoolOrJob, setCurrentSchoolOrJob] = useState<string>('');
  const [experienceYears, setExperienceYears] = useState<number>(2);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Mathématiques']);
  const [hasCleanRecord, setHasCleanRecord] = useState<boolean>(true);
  const [motivation, setMotivation] = useState<string>('');

  const subjectsList = [
    'Mathématiques',
    'Français & Lettres',
    'Physique-Chimie',
    'Anglais',
    'SVT & Biologie',
    'Philosophie',
    'Aide aux devoirs',
    'Informatique / Code',
    'Espagnol / Italien',
    'Piano & Musique'
  ];

  const toggleSubject = (s: string) => {
    if (selectedSubjects.includes(s)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter(sub => sub !== s));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, s]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !city) return;

    const newApp: TutorApplication = {
      id: `app-${Date.now()}`,
      fullName,
      email,
      phone,
      city,
      postalCode,
      highestDiploma,
      currentSchoolOrJob,
      experienceYears,
      subjectsToTeach: selectedSubjects,
      preferredLevels: ['college', 'lycee'],
      motivation,
      hasCleanCriminalRecord: hasCleanRecord,
      submittedAt: new Date().toISOString(),
      status: 'Reçue'
    };

    if (onApplicationSubmitted) {
      onApplicationSubmitted(newApp);
    }

    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#FCFAF6] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-[#E8DDCD] relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#554048] hover:text-[#5B132B] shadow-sm z-20 cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'info' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
                <GraduationCap className="w-4 h-4 text-[#A8452D]" />
                <span>Espace Recrutement Enseignantes</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#460E21]">
                Rejoignez le réseau de tutrices d'excellence Digitelles
              </h2>
              <p className="text-xs sm:text-sm text-[#554048] leading-relaxed">
                Vous êtes étudiante en Grande École, diplômée de l'université ou professeure de l'Éducation Nationale ? Transmettez vos savoirs dans un cadre 100% sécurisé, valorisant et bienveillant.
              </p>
            </div>

            {/* 4 Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#FAF3E0] text-[#A8452D] flex items-center justify-center font-bold">
                  <Coins className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#460E21]">Rémunération très attractive</h4>
                <p className="text-xs text-[#554048]">
                  Gagnez de <strong>20€ à 35€ net / heure</strong> selon votre niveau de diplôme et d'expertise, avec paiement garanti et sécurisé sous 48h.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#460E21]">Sécurité absolue & Sérénité</h4>
                <p className="text-xs text-[#554048]">
                  Intervenez exclusivement auprès d'apprenantes femmes et jeunes filles au sein de familles vérifiées et bienveillantes.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#EED6DE] text-[#5B132B] flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#460E21]">Liberté totale d'emploi du temps</h4>
                <p className="text-xs text-[#554048]">
                  Vous choisissez librement vos jours de disponibilité, votre périmètre géographique et le nombre d'heures par semaine.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#FAF3E0] text-[#A8452D] flex items-center justify-center font-bold">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#460E21]">Communauté & Support</h4>
                <p className="text-xs text-[#554048]">
                  Accès à des ressources pédagogiques, ateliers de perfectionnement et entraide entre tutrices certifiées.
                </p>
              </div>
            </div>

            {/* Prerequisites callout */}
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#DEB4C1] text-xs text-[#554048] space-y-1">
              <div className="font-bold text-[#5B132B]">Conditions de candidature :</div>
              <ul className="list-disc list-inside space-y-0.5">
                <li>Être une femme majeure</li>
                <li>Être titulaire au minimum d'un Bac+3 ou inscrite en Grande École / Université</li>
                <li>Disposer d'un extrait de casier judiciaire vierge (Bulletin n°3)</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setStep('form')}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] hover:from-[#460E21] hover:to-[#883622] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Déposer ma candidature en ligne</span>
                <Sparkles className="w-4 h-4 text-gold-300" />
              </button>
            </div>
          </div>
        )}

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DDCD]">
              <div>
                <h3 className="font-display font-bold text-2xl text-[#460E21]">
                  Formulaire de Candidature Tutrice
                </h3>
                <p className="text-xs text-[#554048]">Remplissez ce dossier en 2 minutes pour fixer votre entretien.</p>
              </div>
              <button
                type="button"
                onClick={() => setStep('info')}
                className="text-xs font-semibold text-[#5B132B] hover:underline"
              >
                ← Retour
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Nom et Prénom *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Camille Delorme"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="camille@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Téléphone *</label>
                <input
                  type="tel"
                  required
                  placeholder="06 12 34 56 78"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Ville & Code postal *</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Ville"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="75000"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Plus haut diplôme obtenu / en cours</label>
                <select
                  value={highestDiploma}
                  onChange={(e) => setHighestDiploma(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                >
                  <option value="Licence (Bac+3)">Licence (Bac+3)</option>
                  <option value="Master 1 / 2 (Bac+5)">Master 1 / 2 (Bac+5)</option>
                  <option value="Grande École d'Ingénieur / Commerce">Grande École d'Ingénieur / Commerce</option>
                  <option value="Doctorat / PhD">Doctorat / PhD</option>
                  <option value="Agrégation / CAPES / CRPE">Agrégation / CAPES / CRPE</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#460E21] mb-1">Établissement d'études ou Profession</label>
                <input
                  type="text"
                  placeholder="Ex: Sorbonne, Centrale, ENS, Professeure..."
                  value={currentSchoolOrJob}
                  onChange={(e) => setCurrentSchoolOrJob(e.target.value)}
                  className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#460E21] mb-1.5">Matières que vous souhaitez enseigner :</label>
              <div className="flex flex-wrap gap-2">
                {subjectsList.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSubject(s)}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold border cursor-pointer ${
                      selectedSubjects.includes(s)
                        ? 'bg-[#5B132B] text-white border-[#5B132B]'
                        : 'bg-white text-[#554048] border-[#DEB4C1] hover:bg-[#F7EBEF]'
                    }`}
                  >
                    {s} {selectedSubjects.includes(s) && '✓'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#460E21] mb-1">Votre motivation & approche pédagogique</label>
              <textarea
                rows={2}
                placeholder="Parlez-nous de votre expérience et de votre envie d'accompagner des élèves au féminin..."
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#DEB4C1] flex items-center gap-3">
              <input
                type="checkbox"
                id="cleanRecord"
                checked={hasCleanRecord}
                onChange={(e) => setHasCleanRecord(e.target.checked)}
                className="w-4 h-4 accent-[#5B132B] rounded cursor-pointer"
              />
              <label htmlFor="cleanRecord" className="text-xs text-[#460E21] cursor-pointer">
                J'atteste sur l'honneur être une femme majeure et disposer d'un <strong>casier judiciaire vierge</strong> (bulletin n°3 qui sera demandé lors de l'entretien).
              </label>
            </div>

            <button
              type="submit"
              disabled={!hasCleanRecord}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] hover:from-[#460E21] hover:to-[#883622] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-gold-300" />
              <span>Envoyer ma candidature</span>
            </button>
          </form>
        )}

        {step === 'success' && (
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10 text-[#5B132B]" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold text-[#460E21]">
                Candidature enregistrée avec succès !
              </h3>
              <p className="text-xs sm:text-sm text-[#554048] max-w-md mx-auto">
                Merci <strong>{fullName}</strong> ! Notre équipe des ressources pédagogiques va étudier votre dossier sous 24 à 48 heures. Vous recevrez une invitation par email (<strong>{email}</strong>) pour un entretien en visio.
              </p>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-[#5B132B] text-white font-bold text-xs sm:text-sm hover:bg-[#460E21] transition-all cursor-pointer shadow-md"
            >
              Fermer
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
