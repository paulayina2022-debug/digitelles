import React from 'react';
import { 
  Calculator, 
  BookOpen, 
  Atom, 
  Languages, 
  Dna, 
  Scroll, 
  Globe, 
  Sparkles, 
  Code, 
  Music, 
  Landmark, 
  GraduationCap, 
  HelpCircle 
} from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = "w-6 h-6" }) => {
  switch (name) {
    case 'Calculator':
      return <Calculator className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Atom':
      return <Atom className={className} />;
    case 'Languages':
      return <Languages className={className} />;
    case 'Dna':
      return <Dna className={className} />;
    case 'Scroll':
      return <Scroll className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Code':
      return <Code className={className} />;
    case 'Music':
      return <Music className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    default:
      return <HelpCircle className={className} />;
  }
};
