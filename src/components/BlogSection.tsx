import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  ArrowRight, 
  User, 
  X, 
  Share2, 
  Sparkles,
  Bookmark,
  CheckCircle2
} from 'lucide-react';
import { BlogArticle } from '../types';
import { BLOG_ARTICLES } from '../data/mockData';

export const BlogSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<boolean>(false);

  const handleShare = () => {
    setCopiedSlug(true);
    setTimeout(() => setCopiedSlug(false), 2000);
  };

  return (
    <section id="blog" className="py-20 bg-[#FAF7F2] border-b border-[#E8DDCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3E0] text-[#A8452D] text-xs font-bold uppercase tracking-wider border border-[#E8DDCD]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Conseils Pédagogiques & Parentalité</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#460E21]">
            Le Mag Digitelles : Réflexions & Méthodologie
          </h2>

          <p className="text-base text-[#554048]">
            Des articles rédigés par nos enseignantes et docteures sur l'émancipation scolaire des filles, la confiance en soi et l'organisation des études.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E8DDCD] hover:border-[#DEB4C1] transition-all hover:shadow-xl flex flex-col justify-between group cursor-pointer"
              onClick={() => setSelectedArticle(article)}
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#5B132B] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTimeMinutes} min de lecture
                    </span>
                    <span>•</span>
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#460E21] group-hover:text-[#A8452D] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#554048] line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Author & Read more */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-[#F3ECE1] mt-4">
                <div className="flex items-center gap-2">
                  <img
                    src={article.authorAvatar}
                    alt={article.authorName}
                    className="w-8 h-8 rounded-full object-cover border border-[#DEB4C1]"
                  />
                  <div className="text-[11px]">
                    <div className="font-bold text-[#460E21]">{article.authorName}</div>
                    <div className="text-[10px] text-gray-400">{article.authorRole.split('&')[0]}</div>
                  </div>
                </div>

                <span className="text-xs font-bold text-[#5B132B] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Lire <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
          <div className="bg-[#FCFAF6] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-[#E8DDCD] relative space-y-6">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-gray-600 shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#A8452D]">
                <span className="bg-[#FAF3E0] px-3 py-1 rounded-full border border-[#E8DDCD]">
                  {selectedArticle.category}
                </span>
                <span>•</span>
                <span>{selectedArticle.readTimeMinutes} minutes de lecture</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#460E21] leading-snug">
                {selectedArticle.title}
              </h2>

              {/* Author badge */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E8DDCD]">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedArticle.authorAvatar}
                    alt={selectedArticle.authorName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#5B132B]"
                  />
                  <div>
                    <div className="font-bold text-sm text-[#460E21]">{selectedArticle.authorName}</div>
                    <div className="text-xs text-[#A8452D] font-medium">{selectedArticle.authorRole}</div>
                  </div>
                </div>

                <button
                  onClick={handleShare}
                  className="p-2 rounded-xl bg-white border border-[#E8DDCD] hover:bg-[#F7EBEF] text-[#5B132B] text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{copiedSlug ? 'Lien copié !' : 'Partager'}</span>
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-md max-h-72">
                <img
                  src={selectedArticle.coverImage}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Article Content */}
              <div className="prose prose-burgundy max-w-none text-sm text-[#460E21] leading-relaxed space-y-4 whitespace-pre-line pt-2">
                {selectedArticle.content}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E8DDCD]">
                {selectedArticle.tags.map((t) => (
                  <span key={t} className="text-xs bg-white text-[#5B132B] px-3 py-1 rounded-xl border border-[#DEB4C1]">
                    #{t}
                  </span>
                ))}
              </div>

              {/* CTA at end of article */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#5B132B] to-[#7A1D3D] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-bold text-base text-white">Besoin d'un accompagnement personnalisé ?</h4>
                  <p className="text-xs text-powder-200">Prenez contact avec une tutrice Digitelles pour votre fille.</p>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 rounded-xl bg-white text-[#5B132B] font-bold text-xs shadow hover:bg-[#FAF3E0] cursor-pointer flex-shrink-0"
                >
                  Découvrir nos tutrices
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};
