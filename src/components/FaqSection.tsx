import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  ShieldCheck, 
  Percent, 
  Sparkles,
  Phone
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/mockData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Toutes les questions' },
    { id: 'concept', label: 'Concept 100% Féminin' },
    { id: 'securite', label: 'Sécurité & Vérifications' },
    { id: 'tarifs', label: 'Tarifs & Crédit d’impôt 50%' },
    { id: 'pedagogie', label: 'Pédagogie & Cours d’essai' },
    { id: 'recrutement', label: 'Devenir Tutrice' },
  ];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = !searchQuery.trim() || 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section id="faq" className="py-20 bg-white border-b border-[#E8DDCD]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F7EBEF] text-[#5B132B] text-xs font-bold uppercase tracking-wider border border-[#DEB4C1]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Foire Aux Questions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Vos questions les plus fréquentes
          </h2>

          <p className="text-base text-[#554048]">
            Tout ce que vous devez savoir sur notre fonctionnement, nos garanties de sécurité et le crédit d'impôt.
          </p>
        </div>

        {/* Search Bar in FAQ */}
        <div className="mt-8 relative">
          <input
            type="text"
            placeholder="Rechercher une question (ex: casier judiciaire, crédit d'impôt, annulation...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs sm:text-sm bg-[#FAF7F2] border border-[#DEB4C1] rounded-2xl pl-10 pr-4 py-3 text-[#2D2226] outline-none focus:ring-2 focus:ring-[#5B132B]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
        </div>

        {/* Categories Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mt-6">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                activeCategory === c.id
                  ? 'bg-[#5B132B] text-white border-[#5B132B]'
                  : 'bg-[#FCFAF6] text-[#554048] border-[#E8DDCD] hover:bg-[#F7EBEF]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordions List */}
        <div className="mt-8 space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center bg-[#FAF7F2] rounded-2xl text-xs text-gray-500">
              Aucune question ne correspond à votre recherche. N'hésitez pas à nous appeler au 01 84 80 52 00.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#E8DDCD] overflow-hidden bg-[#FCFAF6] transition-all"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#F7EBEF]/40 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#460E21]">
                      {faq.question}
                    </span>
                    <span className="p-1 rounded-lg bg-white border border-[#DEB4C1] text-[#5B132B] flex-shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="p-5 pt-0 text-xs sm:text-sm text-[#554048] leading-relaxed border-t border-[#F3ECE1] bg-white">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Help footer box */}
        <div className="mt-12 p-6 rounded-3xl bg-[#FAF7F2] border border-[#DEB4C1] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-bold text-sm text-[#460E21]">Une question spécifique à votre situation ?</h4>
            <p className="text-xs text-[#554048]">Nos conseillères pédagogiques répondent à toutes vos interrogations avec bienveillance.</p>
          </div>
          <a
            href="tel:0184805200"
            className="px-5 py-2.5 rounded-xl bg-[#5B132B] hover:bg-[#460E21] text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-gold-300" />
            <span>01 84 80 52 00</span>
          </a>
        </div>

      </div>
    </section>
  );
};
