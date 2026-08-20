export type EducationLevel = 
  | 'primaire'
  | 'college'
  | 'lycee'
  | 'superieur'
  | 'adulte';

export type SubjectCategory = 
  | 'scientifique'
  | 'litteraire'
  | 'langues'
  | 'methodologie'
  | 'informatique'
  | 'artistique'
  | 'concours';

export interface SubjectItem {
  id: string;
  name: string;
  category: SubjectCategory;
  description: string;
  iconName: string;
  popularLevels: EducationLevel[];
  tags: string[];
}

export interface TutorReview {
  id: string;
  author: string;
  role: 'Mère d\'élève' | 'Élève (Lycée)' | 'Étudiante' | 'Femme en reconversion' | 'Père de famille';
  rating: number;
  date: string;
  comment: string;
  subject: string;
  studentLevel: string;
}

export interface Tutor {
  id: string;
  name: string;
  headline: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number; // in Euros
  city: string;
  postalCode: string;
  travelRadiusKm: number;
  education: string;
  diplomaName: string;
  subjects: string[];
  levels: EducationLevel[];
  verifiedBadges: {
    identity: boolean;
    diploma: boolean;
    criminalRecord: boolean; // Casier judiciaire vierge B3
    pedagogicalInterview: boolean;
    ethicsCharterSigned: boolean;
  };
  bio: string;
  teachingMethod: string;
  experienceYears: number;
  languages: string[];
  availability: string[];
  reviews: TutorReview[];
  featured?: boolean;
}

export interface BookingRequest {
  id: string;
  tutorId: string;
  tutorName: string;
  studentName: string;
  parentName?: string;
  email: string;
  phone: string;
  city: string;
  postalCode: string;
  level: EducationLevel;
  subject: string;
  goals: string;
  preferredDays: string[];
  preferredTimeSlot: 'Matin' | 'Après-midi' | 'Soirée' | 'Week-end';
  format: 'domicile' | 'visio' | 'hybride';
  createdAt: string;
  status: 'confirmée' | 'en attente de matching' | 'cours d\'essai programmé';
  estimatedCostHour: number;
  netCostAfterTaxCredit: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  readTimeMinutes: number;
  publishedAt: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  coverImage: string;
  tags: string[];
}

export interface FAQItem {
  id: string;
  category: 'securite' | 'concept' | 'tarifs' | 'pedagogie' | 'recrutement';
  question: string;
  answer: string;
}

export interface TutorApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  postalCode: string;
  highestDiploma: string;
  currentSchoolOrJob: string;
  experienceYears: number;
  subjectsToTeach: string[];
  preferredLevels: EducationLevel[];
  motivation: string;
  hasCleanCriminalRecord: boolean;
  submittedAt: string;
  status: 'Reçue' | 'En cours d\'examen' | 'Entretien planifié';
}
