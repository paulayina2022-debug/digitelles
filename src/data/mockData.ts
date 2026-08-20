import { Tutor, SubjectItem, BlogArticle, FAQItem, TutorReview } from '../types';

export const SUBJECTS_LIST: SubjectItem[] = [
  {
    id: 'maths',
    name: 'Mathématiques',
    category: 'scientifique',
    description: 'De l’arithmétique de base aux équations différentielles et maths expertes, dans un climat déstressant.',
    iconName: 'Calculator',
    popularLevels: ['primaire', 'college', 'lycee', 'superieur'],
    tags: ['Algèbre', 'Géométrie', 'Spé Maths', 'Prépa', 'Concours']
  },
  {
    id: 'francais',
    name: 'Français & Littérature',
    category: 'litteraire',
    description: 'Grammaire, orthographe, commentaire composé, dissertation et préparation au bac de français.',
    iconName: 'BookOpen',
    popularLevels: ['primaire', 'college', 'lycee'],
    tags: ['Bac de Français', 'Orthographe', 'Dissertation', 'Lecture']
  },
  {
    id: 'physique-chimie',
    name: 'Physique-Chimie',
    category: 'scientifique',
    description: 'Comprendre les lois de l’univers, les réactions chimiques et réussir les travaux pratiques et épreuves du bac.',
    iconName: 'Atom',
    popularLevels: ['college', 'lycee', 'superieur'],
    tags: ['Mécanique', 'Optique', 'Chimie organique', 'Spé PC']
  },
  {
    id: 'anglais',
    name: 'Anglais',
    category: 'langues',
    description: 'Prendre la parole en toute confiance, préparer le TOEIC/TOEFL ou consolider ses bases scolaires.',
    iconName: 'Languages',
    popularLevels: ['primaire', 'college', 'lycee', 'superieur', 'adulte'],
    tags: ['Oral', 'TOEIC', 'Grammaire', 'Conversation', 'Anglais Pro']
  },
  {
    id: 'svt',
    name: 'SVT & Biologie',
    category: 'scientifique',
    description: 'Génétique, immunologie, géologie et physiologie humaine expliquées avec clarté et passion.',
    iconName: 'Dna',
    popularLevels: ['college', 'lycee', 'superieur'],
    tags: ['PASS / Médecine', 'Génétique', 'Écologie', 'Spé SVT']
  },
  {
    id: 'philosophie',
    name: 'Philosophie & Humanités',
    category: 'litteraire',
    description: 'Structurer sa pensée critique, maîtriser la méthode de la dissertation et réussir l’épreuve terminale.',
    iconName: 'Scroll',
    popularLevels: ['lycee', 'superieur'],
    tags: ['Bac Philo', 'HLP', 'Pensée critique', 'Prépa']
  },
  {
    id: 'espagnol',
    name: 'Espagnol & Italien',
    category: 'langues',
    description: 'Aisance à l’oral, acquisition du vocabulaire et préparation aux examens LV1/LV2.',
    iconName: 'Globe',
    popularLevels: ['college', 'lycee', 'superieur', 'adulte'],
    tags: ['LV2', 'Civilisation', 'Conversation', 'DELE']
  },
  {
    id: 'methodologie',
    name: 'Aide aux devoirs & Méthodologie',
    category: 'methodologie',
    description: 'Gestion du temps, fiches de révision efficaces, organisation de l’espace de travail et autonomie.',
    iconName: 'Sparkles',
    popularLevels: ['primaire', 'college', 'lycee'],
    tags: ['Organisation', 'Autonomie', 'Gestion du stress', 'Devoirs']
  },
  {
    id: 'informatique',
    name: 'Informatique & Programmation',
    category: 'informatique',
    description: 'Python, NSI, développement web ou bureautique pour les femmes souhaitant coder avec assurance.',
    iconName: 'Code',
    popularLevels: ['college', 'lycee', 'superieur', 'adulte'],
    tags: ['Spé NSI', 'Python', 'Reconversion Tech', 'Bureautique']
  },
  {
    id: 'musique',
    name: 'Piano & Éveil Musical',
    category: 'artistique',
    description: 'Apprendre le piano ou le solfège à son rythme dans un cadre chaleureux et sans pression.',
    iconName: 'Music',
    popularLevels: ['primaire', 'college', 'adulte'],
    tags: ['Piano classique', 'Solfège ludique', 'Chant', 'Détente']
  },
  {
    id: 'histoire-geo',
    name: 'Histoire-Géo & HGGSP',
    category: 'litteraire',
    description: 'Cartographie, analyse de documents historiques, enjeux géopolitiques contemporains.',
    iconName: 'Landmark',
    popularLevels: ['college', 'lycee', 'superieur'],
    tags: ['Spé HGGSP', 'Méthode croquis', 'Sciences Po']
  },
  {
    id: 'reconversion',
    name: 'Remise à niveau & Formation Adulte',
    category: 'concours',
    description: 'Reprise d’études, préparation des concours de la fonction publique (CRPE, IRA) et certification Voltaire.',
    iconName: 'GraduationCap',
    popularLevels: ['adulte'],
    tags: ['CRPE', 'Certif Voltaire', 'Concours administratifs', 'Reconversion']
  }
];

