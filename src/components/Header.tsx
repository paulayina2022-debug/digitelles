import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  Menu, 
  X, 
  UserCheck, 
  GraduationCap, 
  HeartHandshake,
  Percent
} from 'lucide-react';

interface HeaderProps {
  onOpenMatchingWizard: (presetSubject?: string) => void;
  onOpenTutorApplication: () => void;
  onOpenFamilyDashboard: () => void;
  bookingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMatchingWizard,
  onOpenTutorApplication,
  onOpenFamilyDashboard,
  bookingsCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Concept 100% Féminin', href: '#concept' },
    { label: 'Matières & Niveaux', href: '#matieres' },
    { label: 'Nos Tutrices', href: '#tutrices' },
    { label: 'Comment ça marche', href: '#fonctionnement' },
    { label: 'Sécurité & Charte', href: '#securite' },
    { label: 'Tarifs & 50%', href: '#tarifs' },
    { label: 'Avis & Témoignages', href: '#temoignages' },
    { label: 'Conseils & Blog', href: '#blog' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Banner with Trust Points & Tax credit notification */}
      <div className="bg-[#4A2C2C] text-[#FDF8F5] text-xs font-medium py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 overflow-x-auto py-0.5 whitespace-nowrap">
            <span className="inline-flex items-center gap-1 bg-[#6D213C] px-2.5 py-0.5 rounded-full text-[#D4AF37] text-[11px] font-semibold tracking-wide border border-[#D4AF37]/30">
              <Percent className="w-3 h-3 text-[#D4AF37]" /> -50% Avance Immédiate Urssaf
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#FAF2EE]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6ee7b7]" />
              100% Tutrices vérifiées (Casier B3 & Diplômes)
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#FAF2EE]">
              <HeartHandshake className="w-3.5 h-3.5 text-[#E8D3D1]" />
              Cadre sécurisé & bienveillant pour filles et femmes
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium ml-auto">
            <a 
              href="tel:0184805200" 
              className="flex items-center gap-1.5 text-[#FDF8F5] hover:text-[#D4AF37] transition-colors"
              title="Conseillères pédagogiques disponibles 6j/7"
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />
              <span className="font-semibold">01 84 80 52 00</span>
              <span className="text-[10px] text-[#E8D3D1] hidden lg:inline">(Gratuit 6j/7)</span>
            </a>
            <button
              onClick={onOpenTutorApplication}
              className="text-[#D4AF37] hover:text-white transition-colors underline decoration-[#D4AF37]/50 underline-offset-2 hidden sm:inline"
            >
              Devenir tutrice
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-[#FDF8F5]/95 backdrop-blur-md shadow-sm border-[#E8D3D1]' 
            : 'bg-[#FDF8F5] border-[#E8D3D1]/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#6D213C] to-[#B35D4C] flex items-center justify-center text-white shadow-md shadow-[#4A2C2C]/10 group-hover:scale-105 transition-transform duration-200">
              <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <span className="font-display text-2xl font-bold tracking-tight text-[#4A2C2C] block leading-none">
                Digitelles
              </span>
              <span className="text-[11px] font-medium tracking-wider text-[#B35D4C] uppercase mt-1 block font-sans">
                Cours 100% Féminins à Domicile
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#4A2C2C]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#B35D4C] transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-[#B35D4C] after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenFamilyDashboard}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#6D213C] bg-[#FAF2EE] hover:bg-[#F3E4E2] border border-[#E8D3D1] transition-all cursor-pointer"
              title="Accéder à l'espace de suivi familial"
            >
              <UserCheck className="w-4 h-4 text-[#6D213C]" />
              <span>Espace Famille</span>
              {bookingsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#6D213C] text-white text-[10px] font-bold flex items-center justify-center shadow">
                  {bookingsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onOpenMatchingWizard()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#B35D4C] hover:bg-[#9E4E3E] shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Trouver ma tutrice</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenFamilyDashboard}
              className="relative p-2 text-[#6D213C] bg-[#FAF2EE] rounded-lg border border-[#E8D3D1]"
              aria-label="Espace Famille"
            >
              <UserCheck className="w-5 h-5" />
              {bookingsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#6D213C] text-white text-[9px] font-bold flex items-center justify-center">
                  {bookingsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#4A2C2C] hover:bg-[#FAF2EE] rounded-lg focus:outline-none"
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#FDF8F5] border-b border-[#E8D3D1] px-4 pt-3 pb-6 shadow-xl space-y-3">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-[#4A2C2C] hover:bg-[#FAF2EE] hover:text-[#B35D4C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E8D3D1] space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMatchingWizard();
                }}
                className="w-full py-3 rounded-xl text-center text-sm font-semibold text-white bg-[#B35D4C] hover:bg-[#9E4E3E] shadow"
              >
                Trouver ma tutrice idéale
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTutorApplication();
                  }}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#6D213C] bg-[#FAF2EE] border border-[#E8D3D1] text-center"
                >
                  Devenir tutrice
                </button>
                <a
                  href="tel:0184805200"
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#FDF8F5] bg-[#4A2C2C] text-center flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  01 84 80 52 00
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
