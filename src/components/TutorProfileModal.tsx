import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Star, 
  MapPin, 
  GraduationCap, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Percent, 
  MessageSquare, 
  Send, 
  Sparkles,
  Phone,
  User,
  Heart
} from 'lucide-react';
import { Tutor, BookingRequest, EducationLevel } from '../types';

interface TutorProfileModalProps {
  tutor: Tutor | null;
  onClose: () => void;
  onConfirmBooking: (booking: BookingRequest) => void;
}

export const TutorProfileModal: React.FC<TutorProfileModalProps> = ({
  tutor,
  onClose,
  onConfirmBooking
}) => {
  if (!tutor) return null;

  const [bookingStep, setBookingStep] = useState<'details' | 'booking' | 'success'>('details');
  const [selectedSlot, setSelectedSlot] = useState<string>(tutor.availability[0] || 'Mercredi après-midi');
  const [studentName, setStudentName] = useState<string>('');
  const [parentName, setParentName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [studentLevel, setStudentLevel] = useState<EducationLevel>(tutor.levels[0] || 'college');
  const [selectedSubject, setSelectedSubject] = useState<string>(tutor.subjects[0] || 'Mathématiques');
  const [goals, setGoals] = useState<string>('Remise à niveau et préparation aux contrôles');
  const [format, setFormat] = useState<'domicile' | 'visio' | 'hybride'>('domicile');
  const [city, setCity] = useState<string>(tutor.city.split('&')[0].trim());
  const [postalCode, setPostalCode] = useState<string>(tutor.postalCode);

  const netRate = Math.round(tutor.hourlyRate * 0.5);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !email || !phone) return;

    const newBooking: BookingRequest = {
      id: `bk-${Date.now()}`,
      tutorId: tutor.id,
      tutorName: tutor.name,
      studentName,
      parentName,
      email,
      phone,
      city,
      postalCode,
      level: studentLevel,
      subject: selectedSubject,
      goals,
      preferredDays: [selectedSlot],
      preferredTimeSlot: 'Après-midi',
      format,
      createdAt: new Date().toISOString(),
      status: 'cours d\'essai programmé',
      estimatedCostHour: tutor.hourlyRate,
      netCostAfterTaxCredit: netRate
    };

    onConfirmBooking(newBooking);
    setBookingStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#FCFAF6] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E8DDCD] relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#554048] hover:text-[#5B132B] shadow-sm z-20 cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {bookingStep === 'success' ? (
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10 text-[#5B132B]" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#460E21]">
                Demande de cours d'essai confirmée !
              </h3>
              <p className="text-sm text-[#554048] max-w-md mx-auto">
                Votre demande de réservation avec <strong>{tutor.name}</strong> a bien été enregistrée. Notre conseillère pédagogique va vous contacter par SMS et téléphone au <strong>{phone}</strong> sous 2h pour finaliser le créneau.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Matière :</span>
                <span className="font-bold text-[#460E21]">{selectedSubject}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Élève :</span>
                <span className="font-bold text-[#460E21]">{studentName} ({studentLevel})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Créneau souhaité :</span>
                <span className="font-bold text-[#460E21]">{selectedSlot}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-100 text-sm">
                <span className="text-[#5B132B] font-bold">Tarif avec Avance Immédiate :</span>
                <span className="font-bold text-[#A8452D]">{netRate}€/h <span className="line-through text-xs text-gray-400">({tutor.hourlyRate}€)</span></span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-[#5B132B] text-white font-semibold text-sm hover:bg-[#460E21] transition-all cursor-pointer shadow-md"
            >
              Fermer et retourner au catalogue
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Header / Profile Sidebar */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#F7EBEF] to-[#FCFAF6] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E8DDCD] space-y-6">
              
              <div className="text-center space-y-3">
                <div className="relative inline-block">
                  <img
                    src={tutor.avatar}
                    alt={tutor.name}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover border-4 border-white shadow-lg mx-auto"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-emerald-600 text-white p-1.5 rounded-full shadow border-2 border-white" title="Profil 100% Vérifié">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#460E21]">
                    {tutor.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#A8452D] mt-1">
                    {tutor.headline}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-amber-700 font-bold bg-[#FAF3E0] py-1 px-3 rounded-full w-fit mx-auto border border-[#E8DDCD]">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{tutor.rating} / 5</span>
                  <span className="text-gray-500 font-normal">({tutor.reviewCount} avis)</span>
                </div>
              </div>

              {/* Verified Badges Block */}
              <div className="p-4 rounded-2xl bg-white border border-[#E8DDCD] space-y-2 text-xs">
                <div className="font-bold text-[#5B132B] uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Garanties Vérifiées Digitelles
                </div>
                <div className="flex items-center gap-2 text-[#460E21]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Identité & domicile certifiés</span>
                </div>
                <div className="flex items-center gap-2 text-[#460E21]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Casier judiciaire n°3 vierge (&lt; 3 mois)</span>
                </div>
                <div className="flex items-center gap-2 text-[#460E21]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Diplôme vérifié auprès de l'université</span>
                </div>
                <div className="flex items-center gap-2 text-[#460E21]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Entretien pédagogique validé</span>
                </div>
              </div>

              {/* Price Callout */}
              <div className="p-4 rounded-2xl bg-[#5B132B] text-white space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-powder-200">Tarif horaire réel :</span>
                  <span className="text-2xl font-bold font-display text-gold-300">{netRate}€ <span className="text-xs font-normal text-white">/heure</span></span>
                </div>
                <div className="text-[11px] text-powder-300 flex items-center justify-between pt-1 border-t border-white/10">
                  <span>Grâce au crédit d'impôt 50%</span>
                  <span className="line-through text-powder-400">{tutor.hourlyRate}€ brut</span>
                </div>
              </div>

              {/* Info meta */}
              <div className="space-y-2 text-xs text-[#554048]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#A8452D] flex-shrink-0" />
                  <span>{tutor.city} (rayon {tutor.travelRadiusKm} km)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#A8452D] flex-shrink-0" />
                  <span>{tutor.experienceYears} ans d'expérience dans l'enseignement</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#A8452D] flex-shrink-0" />
                  <span>{tutor.education}</span>
                </div>
              </div>

            </div>

            {/* Right Detailed Tabs / Booking Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              
              {bookingStep === 'details' ? (
                <div className="space-y-6">
                  
                  {/* Bio & Approach */}
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-lg text-[#460E21]">
                      Présentation & Philosophie
                    </h4>
                    <p className="text-xs sm:text-sm text-[#554048] leading-relaxed">
                      {tutor.bio}
                    </p>
                  </div>

                  {/* Teaching Method */}
                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DDCD] space-y-2">
                    <div className="text-xs font-bold text-[#A8452D] uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-gold-500" />
                      Méthode de travail
                    </div>
                    <p className="text-xs text-[#554048] leading-relaxed">
                      {tutor.teachingMethod}
                    </p>
                  </div>

                  {/* Subjects & Levels */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#5B132B] uppercase tracking-wider">
                      Matières enseignées :
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tutor.subjects.map((sub) => (
                        <span key={sub} className="px-3 py-1 rounded-xl text-xs font-semibold bg-[#F7EBEF] text-[#5B132B] border border-[#DEB4C1]">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Availability slots */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#5B132B] uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#A8452D]" />
                      Créneaux réguliers disponibles :
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {tutor.availability.map((slot) => (
                        <div key={slot} className="p-2.5 rounded-xl bg-white border border-[#E8DDCD] text-xs text-[#460E21] font-medium flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#A8452D]" />
                          <span>{slot}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reviews Section */}
                  <div className="space-y-3 pt-4 border-t border-[#E8DDCD]">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-bold text-base text-[#460E21] flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-[#5B132B]" />
                        Avis vérifiés ({tutor.reviews.length})
                      </h4>
                    </div>

                    <div className="space-y-3">
                      {tutor.reviews.map((rev) => (
                        <div key={rev.id} className="p-3.5 rounded-2xl bg-white border border-[#E8DDCD] text-xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#460E21]">{rev.author} <span className="text-[10px] font-normal text-gray-500">({rev.role})</span></span>
                            <div className="flex items-center text-amber-500">
                              {[...Array(rev.rating)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-[#554048] italic">
                            « {rev.comment} »
                          </p>
                          <div className="text-[10px] text-gray-400">
                            Cours de {rev.subject} • {rev.studentLevel}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-4">
                    <button
                      onClick={() => setBookingStep('booking')}
                      className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] hover:from-[#460E21] hover:to-[#883622] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-gold-300" />
                      <span>Réserver un 1er cours d'essai avec {tutor.name.split(' ')[0]}</span>
                    </button>
                    <p className="text-[11px] text-center text-gray-500 mt-2">
                      Garantie 100% satisfait ou remboursé • Sans engagement de durée
                    </p>
                  </div>

                </div>
              ) : (
                /* Step 2: Interactive Booking Form */
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E8DDCD]">
                    <div>
                      <h4 className="font-display font-bold text-xl text-[#460E21]">
                        Réservation avec {tutor.name}
                      </h4>
                      <p className="text-xs text-[#554048]">
                        Premier cours découverte sans engagement
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingStep('details')}
                      className="text-xs font-semibold text-[#5B132B] hover:underline"
                    >
                      ← Retour au profil
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Prénom de l'élève *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Léa"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Nom du parent / contact</label>
                      <input
                        type="text"
                        placeholder="Ex: Madame Laurent"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Téléphone de contact *</label>
                      <input
                        type="tel"
                        required
                        placeholder="06 12 34 56 78"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="contact@exemple.fr"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] focus:ring-2 focus:ring-[#5B132B] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Niveau scolaire</label>
                      <select
                        value={studentLevel}
                        onChange={(e) => setStudentLevel(e.target.value as EducationLevel)}
                        className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                      >
                        {tutor.levels.map((lvl) => (
                          <option key={lvl} value={lvl}>{lvl.toUpperCase()}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Matière</label>
                      <select
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                      >
                        {tutor.subjects.map((sub) => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Slot selector */}
                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Créneau horaire souhaité</label>
                    <div className="grid grid-cols-2 gap-2">
                      {tutor.availability.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-2 rounded-xl text-xs font-medium border text-left flex items-center justify-between cursor-pointer ${
                            selectedSlot === slot
                              ? 'bg-[#5B132B] text-white border-[#5B132B]'
                              : 'bg-white text-[#554048] border-[#DEB4C1] hover:bg-[#F7EBEF]'
                          }`}
                        >
                          <span>{slot}</span>
                          {selectedSlot === slot && <CheckCircle2 className="w-3.5 h-3.5 text-gold-300" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Format Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Format du cours</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['domicile', 'visio', 'hybride'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFormat(f)}
                          className={`p-2 rounded-xl text-xs font-semibold capitalize border cursor-pointer ${
                            format === f
                              ? 'bg-[#A8452D] text-white border-[#A8452D]'
                              : 'bg-white text-[#554048] border-[#E8DDCD]'
                          }`}
                        >
                          {f === 'domicile' ? '🏠 À domicile' : f === 'visio' ? '💻 Visio' : '🔄 Hybride'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Objectives */}
                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Objectifs prioritaires ou difficultés</label>
                    <textarea
                      rows={2}
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      placeholder="Ex: Blocage sur la géométrie, manque de confiance, besoin de fiches..."
                      className="w-full text-xs bg-white border border-[#DEB4C1] rounded-xl px-3 py-2 text-[#2D2226] outline-none"
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FAF3E0] border border-[#E8DDCD] flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-[#460E21]">Tarif avec Avance Immédiate Urssaf :</div>
                      <div className="text-[11px] text-[#A8452D]">Vous ne réglez que 50% de la séance</div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-[#5B132B]">{netRate}€</span>
                      <span className="text-[10px] text-gray-500 block line-through">({tutor.hourlyRate}€)</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-[#5B132B] hover:bg-[#460E21] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-gold-300" />
                    <span>Confirmer la réservation du cours d'essai</span>
                  </button>

                </form>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