export const INITIAL_TUTORS: Tutor[] = [
  {
    id: 'tut-1',
    name: 'Dr. Sarah Benali',
    headline: 'Docteure en Mathématiques Appliquées & Formatrice certifiée',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    rating: 4.98,
    reviewCount: 47,
    hourlyRate: 42,
    city: 'Paris & Île-de-France',
    postalCode: '75014',
    travelRadiusKm: 15,
    education: 'Doctorat Sorbonne Université & Master Mathématiques Fondamentales',
    diplomaName: 'Doctorat en Sciences Mathématiques (Sorbonne)',
    subjects: ['Mathématiques', 'Physique-Chimie', 'Informatique'],
    levels: ['college', 'lycee', 'superieur'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Passionnée de vulgarisation scientifique, j\'accompagne les collégiennes et lycéennes qui doutent de leurs capacités en mathématiques. Mon approche repose sur la dédramatisation de l\'erreur et la reconstruction pas à pas de la confiance.',
    teachingMethod: 'Chaque séance débute par un point sur les blocages de la semaine. Nous créons ensemble des fiches visuelles personnalisées et résolvons des exercices progressifs avec valorisation systématique des acquis.',
    experienceYears: 7,
    languages: ['Français (maternelle)', 'Anglais (courant)', 'Arabe (bilingue)'],
    availability: ['Mercredi après-midi', 'Samedi matin', 'Lundi soir', 'Jeudi soir'],
    featured: true,
    reviews: [
      {
        id: 'rev-1',
        author: 'Nathalie L.',
        role: 'Mère d\'élève',
        rating: 5,
        date: 'Il y a 2 semaines',
        comment: 'Sarah a fait des miracles avec ma fille Léa en Première Spé Maths. Elle est passée de 8/20 à 15,5/20 en un trimestre. Le fait d\'avoir une femme brillante comme modèle a tout débloqué !',
        subject: 'Mathématiques',
        studentLevel: '1ère Générale'
      },
      {
        id: 'rev-2',
        author: 'Inès M.',
        role: 'Élève (Lycée)',
        rating: 5,
        date: 'Il y a 1 mois',
        comment: 'Je n\'avais plus aucune angoisse avant les contrôles. Sarah prend le temps d\'expliquer sans jamais juger.',
        subject: 'Mathématiques',
        studentLevel: 'Terminale Spé Maths'
      }
    ]
  },
  {
    id: 'tut-2',
    name: 'Camille Delorme',
    headline: 'Normalienne (ENS Lyon) & Agrégée de Lettres Modernes',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviewCount: 38,
    hourlyRate: 40,
    city: 'Lyon & Villeurbanne',
    postalCode: '69006',
    travelRadiusKm: 12,
    education: 'École Normale Supérieure de Lyon — Agrégation de Lettres',
    diplomaName: 'Agrégation de Lettres Modernes (Rang 12)',
    subjects: ['Français & Littérature', 'Philosophie & Humanités', 'Histoire-Géo & HGGSP'],
    levels: ['college', 'lycee', 'superieur'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Professeure passionnée de littérature et d’art oratoire. J\'aide mes élèves à structurer leur pensée écrite et orale avec rigueur, élégance et plaisir des mots.',
    teachingMethod: 'Méthodologie pas à pas de l’explication de texte et de la dissertation. Entraînements intensifs au Grand Oral et à l’oral du bac de français avec enregistrements pour travailler la posture et l’élocution.',
    experienceYears: 6,
    languages: ['Français', 'Anglais', 'Italien'],
    availability: ['Mardi soir', 'Mercredi matin', 'Vendredi après-midi', 'Samedi journée'],
    featured: true,
    reviews: [
      {
        id: 'rev-3',
        author: 'Corinne G.',
        role: 'Mère d\'élève',
        rating: 5,
        date: 'Il y a 3 semaines',
        comment: 'Camille a préparé ma fille Romane pour son bac de français (18 à l\'écrit, 19 à l\'oral !). Une pédagogie exceptionnelle et une douceur exemplaire.',
        subject: 'Français & Littérature',
        studentLevel: '1ère Générale'
      }
    ]
  },
  {
    id: 'tut-3',
    name: 'Amina Diallo',
    headline: 'Ingénieure CentraleSupélec & Tutrice Physique-Chimie',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    rating: 4.95,
    reviewCount: 29,
    hourlyRate: 38,
    city: 'Bordeaux & Métropole',
    postalCode: '33000',
    travelRadiusKm: 10,
    education: 'Diplôme d’Ingénieur d’État CentraleSupélec',
    diplomaName: 'Master Ingénierie Physique & Systèmes Complexes',
    subjects: ['Physique-Chimie', 'Mathématiques', 'SVT & Biologie'],
    levels: ['college', 'lycee', 'superieur'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Je transmets le goût des sciences aux jeunes filles pour casser l\'autocensure. Patiente, à l\'écoute et méthodique, j\'apporte un soutien sur-mesure aux élèves de la 3ème aux classes prépas.',
    teachingMethod: 'Visualisation concrète des phénomènes physiques, schémas clairs, résolution guidée d\'annales du bac et astuces de calcul mental.',
    experienceYears: 5,
    languages: ['Français', 'Anglais', 'Wolof'],
    availability: ['Lundi après-midi', 'Mercredi après-midi', 'Samedi matin', 'Dimanche matin'],
    featured: true,
    reviews: [
      {
        id: 'rev-4',
        author: 'Fatima K.',
        role: 'Mère d\'élève',
        rating: 5,
        date: 'Il y a 1 mois',
        comment: 'Un soulagement immense pour notre famille. Amina est ponctuelle, extrêmement bienveillante et très rigoureuse. Ma fille adore ses cours.',
        subject: 'Physique-Chimie',
        studentLevel: 'Terminale'
      }
    ]
  },
  {
    id: 'tut-4',
    name: 'Éléonore de Saint-Gilles',
    headline: 'Diplômée de Cambridge & Traductrice assermentée',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
    rating: 4.97,
    reviewCount: 52,
    hourlyRate: 36,
    city: 'Lille & Agglomération',
    postalCode: '59000',
    travelRadiusKm: 15,
    education: 'Master LLCER Anglais (Sorbonne) & CELTA Cambridge Certificate',
    diplomaName: 'Master Lettres et Langues Étrangères Anglais',
    subjects: ['Anglais', 'Espagnol & Italien', 'Méthodologie'],
    levels: ['primaire', 'college', 'lycee', 'superieur', 'adulte'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Bilingue anglais-français ayant vécu 8 ans au Royaume-Uni. J\'enseigne aussi bien aux jeunes filles timides à l\'oral qu\'aux femmes adultes préparant une expatriation ou une évolution de carrière.',
    teachingMethod: 'Immersion orale bienveillante, jeux de rôles, décryptage d\'articles d\'actualité et consolidation grammaticale sans stress.',
    experienceYears: 9,
    languages: ['Anglais (bilingue)', 'Français (maternelle)', 'Espagnol (intermédiaire)'],
    availability: ['Tous les soirs en semaine', 'Samedi après-midi'],
    featured: false,
    reviews: [
      {
        id: 'rev-5',
        author: 'Sylvie B.',
        role: 'Femme en reconversion',
        rating: 5,
        date: 'Il y a 2 mois',
        comment: 'À 44 ans, j\'avais honte de mon niveau d\'anglais. Éléonore m\'a mise immédiatement en confiance. J\'ai réussi mon entretien professionnel en anglais !',
        subject: 'Anglais',
        studentLevel: 'Adulte'
      }
    ]
  },
  {
    id: 'tut-5',
    name: 'Maya Fontaine',
    headline: 'Professeure des Écoles (Master MEEF) & Spécialiste Primaire',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=600',
    rating: 4.99,
    reviewCount: 64,
    hourlyRate: 34,
    city: 'Toulouse & Banlieue',
    postalCode: '31000',
    travelRadiusKm: 15,
    education: 'Master MEEF 1er degré — Concours CRPE Mention Très Bien',
    diplomaName: 'Master Métiers de l\'Enseignement (MEEF)',
    subjects: ['Aide aux devoirs & Méthodologie', 'Français & Littérature', 'Mathématiques'],
    levels: ['primaire', 'college'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Spécialiste de l\'apprentissage des enfants du CP au CM2 et de l\'entrée en 6ème. Pédagogie Montessori, bienveillante et structurante pour donner le goût d\'apprendre dès le plus jeune âge.',
    teachingMethod: 'Approche ludique et concrète, utilisation de matériel de manipulation, renforcement positif et bilan régulier aux parents après chaque séance.',
    experienceYears: 8,
    languages: ['Français', 'Anglais'],
    availability: ['Mercredi toute la journée', 'Samedi matin', 'Mardi/Jeudi après l\'école'],
    featured: true,
    reviews: [
      {
        id: 'rev-6',
        author: 'Samira H.',
        role: 'Mère d\'élève',
        rating: 5,
        date: 'Il y a 3 semaines',
        comment: 'Maya est d\'une patience d\'ange. Ma fille de 8 ans qui pleurait chaque soir pour faire ses devoirs a retrouvé le sourire et son autonomie.',
        subject: 'Aide aux devoirs & Méthodologie',
        studentLevel: 'CE2'
      }
    ]
  },
  {
    id: 'tut-6',
    name: 'Dr. Yasmine Cherkaoui',
    headline: 'Docteur en Médecine & Tutrice Prépa Santé (PASS / LAS)',
    avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviewCount: 31,
    hourlyRate: 48,
    city: 'Marseille & Aix-en-Provence',
    postalCode: '13008',
    travelRadiusKm: 15,
    education: 'Faculté de Médecine Aix-Marseille — Classée Major de Promo',
    diplomaName: 'Doctorat d\'État en Médecine & Internat',
    subjects: ['SVT & Biologie', 'Physique-Chimie', 'Aide aux devoirs & Méthodologie'],
    levels: ['lycee', 'superieur'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Ayant réussi le concours de médecine avec brio, j\'aide les étudiantes en première année de santé (PASS/LAS) et les lycéennes en spécialité SVT à acquérir une méthode de mémorisation infaillible.',
    teachingMethod: 'Technique des répétitions espacées, flashcards Anki, entraînement chronométré aux QCM et coaching mental pour tenir le rythme sans burn-out.',
    experienceYears: 4,
    languages: ['Français', 'Anglais', 'Arabe'],
    availability: ['Vendredi soir', 'Samedi après-midi', 'Dimanche toute la journée'],
    featured: false,
    reviews: [
      {
        id: 'rev-7',
        author: 'Chloé V.',
        role: 'Étudiante',
        rating: 5,
        date: 'Il y a 1 mois',
        comment: 'Grâce à Yasmine, j\'ai validé mon PASS du premier coup classée dans le numerus clausus. Son soutien moral et méthodologique a été déterminant.',
        subject: 'SVT & Biologie',
        studentLevel: 'PASS (1ère année Médecine)'
      }
    ]
  },
  {
    id: 'tut-7',
    name: 'Claire Vasseur',
    headline: 'Diplômée du Conservatoire National & Pianiste Concertiste',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600',
    rating: 4.96,
    reviewCount: 22,
    hourlyRate: 40,
    city: 'Nantes & Agglomération',
    postalCode: '44000',
    travelRadiusKm: 12,
    education: 'Diplôme National Supérieur Professionnel de Musicien (DNSPM)',
    diplomaName: 'Diplôme d\'État de Professeur de Piano',
    subjects: ['Piano & Éveil Musical'],
    levels: ['primaire', 'college', 'lycee', 'adulte'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'J\'enseigne le piano classique, jazz et variété pour tous âges. Mon but est de vous faire jouer des morceaux que vous aimez dès les premières séances dans une ambiance détendue.',
    teachingMethod: 'Apprentissage intuitif du clavier et du solfège intégré à la pratique musicale. Respect du rythme physiologique et de la sensibilité artistique de l\'élève.',
    experienceYears: 10,
    languages: ['Français', 'Anglais'],
    availability: ['Mercredi matin', 'Jeudi soir', 'Samedi journée'],
    featured: false,
    reviews: [
      {
        id: 'rev-8',
        author: 'Valérie P.',
        role: 'Mère d\'élève',
        rating: 5,
        date: 'Il y a 1 mois',
        comment: 'Claire est une merveille. Ses cours de piano à domicile sont le moment préféré de la semaine de ma fille de 10 ans.',
        subject: 'Piano & Éveil Musical',
        studentLevel: 'Primaire'
      }
    ]
  },
  {
    id: 'tut-8',
    name: 'Leïla Kaddour',
    headline: 'Développeuse Fullstack Senior & Enseignante NSI / Python',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600',
    rating: 4.94,
    reviewCount: 25,
    hourlyRate: 44,
    city: 'Strasbourg & Eurométropole',
    postalCode: '67000',
    travelRadiusKm: 12,
    education: 'Master Informatique & Systèmes Embarqués (Télécom Nancy)',
    diplomaName: 'Diplôme d\'Ingénieur en Informatique',
    subjects: ['Informatique & Programmation', 'Mathématiques'],
    levels: ['college', 'lycee', 'superieur', 'adulte'],
    verifiedBadges: {
      identity: true,
      diploma: true,
      criminalRecord: true,
      pedagogicalInterview: true,
      ethicsCharterSigned: true
    },
    bio: 'Engagée pour la mixité dans la tech, j\'enseigne la programmation (Python, Web, Algorithmique) aux lycéennes en spé NSI et aux femmes en reconversion professionnelle.',
    teachingMethod: 'Pédagogie par projet concret (création d\'une application web ou d\'un mini-jeu), décomposition logique et vulgarisation bienveillante du code.',
    experienceYears: 6,
    languages: ['Français', 'Anglais', 'Allemand'],
    availability: ['Lundi soir', 'Mardi soir', 'Samedi après-midi'],
    featured: false,
    reviews: [
      {
        id: 'rev-9',
        author: 'Manon D.',
        role: 'Élève (Lycée)',
        rating: 5,
        date: 'Il y a 2 mois',
        comment: 'J\'étais la seule fille dans ma classe de NSI et je perdais pied. Leïla m\'a tout réexpliqué avec calme et logique. J\'ai eu 17 au bac blanc !',
        subject: 'Informatique & Programmation',
        studentLevel: 'Terminale NSI'
      }
    ]
  }
];

export const TESTIMONIALS_LIST: TutorReview[] = [
  {
    id: 't-1',
    author: 'Agnès M. (Maman de Julie, 15 ans)',
    role: 'Mère d\'élève',
    rating: 5,
    date: '12 Janvier 2026',
    comment: 'En tant que maman, faire entrer quelqu\'un à la maison n\'est jamais anodin. Le concept 100% féminin de Digitelles m\'a immédiatement rassurée. Notre tutrice Sarah est brillante, ponctuelle et tellement bienveillante. Julie a repris confiance en elle en maths et ses notes ont bondi de 6 points.',
    subject: 'Mathématiques & Physique',
    studentLevel: 'Seconde Générale'
  },
  {
    id: 't-2',
    author: 'Nadia B. (Maman de Sofia et Lina)',
    role: 'Mère d\'élève',
    rating: 5,
    date: '28 Janvier 2026',
    comment: 'Pour des raisons de confort et de sensibilité familiale, nous voulions exclusivement des tutrices femmes pour nos deux filles. La vérification du casier judiciaire et des diplômes est une garantie inestimable. Le crédit d\'impôt immédiat de 50% rend le service très accessible.',
    subject: 'Aide aux devoirs & Français',
    studentLevel: '6ème et 4ème'
  },
  {
    id: 't-3',
    author: 'Camille T. (21 ans, étudiante en Droit)',
    role: 'Étudiante',
    rating: 5,
    date: '04 Février 2026',
    comment: 'J\'avais d\'immenses difficultés méthodologiques pour mes dissertations juridiques. Être accompagnée par une femme bienveillante sans la moindre condescendance a été une révélation. J\'ai validé ma L2 avec mention !',
    subject: 'Méthodologie & Droit',
    studentLevel: 'Université Licence 2'
  },
  {
    id: 't-4',
    author: 'Hélène D. (46 ans, Reconversion professionnelle)',
    role: 'Femme en reconversion',
    rating: 5,
    date: '18 Février 2026',
    comment: 'Reprendre ses études à mon âge était intimidant. Digitelles m\'a mise en relation avec Éléonore pour préparer le concours du CRPE. Une atmosphère d\'écoute et de sororité formidable.',
    subject: 'Préparation Concours CRPE',
    studentLevel: 'Adulte'
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    title: 'Pourquoi les filles s’autocensurent en sciences et comment débloquer leur potentiel ?',
    slug: 'pourquoi-filles-autocensurent-sciences',
    excerpt: 'Dès le collège, le stéréotype inconscient freine les vocations féminines en mathématiques et physique. Découvrez comment un modèle féminin positif change la donne.',
    category: 'Pédagogie & Égalité',
    readTimeMinutes: 5,
    publishedAt: '15 Février 2026',
    authorName: 'Dr. Sarah Benali',
    authorRole: 'Docteure en Mathématiques & Enseignante Digitelles',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    coverImage: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800',
    tags: ['Mathématiques', 'Sciences', 'Confiance en soi', 'Orientation'],
    content: `Le constat est unanime : bien que les filles réussissent souvent mieux scolairement jusqu'en classe de Troisième, elles sont encore minoritaires à choisir les spécialités mathématiques et sciences de l'ingénieur au lycée.

### L'impact du modèle identificatoire (Role Model)
Avoir une tutrice femme qui manie les concepts complexes avec aisance produit un déclic psychologique puissant. L'élève cesse de voir les sciences comme un domaine austère ou réservé aux garçons, et se projette naturellement dans la réussite.

### La méthode du droit à l'erreur
Dans un cadre 100% féminin et sécurisé, la peur du jugement ou du regard d'autrui disparaît. L'élève ose poser des questions qui lui semblaient 'bêtes', teste des hypothèses sans honte, et ancre durablement sa compréhension logique.`
  },
  {
    id: 'art-2',
    title: 'Le cadre 100% féminin : pourquoi la sororité accélère les apprentissages à domicile',
    slug: 'cadre-feminin-sororite-apprentissage',
    excerpt: 'Loin de toute exclusion, le choix d’un environnement exclusivement féminin crée un sanctuaire de sérénité psychologique propice à la concentration et à l’ouverture.',
    category: 'Bien-être & Sécurité',
    readTimeMinutes: 4,
    publishedAt: '02 Février 2026',
    authorName: 'Camille Delorme',
    authorRole: 'Agrégée de Lettres & Responsable Pédagogique',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    tags: ['Sécurité', 'Bienveillance', 'Famille', 'Confiance'],
    content: `Chez Digitelles, nous considérons le domicile comme un lieu sacré d'épanouissement. Pour de nombreuses familles et jeunes filles, savoir que l'intervenante est une femme vérifiée et certifiée enlève instantanément tout frein mental.

### Une liberté de parole retrouvée
Lors des séances de soutien à domicile, l'élève exprime librement ses doutes scolaires mais aussi les pressions qu'elle ressent au quotidien dans sa classe. La tutrice devient une grande sœur académique bienveillante.

### Sérénité totale pour les parents
Les parents savent exactement qui franchit le seuil de leur maison. Chaque profil a fait l'objet d'un contrôle rigoureux : identité, casier judiciaire bulletin n°3 vierge, vérification des diplômes auprès des rectorats et entretien individuel approfondi.`
  },
  {
    id: 'art-3',
    title: 'Brevet et Bac 2026 : Le planning de révision infaillible pour éviter le stress',
    slug: 'brevet-bac-planning-revisions-sans-stress',
    excerpt: 'Découvrez la méthode des blocs temporels et des fiches actives pour organiser les révisions de printemps avec régularité et sérénité.',
    category: 'Méthodologie',
    readTimeMinutes: 6,
    publishedAt: '22 Janvier 2026',
    authorName: 'Maya Fontaine',
    authorRole: 'Professeure des Écoles & Coach Méthodologique',
    authorAvatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200',
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    tags: ['Bac 2026', 'Brevet', 'Méthodologie', 'Organisation'],
    content: `Le secret des mentions d'excellence ne réside pas dans le bachotage de dernière minute, mais dans la régularité espacée et l'entraînement ciblé aux épreuves types.

### 1. La règle des fiches synthétiques actives
Ne recopiez pas passivement votre cours ! Posez des questions au recto de votre fiche et inscrivez la réponse ou la formule au verso pour vous tester activement.

### 2. Le travail en conditions réelles
Chaque quinzaine, faites une épreuve blanche chronométrée. Votre tutrice Digitelles relit votre copie selon la grille officielle des correcteurs et vous aide à gagner les points de méthodologie précieux.`
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'concept',
    question: 'Pourquoi Digitelles est-elle une plateforme 100% féminine ?',
    answer: 'Digitelles a été fondée pour offrir un sanctuaire d’apprentissage sécurisant, bienveillant et dénué de toute pression pour les filles et les femmes. Ce choix répond à une demande forte des mères de famille, des adolescentes souhaitant un modèle de réussite féminin (« role model »), et des femmes adultes en reconversion, tout en respectant les sensibilités personnelles, culturelles et familiales.'
  },
  {
    id: 'faq-2',
    category: 'securite',
    question: 'Comment sont sélectionnées et vérifiées vos tutrices ?',
    answer: 'La sécurité et l’excellence sont notre priorité absolue. Chaque intervenante passe un protocole en 5 étapes strictes : 1. Vérification d’identité certifiée, 2. Contrôle systématique du casier judiciaire vierge (Bulletin n°3 datant de moins de 3 mois), 3. Authentification des diplômes universitaires / grandes écoles, 4. Entretien individuel avec test pédagogique en situation, 5. Signature obligatoire de la Charte Éthique & Bienveillance Digitelles. Moins de 12% des candidates sont retenues.'
  },
  {
    id: 'faq-3',
    category: 'tarifs',
    question: 'Comment fonctionne le Crédit d’Impôt de 50% (Avance Immédiate Urssaf) ?',
    answer: 'Grâce à notre agrément Services à la Personne (SAP), vous bénéficiez de 50% de crédit d’impôt sur toutes vos heures de cours à domicile. Mieux encore : avec le service Avance Immédiate de l’Urssaf activé par Digitelles, vous ne payez que la moitié du prix lors du règlement ! Par exemple, un cours à 38€/h ne vous est facturé que 19€/h directement.'
  },
  {
    id: 'faq-4',
    category: 'pedagogie',
    question: 'Que se passe-t-il si le contact ne passe pas avec la tutrice ?',
    answer: 'Nous proposons une garantie « Premier cours satisfait ou remplacé ». Si lors de la première séance le feeling pédagogique ne correspond pas parfaitement aux attentes de votre fille ou de vous-même, nous vous remboursons intégralement la séance ou nous organisons immédiatement un cours avec une autre tutrice adaptée.'
  },
  {
    id: 'faq-5',
    category: 'pedagogie',
    question: 'Les cours ont-ils lieu à domicile ou en ligne ?',
    answer: 'Notre vocation première est le cours particulier en présentiel au domicile de l\'élève, car le contact humain direct et le suivi physique des cahiers sont incomparables. Cependant, des formats hybrides ou 100% visio sont également disponibles pour les élèves en zones isolées ou lors des périodes d\'examens.'
  },
  {
    id: 'faq-6',
    category: 'recrutement',
    question: 'Comment devenir tutrice chez Digitelles et quelle est la rémunération ?',
    answer: 'Vous devez être une femme majeure, titulaire au minimum d’un diplôme Bac+3 ou inscrite en grande école / université reconnue, et disposer d’un casier judiciaire vierge. Vous fixez vos disponibilités librement et bénéficiez d’une rémunération nette attractive (de 20€ à 35€ net/h selon niveau et profil) avec paiement garanti sous 48h.'
  }
];
