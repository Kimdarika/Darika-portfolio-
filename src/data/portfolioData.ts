export type RouteView = 'home' | 'sorya-ai' | 'aba' | 'fura-habitech' | 'win-clean';

export interface ProjectGalleryImage {
  src: string;
  alt: string;
}

export interface SchoolProject {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  category: 'design' | 'frontend' | 'data' | 'volunteer';
  role: string;
  details: string;
  outcomes: string[];
  image?: string;
  imageAlt?: string;
  gallery?: ProjectGalleryImage[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const PORTFOLIO_EMAIL = 'kimdarika2006@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/darika-kim-a7939b39a/';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    items: [
      'Figma',
      'Wireframes',
      'User Flows',
      'Prototyping',
      'Responsive Layouts',
      'Design Systems',
    ],
  },
  {
    id: 'frontend',
    title: 'Web Development',
    items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Laravel'],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: ['Canva', 'CapCut', 'VS Code', 'Git', 'GitHub', 'Vercel', 'Postman', 'Python', 'SQL'],
  },
];

export const COLLABORATION_SKILLS = ['QA', 'Design Reviews'];
export const LANGUAGE_SKILLS = ['Khmer (Native)', 'English (B2)'];

export const SCHOOL_PROJECTS: SchoolProject[] = [
  {
    id: 'krusarthmey-vc2',
    title: 'Krusarthmey Website · VC2',
    summary: 'Real-world project (VC2): designed and built the Krusarthmey website.',
    tags: ['Figma', 'Frontend', 'VC2'],
    category: 'frontend',
    role: 'Real-World Project (VC2) · UI/UX & Frontend',
    details:
      'Completed as a Virtual Company 2 (VC2) real-world client project at Passerelles Numériques Cambodia, collaborating in a cross-functional student team to design and build the Krusarthmey website.',
    outcomes: [
      'Translated real-world project requirements into responsive web layouts',
      'Collaborated across UI/UX design, frontend implementation, and team reviews',
      'Delivered a clean, accessible website experience for desktop and mobile',
    ],
  },
  {
    id: 'komrong-trip',
    title: 'Komrong Trip Booking · VC1',
    summary: 'Helped design the booking flow and worked on development and QA.',
    tags: ['Figma', 'JavaScript', 'QA'],
    category: 'design',
    role: 'UI/UX Designer & Frontend QA',
    details:
      'Collaborated on a travel booking experience for Koh Rong island trips, mapping step-by-step passenger selection, departure scheduling, and confirmation screens in Figma before contributing to JavaScript implementation and QA testing.',
    outcomes: [
      'Mapped end-to-end passenger and ferry booking flow',
      'Built interactive form validation and booking summary UI',
      'Executed cross-breakpoint QA checks before presentation',
    ],
  },
  {
    id: 'cornerstone-coffee',
    title: 'Cornerstone Coffee Co.',
    summary: 'Built and deployed a responsive coffee shop website.',
    tags: ['HTML', 'CSS', 'Vercel'],
    category: 'frontend',
    role: 'Frontend Developer',
    details:
      'Designed and coded a multi-section responsive website showcasing seasonal menu items, cafe story, and store hours with clean semantic HTML, CSS grid layouts, and deployment on Vercel.',
    outcomes: [
      'Structured responsive menu and location sections for mobile and desktop',
      'Maintained clear visual hierarchy and accessible color contrast',
      'Deployed production static build via Vercel',
    ],
  },
  {
    id: 'cbc-hackathon',
    title: 'CBC Hackathon',
    summary: 'Helped design a chatbot prototype for a financial problem.',
    tags: ['Figma', 'User Flows', 'Prototyping'],
    category: 'design',
    role: 'UI/UX Designer (Hackathon Team)',
    details:
      'Participated in the Credit Bureau Cambodia (CBC) Hackathon to address financial literacy challenges by designing a conversational chatbot prototype that guides users through credit awareness and loan readiness.',
    outcomes: [
      'Mapped conversational decision trees and user onboarding flows',
      'Created interactive Figma prototype for live team pitch',
      'Focused on clear, jargon-free guidance for first-time borrowers',
    ],
  },
  {
    id: 'fashion-shop',
    title: 'Fashion Shop',
    summary: 'Built a responsive storefront using Laravel and Tailwind CSS.',
    tags: ['Laravel', 'Tailwind CSS', 'JavaScript'],
    category: 'frontend',
    role: 'Web Developer',
    details:
      'Engineered a responsive e-commerce storefront with Laravel and Tailwind CSS, featuring category filtering, product detail views, and interactive shopping bag state.',
    outcomes: [
      'Built reusable Blade templates, product cards, navigation, and cart views',
      'Implemented category filtering and responsive grid layouts',
      'Styled consistent spacing and hover states with Tailwind CSS',
    ],
  },
  {
    id: 'student-predictor',
    title: 'Student Performance Predictor',
    summary: 'Explored patterns in academic performance data.',
    tags: ['Python', 'SQL'],
    category: 'data',
    role: 'Data & Web Programming Student',
    details:
      'Analyzed student attendance, study habits, and coursework scores using SQL queries and Python scripts to identify trends influencing academic outcomes.',
    outcomes: [
      'Cleaned and queried structured student datasets using SQL',
      'Explored correlation patterns and feature distributions in Python',
      'Documented findings clearly for academic project review',
    ],
  },
  {
    id: 'rice-classification',
    title: 'Rice Type Classification',
    summary: 'Explored how computer vision can classify rice grains.',
    tags: ['Python'],
    category: 'data',
    role: 'Student Researcher & Developer',
    details:
      'Built an exploratory Python computer vision workflow to examine grain shape, aspect ratio, and color features across regional rice varieties.',
    outcomes: [
      'Tested image preprocessing and feature extraction pipelines',
      'Evaluated classification accuracy across labeled grain samples',
      'Presented practical agricultural technology use cases',
    ],
  },
  {
    id: 'skincare-ecommerce',
    title: 'Skincare E-commerce',
    summary: 'Designed a storefront concept for skincare products.',
    tags: ['Figma', 'Wireframes'],
    category: 'design',
    role: 'UI/UX Designer',
    details:
      'Crafted wireframes and high-fidelity storefront mockups for a skincare brand, emphasizing ingredient transparency, routine pairing, and mobile product browsing.',
    outcomes: [
      'Developed low-fidelity wireframes to validate category navigation',
      'Designed product detail pages highlighting skin type and usage steps',
      'Established clean spacing and neutral editorial presentation',
    ],
  },
  {
    id: 'smartwatch-website',
    title: 'Smartwatch Website',
    summary: 'Built a frontend product landing page.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    role: 'Frontend Developer',
    details:
      'Implemented a responsive product landing page highlighting wearable health tracking features, interactive color/band previews, and technical specifications.',
    outcomes: [
      'Created interactive product variant switcher in vanilla JavaScript',
      'Built responsive feature comparison grid across breakpoints',
      'Optimized layout structure for clear product storytelling',
    ],
  },
  {
    id: 'pnc-event-volunteer',
    title: 'PNC School Event Volunteer · Interviewer',
    summary:
      'Volunteered as an on-site interviewer at a Passerelles Numériques Cambodia school event, engaging visitors and gathering feedback.',
    tags: ['Volunteer', 'PNC Event', 'Communication'],
    category: 'volunteer',
    role: 'Event Volunteer · Interviewer at PNC',
    details:
      'Volunteered as an interviewer during the Passerelles Numériques Cambodia (PNC) Career Fair and campus exhibition event. Collaborated with the student volunteer team to prepare interview questions, conduct friendly on-site interviews with visiting students and guests, and capture event highlights.',
    outcomes: [
      'Conducted on-site interviews with visiting students and event attendees',
      'Represented Passerelles Numériques Cambodia with welcoming communication',
      'Collaborated with the student organizing and media team to capture event highlights',
    ],
    image: '/assets/aistudio/image_e2f68366.png',
    imageAlt:
      'Darika Kim holding a microphone interviewing a visiting student at a Passerelles Numériques Cambodia school event.',
    gallery: [
      {
        src: '/assets/aistudio/image_e2f68366.png',
        alt: 'Darika Kim holding a microphone interviewing a visiting student at a Passerelles Numériques Cambodia school event.',
      },
      {
        src: '/assets/aistudio/image_f6a5cd0f.png',
        alt: 'Darika Kim and fellow PNC event volunteers reviewing interview questions together during the event.',
      },
      {
        src: '/assets/aistudio/image_59fea5af.png',
        alt: 'Darika Kim with PNC volunteer teammates beside the Passerelles Numériques Cambodia Career Fair booth frame.',
      },
      {
        src: '/assets/aistudio/image_7670de0a.png',
        alt: 'Darika Kim wearing her PNC volunteer badge greeting visitors on campus during the school event.',
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'skai-junior',
    isCurrent: true,
    type: 'Junior Designer',
    period: 'Present · Phnom Penh',
    title: 'SKAI Technology · Junior UI/UX Designer',
    description:
      'Led UI/UX and visual design for WIN CLEAN Cambodia—exploring logo directions, designing responsive homepage, service, and quote layouts, refining spacing and hierarchy after design reviews, and delivering the Khmer version, business cards, and social media banners.',
  },
  {
    id: 'skai-intern',
    isCurrent: false,
    type: 'Internship',
    period: '3 August–3 December 2026 · Phnom Penh',
    title: 'SKAI Technology · UI/UX Design Intern',
    description:
      'Designed responsive Figma interfaces, mapped user flows, participated in design reviews, and supported QA across internship projects including Sorya AI, ABA, and Fura Habitech.',
  },
  {
    id: 'pnc',
    isCurrent: false,
    type: 'Education',
    period: '2025–2026',
    title: 'Passerelles Numériques Cambodia · Associate Degree in Development',
    description:
      'Two-year intensive Web Programming track covering UI/UX design fundamentals, frontend engineering, Python, SQL, and collaborative software projects.',
  },
  {
    id: 'high-school',
    isCurrent: false,
    type: 'Education',
    period: '2022–2024',
    title: 'Khnar Sandai High School · Baccalaureate II',
    description: '',
  },
];
