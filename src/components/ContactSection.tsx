import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  HeartHandshake
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [requestCallback, setRequestCallback] = useState<boolean>(true);
  const [sentSuccess, setSentSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSentSuccess(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#FCFAF6] border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
              <Phone className="w-3.5 h-3.5" />
              <span>Contact & Échange Personnalisé</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
              Besoin d'un conseil ? Nous sommes à votre écoute
            </h2>

            <p className="text-base text-[#554048] leading-relaxed">
              Chaque élève est unique. Nos conseillères pédagogiques prennent le temps d'analyser vos attentes pour vous orienter vers la tutrice la plus adaptée.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#E8DDCD]">
                <div className="w-10 h-10 rounded-xl bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Ligne Familles & Parents :</div>
                  <a href="tel:0184805200" className="font-display font-bold text-lg text-[#460E21] hover:text-[#A8452D] transition-colors">
                    01 84 80 52 00
                  </a>
                  <div className="text-[11px] text-emerald-700 font-semibold">Du lundi au samedi : 9h00 – 19h00</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#E8DDCD]">
                <div className="w-10 h-10 rounded-xl bg-[#FAF3E0] text-[#A8452D] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Par courriel :</div>
                  <div className="font-bold text-sm text-[#460E21]">contact@digitelles.fr</div>
                  <div className="text-[11px] text-gray-500">Réponse sous 2 heures ouvrées</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#E8DDCD]">
                <div className="w-10 h-10 rounded-xl bg-[#EED6DE] text-[#5B132B] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Zones d'intervention :</div>
                  <div className="font-bold text-xs text-[#460E21]">Paris, Lyon, Marseille, Bordeaux, Lille, Toulouse, Nantes, Strasbourg et toute la France</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right form card */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-[#E8DDCD] shadow-lg">
            
            {sentSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F7EBEF] text-[#5B132B] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10 text-[#5B132B]" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#460E21]">
                  Demande bien transmise !
                </h3>
                <p className="text-xs sm:text-sm text-[#554048] max-w-md mx-auto">
                  Merci <strong>{name}</strong>. Une conseillère pédagogique Digitelles va vous rappeler au <strong>{phone}</strong> dans les plus brefs délais.
                </p>
                <button
                  onClick={() => setSentSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#5B132B] text-white text-xs font-bold hover:bg-[#460E21] cursor-pointer"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-2xl text-[#460E21]">
                    Demander à être rappelée gratuitement
                  </h3>
                  <p className="text-xs text-[#554048]">
                    Indiquez vos disponibilités et vos coordonnées pour un échange bienveillant et sans engagement.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Votre Nom & Prénom *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Sophie Laurent"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-[#5B132B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Numéro de téléphone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="06 12 34 56 78"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-[#5B132B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="sophie@exemple.fr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-[#5B132B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#460E21] mb-1">Ville ou Code Postal</label>
                    <input
                      type="text"
                      placeholder="Ex: Paris 15e"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-[#5B132B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#460E21] mb-1">Votre message ou question (optionnel)</label>
                  <textarea
                    rows={3}
                    placeholder="Précisez la classe de votre fille, la matière recherchée ou vos disponibilités..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs bg-[#FAF7F2] border border-[#DEB4C1] rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-[#5B132B]"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="callPref"
                    checked={requestCallback}
                    onChange={(e) => setRequestCallback(e.target.checked)}
                    className="w-4 h-4 accent-[#5B132B] rounded cursor-pointer"
                  />
                  <label htmlFor="callPref" className="text-xs text-[#554048] cursor-pointer">
                    Je souhaite être rappelée sous 15 minutes par une conseillère
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#5B132B] to-[#A8452D] hover:from-[#460E21] hover:to-[#883622] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-gold-300" />
                  <span>Envoyer ma demande de contact</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
