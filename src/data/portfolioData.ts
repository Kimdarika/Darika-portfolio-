export type RouteView = 'home' | 'sorya-ai' | 'aba' | 'fura-habitech' | 'win-clean';

export interface ProjectGalleryImage {
  src: string;
  alt: string;
}

export type ProjectCategory = 'design' | 'frontend' | 'data' | 'volunteer';

export interface SchoolProject {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  category: ProjectCategory;
  categories?: ProjectCategory[];
  role: string;
  details: string;
  outcomes: string[];
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageAspect?: '3/2' | '16/9' | 'auto';
  video?: string;
  videoAlt?: string;
  gallery?: ProjectGalleryImage[];
  liveUrl?: string;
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
    liveUrl: 'https://test-krusarthmey-cz95.vercel.app/',
    image: '/assets/aistudio/image_5a459903.png',
    imageAlt:
      'Krousar Thmey website hero featuring Building Futures Where Every Child belongs, multilingual EN/KH/FR toggle, and Donate Now.',
    imageAspect: 'auto',
    gallery: [
      {
        src: '/assets/aistudio/image_5a459903.png',
        alt: 'Krousar Thmey website hero featuring Building Futures Where Every Child belongs, multilingual EN/KH/FR toggle, and Donate Now.',
      },
      {
        src: '/assets/aistudio/image_4430610a.png',
        alt: 'Krousar Thmey Core Strategic Pillars section highlighting Traditional Music, Khmer Classical & Folk Dance, Shadow Theater, and Arts as Therapy.',
      },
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
    liveUrl: 'https://vc-1-trip-booking.vercel.app/',
    image: '/assets/aistudio/image_444f9b95.png',
    imageAlt:
      'Komrong Booking Trip App homepage hero featuring Explore the Kingdom of Wonder and search filters.',
    imageAspect: 'auto',
    gallery: [
      {
        src: '/assets/aistudio/image_444f9b95.png',
        alt: 'Komrong Booking Trip App homepage hero featuring Explore the Kingdom of Wonder, map lookup, and date search bar.',
      },
      {
        src: '/assets/aistudio/image_99c2c4be.png',
        alt: 'Recommended for You curated selection cards showcasing eco-certified and luxury stays.',
      },
      {
        src: '/assets/aistudio/image_970563a8.png',
        alt: 'All Hotels booking search results with OpenStreetMap location preview, price slider, star rating, and area filters.',
      },
    ],
  },
  {
    id: 'cbc-hackathon',
    title: 'CBC Hackathon',
    summary: 'Helped design a chatbot prototype for a financial problem.',
    tags: ['Figma', 'User Flows', 'Prototyping'],
    category: 'design',
    categories: ['design', 'volunteer'],
    role: 'UI/UX Designer (Hackathon Team)',
    details:
      'Participated in the Credit Bureau Cambodia (CBC) Hackathon to address financial literacy challenges by designing a conversational chatbot prototype that guides users through credit awareness and loan readiness.',
    outcomes: [
      'Mapped conversational decision trees and user onboarding flows',
      'Created interactive Figma prototype for live team pitch',
      'Focused on clear, jargon-free guidance for first-time borrowers',
    ],
    image: '/assets/aistudio/image_175588ec.png',
    imageAlt:
      'Darika Kim and her Passerelles Numériques Cambodia teammates presenting their CBC Hackathon project.',
    gallery: [
      {
        src: '/assets/aistudio/image_175588ec.png',
        alt: 'Darika Kim and her Passerelles Numériques Cambodia teammates presenting their CBC Hackathon project.',
      },
      {
        src: '/assets/aistudio/image_95210189.png',
        alt: 'Passerelles Numériques Cambodia students outside the Institute for Banking Studies during the CBC Hackathon event.',
      },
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
    liveUrl: 'https://fashion-hub-two-swart.vercel.app/',
    image: '/assets/aistudio/image_96dac60c.png',
    imageAlt:
      'Fashion Hub storefront homepage featuring The Art of Style hero banner and navigation.',
    imageAspect: 'auto',
    gallery: [
      {
        src: '/assets/aistudio/image_96dac60c.png',
        alt: 'Fashion Hub storefront homepage featuring The Art of Style hero banner and navigation.',
      },
      {
        src: '/assets/aistudio/image_4ca77bab.png',
        alt: 'Fashion Hub Summer Vibes lookbook showcase section with editorial fashion photography.',
      },
      {
        src: '/assets/aistudio/image_f3a57a38.png',
        alt: 'Fashion Hub Men collection catalog page with category tabs and size, color, and price filters.',
      },
      {
        src: '/assets/aistudio/image_1131241c.png',
        alt: 'Fashion Hub product detail page for Cotton Blouse with gallery thumbnails, Add to Bag, and Buy via Telegram.',
      },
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
    image: '/assets/aistudio/image_bd50a673.png',
    imageAlt:
      'Student Performance Dashboard showing student count, average subject scores, academic details table, participation rate, and examination results charts.',
    imageAspect: 'auto',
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
    image: '/assets/aistudio/image_55a1efe3.png',
    imageAlt:
      'Rice grain morphological comparison chart showing raw spikelet, raw kernel, milled kernel, and cooked kernel across Basmati, Pathum Thani 1, and F2/F3 seed samples.',
    imageAspect: 'auto',
  },
  {
    id: 'smartwatch-website',
    title: 'Smartwatch Website',
    summary: 'Built a frontend product landing page.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    role: 'Frontend Developer',
    details:
      'Implemented the responsive Chronos & Co watch storefront featuring a Luxury Watches for Every Style hero, Featured Collection grid, Men’s/Women’s/Smart category filters, editorial journal, and customer reviews.',
    outcomes: [
      'Created interactive product variant and category filter controls in vanilla JavaScript',
      'Built responsive collection, journal, and testimonial grids across breakpoints',
      'Optimized layout structure for clear luxury and smartwatch storytelling',
    ],
    liveUrl: 'https://watch-app-xi.vercel.app/',
    image: '/assets/aistudio/image_4ab4aaa3.png',
    imageAlt:
      'Chronos & Co Luxury Watches and Smartwatch website hero featuring Luxury Watches for Every Style.',
    imageAspect: 'auto',
    gallery: [
      {
        src: '/assets/aistudio/image_4ab4aaa3.png',
        alt: 'Chronos & Co homepage hero featuring Luxury Watches for Every Style and primary navigation.',
      },
      {
        src: '/assets/aistudio/image_8983dd4c.png',
        alt: 'The Featured Collection product grid showcasing classic and smart timepieces.',
      },
      {
        src: '/assets/aistudio/image_1b68026d.png',
        alt: 'Collection catalog page with All, Men’s, Women’s, Smart, and Limited filter tabs.',
      },
      {
        src: '/assets/aistudio/image_f13b1857.png',
        alt: 'The Chronos Journal editorial blog section with article cards.',
      },
      {
        src: '/assets/aistudio/image_53fe6b4a.png',
        alt: 'Our Values and Our Clients Speak five-star customer testimonials section.',
      },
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
      {
        src: '/assets/aistudio/image_3c7634af.png',
        alt: 'Darika Kim and fellow PNC volunteers standing in front of The 8th Career & Education Fair banner at Passerelles Numériques Cambodia.',
      },
    ],
  },
  {
    id: 'codingate-company-visit',
    title: 'Codingate Technology · Company Visit',
    summary:
      'Joined a study tour and knowledge-exchange visit to Codingate Technology Co., Ltd. with Passerelles Numériques Cambodia.',
    tags: ['Company Visit', 'Codingate', 'PNC'],
    category: 'volunteer',
    role: 'Study Tour Participant · PNC & Codingate Technology',
    details:
      'Participated in the Study Tour & Knowledge Exchange Program between Codingate Technology Co., Ltd. and Passerelles Numériques Cambodia (PNC). Engaged in collaborative sessions with industry developers, practiced teamwork exercises, and learned real-world software company workflows.',
    outcomes: [
      'Exchanged practical insights with engineers and designers at Codingate Technology',
      'Collaborated in group workshops and interactive problem-solving activities',
      'Strengthened understanding of professional software development culture in Cambodia',
    ],
    image: '/assets/codingate-company-visit.png',
    imageAlt:
      'Passerelles Numériques Cambodia students collaborating during a study tour and knowledge exchange visit at Codingate Technology Co., Ltd.',
    imageFit: 'cover',
    imageAspect: '16/9',
  },
  {
    id: 'chhoukshop-ecommerce',
    title: 'ChhoukShop · Beauty E-Commerce',
    summary:
      'Built a responsive Laravel beauty & skincare e-commerce platform with product browsing, About showcase, and member authentication.',
    tags: ['Laravel', 'Tailwind CSS', 'E-Commerce'],
    category: 'frontend',
    role: 'Full-Stack & UI Developer · Laravel',
    details:
      'Developed the ChhoukShop beauty and skincare online store using Laravel and Tailwind CSS. Implemented the multi-section storefront including an interactive hero product carousel, About Us trust highlights, shopping bag access, and a split-screen member login and registration flow.',
    outcomes: [
      'Built responsive Blade views in Laravel for Home, Products, About, Contact, and Auth flows',
      'Designed an engaging gradient hero carousel, customer rating stats, and brand story cards',
      'Created a split-screen member sign-in interface with social login and language selector UI',
    ],
    liveUrl: 'https://ecommerce-frontend-sand-alpha.vercel.app/',
    image: '/assets/aistudio/image_48bf0a4b.png',
    imageAlt:
      'ChhoukShop Laravel e-commerce homepage featuring Liquid Foundation hero and Makeup Artist Collection carousel.',
    imageAspect: 'auto',
    gallery: [
      {
        src: '/assets/aistudio/image_48bf0a4b.png',
        alt: 'ChhoukShop homepage hero featuring Liquid Foundation, customer ratings, and Makeup Artist Collection slider.',
      },
      {
        src: '/assets/aistudio/image_eb87e65c.png',
        alt: 'ChhoukShop About Us section showcasing Your Trusted Beauty Destination, Glow Skin products, and 24/7 support highlights.',
      },
      {
        src: '/assets/aistudio/image_0997bbfe.png',
        alt: 'ChhoukShop split-screen Login page with community highlights, customer review card, and Google sign-in.',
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
