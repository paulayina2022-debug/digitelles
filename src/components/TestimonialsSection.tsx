import React, { useState } from 'react';
import { 
  Heart, 
  Star, 
  Quote, 
  MessageSquarePlus, 
  CheckCircle2, 
  ShieldCheck,
  X,
  Send,
  Sparkles
} from 'lucide-react';
import { TutorReview } from '../types';
import { TESTIMONIALS_LIST } from '../data/mockData';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<TutorReview[]>(TESTIMONIALS_LIST);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);

  // New review state
  const [authorName, setAuthorName] = useState<string>('');
  const [authorRole, setAuthorRole] = useState<TutorReview['role']>('Mère d\'élève');
  const [rating, setRating] = useState<number>(5);
  const [subject, setSubject] = useState<string>('Mathématiques');
  const [studentLevel, setStudentLevel] = useState<string>('Collège');
  const [comment, setComment] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  const filterOptions = [
    { id: 'all', label: 'Tous les témoignages' },
    { id: 'Mère d\'élève', label: 'Mères de famille' },
    { id: 'Élève (Lycée)', label: 'Lycéennes' },
    { id: 'Étudiante', label: 'Étudiantes' },
    { id: 'Femme en reconversion', label: 'Femmes adultes' },
  ];

  const filteredReviews = reviews.filter((r) => {
    if (activeFilter === 'all') return true;
    return r.role === activeFilter;
  });

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !comment) return;

    const newRev: TutorReview = {
      id: `rev-user-${Date.now()}`,
      author: `${authorName} (Vérifié)`,
      role: authorRole,
      rating,
      date: 'Aujourd\'hui',
      comment,
      subject,
      studentLevel
    };

    setReviews([newRev, ...reviews]);
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setShowReviewModal(false);
      setAuthorName('');
      setComment('');
    }, 1800);
  };

  return (
    <section id="temoignages" className="py-20 bg-white border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
            <Heart className="w-3.5 h-3.5 fill-[#5B132B]" />
            <span>Témoignages & Confiance</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Ce que disent les familles et nos apprenantes
          </h2>

          <p className="text-base text-[#554048]">
            Découvrez les retours authentiques de mères soulagées, de lycéennes ayant repris goût aux études et de femmes épanouies.
          </p>
        </div>

        {/* Filters and Write Review Trigger */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  activeFilter === opt.id
                    ? 'bg-[#5B132B] text-white border-[#5B132B]'
                    : 'bg-[#FAF7F2] text-[#554048] border-[#E8DDCD] hover:bg-[#F7EBEF]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FCFAF6] hover:bg-[#F7EBEF] text-[#5B132B] font-bold text-xs border border-[#DEB4C1] shadow-xs cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#A8452D]" />
            <span>Déposer un témoignage</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FCFAF6] rounded-3xl p-7 border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-md flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Avis vérifié
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#460E21] leading-relaxed italic">
                  « {rev.comment} »
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8DDCD]/80 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#460E21]">{rev.author}</div>
                  <div className="text-[11px] text-[#A8452D] font-medium">{rev.role}</div>
                </div>
                <div className="text-right text-[10px] text-gray-500">
                  <div>{rev.subject}</div>
                  <div>{rev.studentLevel} • {rev.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E8DDCD] relative space-y-5">
            
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#5B132B]" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#460E21]">
                  Merci pour votre retour d'expérience !
                </h3>
                <p className="text-xs text-gray-500">
                  Votre avis a bien été enregistré et publié.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#460E21]">
                    Partager votre expérience Digitelles
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Votre avis aide d'autres familles et élèves à franchir le pas en toute sérénité.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Votre Prénom et Initiale *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Valérie M."
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Votre Profil</label>
                      <select
                        value={authorRole}
                        onChange={(e) => setAuthorRole(e.target.value as TutorReview['role'])}
                        className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2 outline-none"
                      >
                        <option value="Mère d'élève">Mère d'élève</option>
                        <option value="Élève (Lycée)">Élève (Lycée)</option>
                        <option value="Étudiante">Étudiante</option>
                        <option value="Femme en reconversion">Femme en reconversion</option>
                        <option value="Père de famille">Père de famille</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Note globale</label>
                      <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2 outline-none font-bold text-amber-600"
                      >
                        <option value={5}>★★★★★ (5/5 Parfait)</option>
                        <option value={4}>★★★★☆ (4/5 Très bien)</option>
                        <option value={3}>★★★☆☆ (3/5 Bien)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Matière suivie</label>
                      <input
                        type="text"
                        placeholder="Ex: Maths, Français..."
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#460E21] mb-1">Niveau de l'élève</label>
                      <input
                        type="text"
                        placeholder="Ex: 3ème, Terminale..."
                        value={studentLevel}
                        onChange={(e) => setStudentLevel(e.target.value)}
                        className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Votre témoignage détaillé *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Parlez-nous des progrès réalisés, de la relation avec la tutrice et du climat de confiance..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#5B132B] hover:bg-[#460E21] text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-gold-300" />
                  <span>Publier mon témoignage</span>
                </button>
              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
