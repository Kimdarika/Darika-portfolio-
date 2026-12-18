import { PortfolioLang } from './LanguageContext';

export type ProjectCategory = 'design' | 'frontend' | 'data' | 'volunteer';

export interface LocalizedProject {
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
  gallery?: { src: string; alt: string }[];
  liveUrl?: string;
}

export interface LocalizedTimelineEntry {
  id: string;
  isCurrent: boolean;
  type: string;
  period: string;
  title: string;
  description: string;
}

export const TRANSLATIONS = {
  en: {
    brandName: 'Darika Kim',
    brandTagline: 'UI/UX Designer & Frontend Developer',
    nav: {
      home: 'Home',
      about: 'About & Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      ariaLabel: 'Color theme switcher',
    },
    hero: {
      roles: [
        'UI/UX Designer & Frontend Developer',
        'Junior UI/UX Designer · SKAI Technology',
        'Figma Prototyping · Laravel & Tailwind CSS',
      ],
      headlineWords: ['Hi,', 'I’m', 'Darika', 'Kim.'],
      headlineAria: 'Hi, I’m Darika Kim.',
      bioPrefix:
        'I’m a Web Programming student at Passerelles Numériques Cambodia. I design responsive interfaces in Figma and build websites with HTML, CSS, JavaScript, Tailwind CSS, and Laravel. At SKAI Technology, I worked as a UI/UX Design Intern on ',
      bioBetween1: ', ',
      bioBetween2: ', and ',
      bioBetween3: ', and as a Junior Designer on ',
      bioSuffix: '.',
      viewWork: 'View My Work',
      getInTouch: 'Get in Touch',
    },
    profileCard: {
      location: 'Phnom Penh, Cambodia',
      roleBadge: 'Junior UI/UX Designer · SKAI',
      focusLabel: 'Focus',
      focusValue: 'Figma & Laravel',
      languagesLabel: 'Languages',
      languagesValue: 'Khmer, English (B2)',
    },
    featuredWork: {
      heading: 'Featured Work at SKAI Technology',
      subtitle:
        'Product and client work from my UI/UX Design internship (Sorya AI, ABA, Fura Habitech) and Junior Designer role (WIN CLEAN Cambodia) in Phnom Penh.',
      contributionLabel: 'My contribution',
      viewCaseStudy: 'View Case Study',
      sorya: {
        role: 'UI/UX Design Intern · Desktop & Mobile',
        title: 'Sorya AI · AI Workspace',
        summary:
          'Sorya AI helps teams manage files, organize projects, and create documents with AI, including documents in Khmer.',
        contribution:
          'Designed desktop and mobile interfaces for file management, project workspaces, and document editing—covering file upload, document search, and explicit empty, success, and error states.',
      },
      aba: {
        role: 'UI/UX Design Intern · Web & Mobile UI',
        title: 'ABA · Digital Interface & Flows',
        summary:
          'Designed structured user flows, responsive UI screens, and clear confirmation states for digital service journeys during my internship at SKAI Technology.',
        contribution:
          'Mapped multi-step flows in Figma, organized reusable interface components, participated in senior design reviews, and supported QA verification across breakpoints.',
      },
      fura: {
        role: 'UI/UX Design Intern · Responsive Web UI',
        title: 'Fura Habitech · Responsive Web UI',
        summary:
          'Designed responsive desktop and mobile layouts in Figma for Fura Habitech, making it easy to browse living spaces, smart habitat features, and schedule viewings.',
        contribution:
          'Created wireframes and high-fidelity screens, structured unit cards and filter layouts, refined visual spacing in design reviews, and supported front-end QA.',
      },
      winClean: {
        role: 'Junior Designer · Multilingual Corporate Website',
        title: 'WIN CLEAN Cambodia · Multilingual Corporate Website',
        summary:
          'The website helps building managers in Phnom Penh explore cleaning and security services and request a quote.',
        contribution:
          'Explored logo directions, designed responsive homepage, service, and quote layouts, refined spacing and hierarchy after design reviews. Worked on the Khmer version, cards, and social media banners.',
      },
    },
    about: {
      heading: 'About & Skills',
      summary:
        'My web programming background at Passerelles Numériques Cambodia directly informs my UI/UX work—from mapping user flows and building interactive Figma prototypes to structuring responsive layouts that developers can implement cleanly.',
      skillGroups: [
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
      ],
      collaborationTitle: 'Collaboration',
      collaborationItems: ['QA', 'Design Reviews'],
      languagesTitle: 'Languages',
      languagesItems: ['Khmer (Native)', 'English (B2)'],
    },
    schoolProjects: {
      heading: 'School & Real-World Projects',
      subtitle:
        'Virtual Company real-world projects (VC1 & VC2), coursework, hackathons, and frontend builds at Passerelles Numériques Cambodia.',
      filters: [
        { id: 'all' as const, label: 'All Projects' },
        { id: 'design' as const, label: 'UI/UX & Design' },
        { id: 'frontend' as const, label: 'Frontend' },
        { id: 'data' as const, label: 'Data & Python' },
        { id: 'volunteer' as const, label: 'Volunteer' },
      ],
      details: 'Details',
      liveSite: 'Live Site',
      modalContributions: 'Key Contributions',
      modalClose: 'Close',
      modalViewImage: 'View full photo',
      modalCloseImage: 'Close photo view',
      modalViewVideo: 'Full screen',
      modalLiveSite: 'Visit Live Site',
      items: [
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
      ] as LocalizedProject[],
    },
    experience: {
      heading: 'Experience & Education',
      subtitle:
        'Timeline of Junior Designer work, industry internship, and academic foundation in Phnom Penh.',
      items: [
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
      ] as LocalizedTimelineEntry[],
    },
    contact: {
      heading: 'Let’s Work Together.',
      subtitle:
        'I’m open to UI/UX design and frontend development opportunities, junior roles, and collaborative projects.',
      sendEmail: 'Send Me an Email',
      linkedin: 'LinkedIn',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
    },
    footer: {
      copyright: '© 2026 Darika Kim',
    },
    caseStudies: {
      backToPortfolio: 'Back to Portfolio',
      allFeaturedWork: 'All Featured Work',
      overviewHeading: 'Project Overview',
      contributionHeading: 'My Contribution as a Team Member',
      decisionsHeading: 'Key Design Decisions',
      roleLabel: 'My Role',
      scopeLabel: 'Scope',
      focusLabel: 'Focus Areas',
      sorya: {
        kicker: 'Case Study · SKAI Technology Internship',
        title: 'Sorya AI · AI Workspace',
        subtitle:
          'Sorya AI helps teams manage files, organize projects, and create documents with AI, including documents in Khmer.',
        roleValue: 'UI/UX Design Intern',
        roleNote: 'Collaborated with product & engineering team',
        scopeValue: 'Desktop & Mobile UI',
        scopeNote: 'File management, workspaces, document editor',
        focusValue: 'Upload, Search & States',
        focusNote: 'Empty, success, and error feedback',
        overview:
          'Teams using Sorya AI needed a unified workspace where they could upload reference files, organize work by project, search across documents, and draft new content with AI—without switching tools when writing in Khmer or English.',
        contribution:
          'Working alongside the SKAI Technology product team, I designed desktop and mobile interfaces in Figma for file management, project workspaces, and document editing. I focused specifically on file upload flows, document search patterns, and designing clear empty, success, and error states for engineering handoff.',
        decisions: [
          {
            title: 'Explicit Upload & Error States',
            body: 'File upload and AI indexing can fail or take time. Designing dedicated empty, success, and error states ensures users know when a file is ready for search or how to retry if an upload fails.',
          },
          {
            title: 'Khmer-Ready Document Editor',
            body: 'Khmer script requires taller line-height and clear spacing around inline controls. The editor pairs Khmer-compatible typography with clean toolbar spacing so bilingual drafts stay readable.',
          },
          {
            title: 'Responsive Mobile File Access',
            body: 'Desktop multi-pane tables collapse into single-column file cards on mobile with thumb-friendly upload and search actions.',
          },
        ],
        screensHeading: 'Final Screens',
        screensSubheading:
          'Desktop workspace, project folders table, upload/generate actions, and inline error state designed in Figma.',
        editorSpecTitle: '3. AI Document Editor (English & Khmer)',
        editorSpecLabel: 'Bilingual Typography Spec',
        editorSpecDesc:
          'Structured document editing canvas with AI drafting actions and Khmer script support.',
        nextLabel: 'Next: ABA',
      },
      aba: {
        kicker: 'Case Study · SKAI Technology Internship',
        title: 'ABA · Digital Interface & Flows',
        subtitle:
          'Designed structured user flows, responsive Figma components, and interactive screen states as part of my UI/UX Design internship at SKAI Technology.',
        roleValue: 'UI/UX Design Intern',
        roleNote: 'Figma flows, UI screens & QA support',
        scopeValue: 'Web & Mobile UI',
        scopeNote: 'Component layout, states & prototypes',
        focusLabel: 'Collaboration',
        focusValue: 'Reviews & QA',
        focusNote: 'Design reviews and implementation checks',
        overview:
          'During my internship at SKAI Technology, I contributed to the ABA project by organizing multi-step user journeys into clear, predictable screens across desktop and mobile viewports.',
        contribution:
          'I mapped user flows in Figma, built responsive interface layouts and reusable components, iterated quickly after senior design reviews, and supported QA verification to ensure visual consistency.',
        decisions: [
          {
            title: 'Step-by-Step Flow Clarity',
            body: 'Grouped dense actions into clear sequential steps so users can review details before confirming.',
          },
          {
            title: 'Consistent Component Hierarchy',
            body: 'Aligned spacing, typography, and interactive card patterns across screens for predictable navigation.',
          },
          {
            title: 'Design Review & QA Alignment',
            body: 'Verified edge states, mobile touch targets, and layout behavior alongside engineering reviews.',
          },
        ],
        screensHeading: 'Final Screen',
        screensSubheading: 'Desktop banking hero, top navigation hierarchy, and language switcher designed in Figma.',
        prevLabel: 'Previous: Sorya AI',
        nextLabel: 'Next: Fura Habitech',
      },
      fura: {
        kicker: 'Case Study · SKAI Technology Internship',
        title: 'Fura Habitech · Responsive Web UI',
        subtitle:
          'Designed responsive web and mobile layouts in Figma for Fura Habitech, focusing on clear space discovery, smart living highlights, and guided inquiry flows.',
        roleValue: 'UI/UX Design Intern',
        roleNote: 'Wireframes, responsive UI & review iterations',
        scopeValue: 'Desktop & Mobile',
        scopeNote: 'Space cards, filters & booking flow',
        focusLabel: 'Process',
        focusValue: 'Figma & QA Checks',
        focusNote: 'Design reviews and cross-device QA',
        overview:
          'Fura Habitech needed an intuitive digital showcase where visitors could browse living spaces, understand smart habitat features, and submit a viewing inquiry effortlessly on any screen size.',
        contribution:
          'As a UI/UX Design Intern at SKAI Technology, I created responsive Figma page layouts, organized card and filter hierarchies, refined UI spacing through design reviews, and supported front-end QA checks.',
        decisions: [
          {
            title: 'Scannable Unit Cards',
            body: 'Structured property specs into concise visual summaries so visitors compare options quickly.',
          },
          {
            title: 'Clear Filter & Navigation Flow',
            body: 'Balanced desktop filter bars with clean mobile stacks so key controls stay easy to reach.',
          },
          {
            title: 'Streamlined Viewing Inquiry',
            body: 'Placed direct inquiry actions alongside unit details to reduce friction from browsing to contact.',
          },
        ],
        screensHeading: 'Final Screens',
        screensSubheading: 'Responsive desktop and mobile property detail layout for Winghouse L designed in Figma.',
        prevLabel: 'Previous: ABA',
        nextLabel: 'Next: WIN CLEAN Cambodia',
      },
      winClean: {
        kicker: 'Case Study · SKAI Technology · Junior Designer',
        title: 'WIN CLEAN Cambodia',
        subtitle:
          'A multilingual corporate website helping building managers in Phnom Penh explore cleaning and security services and request a quote.',
        roleValue: 'Junior UI/UX Designer',
        roleNote: 'Branding exploration & responsive layouts',
        scopeLabel: 'Deliverables',
        scopeValue: 'Web, Cards & Banners',
        scopeNote: 'Homepage, service, quote & Khmer pages',
        focusLabel: 'Localization',
        focusValue: 'English & Khmer',
        focusNote: 'Bilingual typography & hierarchy',
        overview:
          'Building managers in Phnom Penh needed a straightforward way to review WIN CLEAN Cambodia’s commercial cleaning and security services in either English or Khmer and submit a quote request from desktop or mobile.',
        contribution:
          'I explored initial logo directions, designed responsive homepage, service, and quote layouts, and refined spacing and visual hierarchy following team design reviews. I also worked on the Khmer language version, business cards, and social media banners.',
        decisions: [
          {
            title: 'Khmer & English Parity',
            body: 'Khmer headings and body copy naturally take more vertical space than English. Layouts were tested with Khmer-compatible typography so cards and quote forms remain balanced in both languages.',
          },
          {
            title: 'Direct Quote Form Path',
            body: 'Service pages lead directly into a structured quote request form with clear building-type and service-scope fields so managers can inquire without searching for contact details.',
          },
          {
            title: 'Refined Spacing After Reviews',
            body: 'Iterative design reviews tightened section rhythm, card padding, and heading contrast across desktop and mobile breakpoints.',
          },
        ],
        screensHeading: 'Final Screens & Localization',
        screensSubheading:
          'Desktop and mobile homepage, property-type selector, EN / ខ្មែរ language switcher, and quote entry designed in Figma.',
        khmerSampleHeading: 'Khmer Localization Typography Sample',
        prevLabel: 'Previous: Fura Habitech',
      },
    },
  },
  km: {
    brandName: 'ដារីកា គីម',
    brandTagline: 'អ្នករចនា UI/UX និងអ្នកអភិវឌ្ឍន៍ Frontend',
    nav: {
      home: 'ទំព័រដើម',
      about: 'អំពីខ្ញុំ និងជំនាញ',
      projects: 'គម្រោង',
      experience: 'បទពិសោធន៍',
      contact: 'ទំនាក់ទំនង',
      cta: 'ទាក់ទងមកខ្ញុំ',
    },
    theme: {
      light: 'ភ្លឺ',
      dark: 'ងងឹត',
      ariaLabel: 'ប្តូរពណ៌ផ្ទៃ',
    },
    hero: {
      roles: [
        'អ្នករចនា UI/UX និងអ្នកអភិវឌ្ឍន៍ Frontend',
        'អ្នករចនា UI/UX កម្រិតដំបូង · SKAI Technology',
        'គំរូ Figma · Laravel និង Tailwind CSS',
      ],
      headlineWords: ['សួស្តី!', 'ខ្ញុំឈ្មោះ', 'ដារីកា', 'គីម។'],
      headlineAria: 'សួស្តី! ខ្ញុំឈ្មោះ ដារីកា គីម។',
      bioPrefix:
        'ខ្ញុំជានិស្សិតជំនាញសរសេរកម្មវិធីគេហទំព័រនៅ Passerelles Numériques Cambodia។ ខ្ញុំរចនាផ្ទៃប្រើប្រាស់ឆ្លើយតបគ្រប់ទំហំអេក្រង់ក្នុង Figma និងបង្កើតគេហទំព័រជាមួយ HTML, CSS, JavaScript, Tailwind CSS និង Laravel។ នៅ SKAI Technology ខ្ញុំបានធ្វើការជាកម្មសិក្សាការីរចនា UI/UX លើគម្រោង ',
      bioBetween1: ', ',
      bioBetween2: ' និង ',
      bioBetween3: ' ព្រមទាំងជាអ្នករចនាដំបូង (Junior Designer) លើគម្រោង ',
      bioSuffix: '។',
      viewWork: 'មើលស្នាដៃរបស់ខ្ញុំ',
      getInTouch: 'ទាក់ទងមកខ្ញុំ',
    },
    profileCard: {
      location: 'ភ្នំពេញ កម្ពុជា',
      roleBadge: 'អ្នករចនា UI/UX · SKAI',
      focusLabel: 'ជំនាញផ្តោត',
      focusValue: 'Figma & Laravel',
      languagesLabel: 'ភាសា',
      languagesValue: 'ខ្មែរ, អង់គ្លេស (B2)',
    },
    featuredWork: {
      heading: 'ស្នាដៃសំខាន់ៗនៅ SKAI Technology',
      subtitle:
        'គម្រោងផលិតផល និងអតិថិជនពីកម្មសិក្សា UI/UX (Sorya AI, ABA, Fura Habitech) និងតួនាទី Junior Designer (WIN CLEAN Cambodia) នៅរាជធានីភ្នំពេញ។',
      contributionLabel: 'ការចូលរួមរបស់ខ្ញុំ',
      viewCaseStudy: 'មើលករណីសិក្សា',
      sorya: {
        role: 'កម្មសិក្សាការី UI/UX · កុំព្យូទ័រ និងទូរស័ព្ទ',
        title: 'Sorya AI · កន្លែងធ្វើការ AI',
        summary:
          'Sorya AI ជួយក្រុមការងារគ្រប់គ្រងឯកសារ រៀបចំគម្រោង និងបង្កើតឯកសារជាមួយ AI រួមទាំងឯកសារជាភាសាខ្មែរ។',
        contribution:
          'រចនាផ្ទៃប្រើប្រាស់លើកុំព្យូទ័រ និងទូរស័ព្ទសម្រាប់ការគ្រប់គ្រងឯកសារ គម្រោង និងកម្មវិធីកែសម្រួលឯកសារ — រួមមានការផ្ទុកឯកសារ ការស្វែងរក និងស្ថានភាពទទេ ជោគជ័យ និងកំហុស។',
      },
      aba: {
        role: 'កម្មសិក្សាការី UI/UX · គេហទំព័រ និងទូរស័ព្ទ',
        title: 'ABA · ផ្ទៃប្រើប្រាស់ឌីជីថល និងលំហូរការងារ',
        summary:
          'រចនាលំហូរអ្នកប្រើប្រាស់ ទំព័រ UI ដែលឆ្លើយតបគ្រប់អេក្រង់ និងស្ថានភាពបញ្ជាក់ច្បាស់លាស់សម្រាប់សេវាកម្មឌីជីថលក្នុងអំឡុងពេលកម្មសិក្សានៅ SKAI Technology។',
        contribution:
          'គូសបង្ហាញលំហូរច្រើនជំហានក្នុង Figma រៀបចំសមាសភាគ UI ដែលអាចប្រើឡើងវិញបាន ចូលរួមការត្រួតពិនិត្យការរចនា និងគាំទ្រការធ្វើតេស្ត QA។',
      },
      fura: {
        role: 'កម្មសិក្សាការី UI/UX · គេហទំព័រ Responsive',
        title: 'Fura Habitech · គេហទំព័រឆ្លាតវៃ',
        summary:
          'រចនាទម្រង់គេហទំព័រ និងទូរស័ព្ទក្នុង Figma សម្រាប់ Fura Habitech ដើម្បីងាយស្រួលរុករកលំនៅដ្ឋាន មុខងារឆ្លាតវៃ និងកក់ពេលមើលទីតាំង។',
        contribution:
          'បង្កើត Wireframe និងអេក្រង់គំរូលម្អិត រៀបចំកាតបង្ហាញបន្ទប់ និងតម្រងស្វែងរក កែលម្អគម្លាតប្លង់ក្រោយការពិនិត្យ និងគាំទ្រ QA។',
      },
      winClean: {
        role: 'អ្នករចនាកម្រិតដំបូង · គេហទំព័រពហុភាសា',
        title: 'WIN CLEAN Cambodia · គេហទំព័រសាជីវកម្មពហុភាសា',
        summary:
          'គេហទំព័រនេះជួយអ្នកគ្រប់គ្រងអគារនៅភ្នំពេញស្វែងយល់ពីសេវាកម្មសម្អាត និងសន្តិសុខ និងស្នើសុំសម្រង់តម្លៃបានយ៉ាងងាយស្រួល។',
        contribution:
          'ស្រាវជ្រាវគំនិតឡូហ្គោ រចនាទំព័រដើម សេវាកម្ម និងទម្រង់ស្នើសុំតម្លៃ កែលម្អលំដាប់ការរចនាក្រោយការពិនិត្យ និងធ្វើការលើកំណែភាសាខ្មែរ នាមប័ណ្ណ និងបដាបណ្តាញសង្គម។',
      },
    },
    about: {
      heading: 'អំពីខ្ញុំ និងជំនាញ',
      summary:
        'ចំណេះដឹងសរសេរកម្មវិធីគេហទំព័ររបស់ខ្ញុំនៅ Passerelles Numériques Cambodia ជួយគាំទ្រដោយផ្ទាល់ដល់ការងារ UI/UX — ចាប់ពីការរៀបចំលំហូរអ្នកប្រើ និងគំរូ Figma រហូតដល់ប្លង់ដែលអ្នកអភិវឌ្ឍន៍អាចកូដបានស្អាត។',
      skillGroups: [
        {
          id: 'ui-ux',
          title: 'ការរចនា UI/UX',
          items: [
            'Figma',
            'Wireframes',
            'លំហូរអ្នកប្រើ',
            'Prototyping',
            'Responsive Layouts',
            'Design Systems',
          ],
        },
        {
          id: 'frontend',
          title: 'ការអភិវឌ្ឍន៍គេហទំព័រ',
          items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Laravel'],
        },
        {
          id: 'tools',
          title: 'ឧបករណ៍',
          items: ['Canva', 'CapCut', 'VS Code', 'Git', 'GitHub', 'Vercel', 'Postman', 'Python', 'SQL'],
        },
      ],
      collaborationTitle: 'ការសហការ',
      collaborationItems: ['QA', 'ការពិនិត្យការរចនា'],
      languagesTitle: 'ភាសា',
      languagesItems: ['ខ្មែរ (ភាសាកំណើត)', 'អង់គ្លេស (B2)'],
    },
    schoolProjects: {
      heading: 'គម្រោងសាលា និងគម្រោងជាក់ស្តែង',
      subtitle:
        'គម្រោងក្រុមហ៊ុននិម្មិតជាក់ស្តែង (VC1 & VC2) កិច្ចការសាលា Hackathon និងគេហទំព័រ Frontend នៅ Passerelles Numériques Cambodia។',
      filters: [
        { id: 'all' as const, label: 'គម្រោងទាំងអស់' },
        { id: 'design' as const, label: 'UI/UX និងរចនា' },
        { id: 'frontend' as const, label: 'Frontend' },
        { id: 'data' as const, label: 'ទិន្នន័យ និង Python' },
        { id: 'volunteer' as const, label: 'ការងារស្ម័គ្រចិត្ត' },
      ],
      details: 'ព័ត៌មានលម្អិត',
      liveSite: 'គេហទំព័រផ្ទាល់',
      modalContributions: 'ការរួមចំណែកសំខាន់ៗ',
      modalClose: 'បិទ',
      modalViewImage: 'មើលរូបភាពពេញ',
      modalCloseImage: 'បិទរូបភាព',
      modalViewVideo: 'មើលពេញអេក្រង់',
      modalLiveSite: 'បើកគេហទំព័រផ្ទាល់',
      items: [
        {
          id: 'krusarthmey-vc2',
          title: 'គេហទំព័រ Krusarthmey · VC2',
          summary: 'គម្រោងជាក់ស្តែង (VC2)៖ រចនា និងបង្កើតគេហទំព័រ Krusarthmey។',
          tags: ['Figma', 'Frontend', 'VC2'],
          category: 'frontend',
          role: 'គម្រោងជាក់ស្តែង (VC2) · UI/UX & Frontend',
          details:
            'បានបញ្ចប់ជាគម្រោងអតិថិជនពិតប្រាកដ Virtual Company 2 (VC2) នៅ Passerelles Numériques Cambodia ដោយសហការជាក្រុមដើម្បីរចនា និងបង្កើតគេហទំព័រ Krusarthmey។',
          outcomes: [
            'បម្លែងតម្រូវការគម្រោងពិតប្រាកដទៅជាប្លង់គេហទំព័រ Responsive',
            'សហការលើការរចនា UI/UX ការសរសេរកូដ Frontend និងការពិនិត្យក្រុម',
            'ផ្តល់ជូនបទពិសោធន៍គេហទំព័រស្អាត និងងាយប្រើលើកុំព្យូទ័រ និងទូរស័ព្ទ',
          ],
          liveUrl: 'https://test-krusarthmey-cz95.vercel.app/',
          image: '/assets/aistudio/image_5a459903.png',
          imageAlt:
            'ទំព័រដើមគេហទំព័រ Krousar Thmey ដែលមានបដា Building Futures Where Every Child belongs, ការប្តូរភាសា EN/KH/FR និងប៊ូតុង Donate Now។',
          imageAspect: 'auto',
          gallery: [
            {
              src: '/assets/aistudio/image_5a459903.png',
              alt: 'ទំព័រដើមគេហទំព័រ Krousar Thmey ដែលមានបដា Building Futures Where Every Child belongs, ការប្តូរភាសា EN/KH/FR និងប៊ូតុង Donate Now។',
            },
            {
              src: '/assets/aistudio/image_4430610a.png',
              alt: 'ផ្នែក Core Strategic Pillars របស់គេហទំព័រ Krousar Thmey ដែលបង្ហាញពីតន្ត្រីប្រពៃណី របាំបុរាណ និងសិល្បៈ។',
            },
          ],
        },
        {
          id: 'komrong-trip',
          title: 'ប្រព័ន្ធកក់ដំណើរកម្សាន្តកោះរ៉ុង · VC1',
          summary: 'ជួយរចនាលំហូរការកក់ និងធ្វើការលើការអភិវឌ្ឍន៍ និង QA។',
          tags: ['Figma', 'JavaScript', 'QA'],
          category: 'design',
          role: 'អ្នករចនា UI/UX និង Frontend QA',
          details:
            'សហការលើបទពិសោធន៍កក់ដំណើរកម្សាន្តទៅកោះរ៉ុង ដោយរៀបចំជំហានជ្រើសរើសអ្នកដំណើរ កាលវិភាគទូក និងទំព័របញ្ជាក់ក្នុង Figma មុនចូលរួមអភិវឌ្ឍជាមួយ JavaScript និង QA។',
          outcomes: [
            'រៀបចំលំហូរកក់សំបុត្រទូក និងអ្នកដំណើរពេញលេញ',
            'បង្កើតការផ្ទៀងផ្ទាត់ទម្រង់ និងផ្ទាំងសង្ខេបការកក់',
            'ធ្វើតេស្ត QA ឆ្លងកាត់ទំហំអេក្រង់មុនការបង្ហាញគម្រោង',
          ],
          liveUrl: 'https://vc-1-trip-booking.vercel.app/',
          image: '/assets/aistudio/image_444f9b95.png',
          imageAlt:
            'ទំព័រដើមកម្មវិធី Komrong Booking Trip App ដែលបង្ហាញបដា Explore the Kingdom of Wonder និងរបារស្វែងរក។',
          imageAspect: 'auto',
          gallery: [
            {
              src: '/assets/aistudio/image_444f9b95.png',
              alt: 'ទំព័រដើមកម្មវិធី Komrong Booking Trip App ដែលបង្ហាញបដា Explore the Kingdom of Wonder ផែនទី និងកាលបរិច្ឆេទ។',
            },
            {
              src: '/assets/aistudio/image_99c2c4be.png',
              alt: 'ផ្នែក Recommended for You ដែលបង្ហាញកាតសណ្ឋាគារ និងបទពិសោធន៍សម្រាប់អ្នកដំណើរ។',
            },
            {
              src: '/assets/aistudio/image_970563a8.png',
              alt: 'ទំព័រលទ្ធផលសណ្ឋាគារ All Hotels ដែលមានផែនទី OpenStreetMap តម្រងតម្លៃ ផ្កាយ និងទីតាំង។',
            },
          ],
        },
        {
          id: 'cbc-hackathon',
          title: 'CBC Hackathon',
          summary: 'ជួយរចនាគំរូ Chatbot សម្រាប់ដោះស្រាយបញ្ហាហិរញ្ញវត្ថុ។',
          tags: ['Figma', 'User Flows', 'Prototyping'],
          category: 'design',
          categories: ['design', 'volunteer'],
          role: 'អ្នករចនា UI/UX (ក្រុម Hackathon)',
          details:
            'ចូលរួមកម្មវិធីប្រកួត CBC Hackathon ដើម្បីដោះស្រាយបញ្ហាចំណេះដឹងហិរញ្ញវត្ថុ ដោយរចនាគំរូ Chatbot ជួយណែនាំអ្នកប្រើអំពីឥណទាន និងការត្រៀមខ្លួនស្នើកម្ចី។',
          outcomes: [
            'គូសបង្ហាញលំហូរសន្ទនា និងការណែនាំអ្នកប្រើដំបូង',
            'បង្កើតគំរូអន្តរកម្មក្នុង Figma សម្រាប់ការប្រកួតផ្ទាល់',
            'ផ្តោតលើពាក្យពេចន៍ងាយយល់សម្រាប់អ្នកខ្ចីប្រាក់ថ្មីថ្មោង',
          ],
          image: '/assets/aistudio/image_175588ec.png',
          imageAlt:
            'ដារីកា គីម និងមិត្តរួមក្រុម Passerelles Numériques Cambodia កំពុងធ្វើបទបង្ហាញគម្រោង CBC Hackathon។',
          gallery: [
            {
              src: '/assets/aistudio/image_175588ec.png',
              alt: 'ដារីកា គីម និងមិត្តរួមក្រុម Passerelles Numériques Cambodia កំពុងធ្វើបទបង្ហាញគម្រោង CBC Hackathon។',
            },
            {
              src: '/assets/aistudio/image_95210189.png',
              alt: 'និស្សិត Passerelles Numériques Cambodia នៅមុខវិទ្យាស្ថានសិក្សាបច្ចេកទេសធនាគារ ក្នុងកម្មវិធី CBC Hackathon។',
            },
          ],
        },
        {
          id: 'fashion-shop',
          title: 'ហាងសម្លៀកបំពាក់ Fashion Shop',
          summary: 'បង្កើតហាងអនឡាញ Responsive ដោយប្រើ Laravel និង Tailwind CSS។',
          tags: ['Laravel', 'Tailwind CSS', 'JavaScript'],
          category: 'frontend',
          role: 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ',
          details:
            'បង្កើតហាងអនឡាញដោយប្រើ Laravel និង Tailwind CSS រួមមានការច្រោះប្រភេទទំនិញ ទំព័រព័ត៌មានផលិតផល និងកន្ត្រកទិញទំនិញ។',
          outcomes: [
            'បង្កើតគំរូ Blade កាតផលិតផល របាររុករក និងកន្ត្រកទំនិញ',
            'ដាក់មុខងារច្រោះប្រភេទផលិតផល និងក្រឡាប្លង់ Responsive',
            'រៀបចំគម្លាត និងស្ថានភាព Hover ជាមួយ Tailwind CSS',
          ],
          liveUrl: 'https://fashion-hub-two-swart.vercel.app/',
          image: '/assets/aistudio/image_96dac60c.png',
          imageAlt:
            'ទំព័រដើមគេហទំព័រ Fashion Hub ដែលបង្ហាញបដា The Art of Style និងរបាររុករក។',
          imageAspect: 'auto',
          gallery: [
            {
              src: '/assets/aistudio/image_96dac60c.png',
              alt: 'ទំព័រដើមគេហទំព័រ Fashion Hub ដែលបង្ហាញបដា The Art of Style និងរបាររុករក។',
            },
            {
              src: '/assets/aistudio/image_4ca77bab.png',
              alt: 'ផ្នែកបង្ហាញ Lookbook រដូវក្តៅនៅលើគេហទំព័រ Fashion Hub។',
            },
            {
              src: '/assets/aistudio/image_f3a57a38.png',
              alt: 'ទំព័រប្រភេទសម្លៀកបំពាក់បុរស និងតម្រងស្វែងរកតាមទំហំ ពណ៌ និងតម្លៃ។',
            },
            {
              src: '/assets/aistudio/image_1131241c.png',
              alt: 'ទំព័រព័ត៌មានលម្អិតផលិតផល Cotton Blouse ជាមួយប៊ូតុង Add to Bag និង Buy via Telegram។',
            },
          ],
        },
        {
          id: 'student-predictor',
          title: 'ការវិភាគលទ្ធផលសិក្សាសិស្ស',
          summary: 'សិក្សាទំនោរទិន្នន័យសមិទ្ធផលសិក្សារបស់សិស្ស។',
          tags: ['Python', 'SQL'],
          category: 'data',
          role: 'និស្សិតទិន្នន័យ និងសរសេរកម្មវិធី',
          details:
            'វិភាគវត្តមាន ទម្លាប់សិក្សា និងពិន្ទុរបស់សិស្សដោយប្រើ SQL និង Python ដើម្បីស្វែងរកកត្តាជះឥទ្ធិពលដល់លទ្ធផលសិក្សា។',
          outcomes: [
            'សម្អាត និងទាញទិន្នន័យសិស្សដោយប្រើ SQL',
            'ស្វែងរកទំនាក់ទំនង និងទំនោរទិន្នន័យក្នុង Python',
            'សរសេររបាយការណ៍លទ្ធផលសម្រាប់ការពិនិត្យសិក្សា',
          ],
          image: '/assets/aistudio/image_bd50a673.png',
          imageAlt:
            'ផ្ទាំងទិន្នន័យ Student Performance Dashboard បង្ហាញចំនួនសិស្ស ពិន្ទុមធ្យមតាមមុខវិជ្ជា តារាងព័ត៌មានសិក្សា និងក្រាហ្វិកលទ្ធផលប្រឡង។',
          imageAspect: 'auto',
        },
        {
          id: 'rice-classification',
          title: 'ការបែងចែកប្រភេទគ្រាប់អង្ករ',
          summary: 'សិក្សាការប្រើ Computer Vision ដើម្បីបែងចែកប្រភេទគ្រាប់អង្ករ។',
          tags: ['Python'],
          category: 'data',
          role: 'និស្សិតស្រាវជ្រាវ និងអភិវឌ្ឍន៍',
          details:
            'បង្កើតដំណើរការវិភាគរូបភាពក្នុង Python ដើម្បីពិនិត្យរូបរាង សមាមាត្រ និងពណ៌គ្រាប់អង្ករតាមប្រភេទផ្សេងៗក្នុងតំបន់។',
          outcomes: [
            'សាកល្បងការរៀបចំរូបភាព និងការទាញលក្ខណៈពិសេស',
            'វាយតម្លៃភាពត្រឹមត្រូវលើទិន្នន័យគំរូគ្រាប់អង្ករ',
            'បង្ហាញពីការអនុវត្តជាក់ស្តែងក្នុងវិស័យកសិកម្ម',
          ],
          image: '/assets/aistudio/image_55a1efe3.png',
          imageAlt:
            'តារាងប្រៀបធៀបរូបរាងគ្រាប់អង្ករពីគ្រាប់ស្រូវឆៅ អង្ករឆៅ អង្ករសម្រិត និងបាយឆ្អិនសម្រាប់ពូជ Basmati, Pathum Thani 1 និងគំរូ F2/F3។',
          imageAspect: 'auto',
        },
        {
          id: 'smartwatch-website',
          title: 'គេហទំព័រនាឡិកាឆ្លាតវៃ',
          summary: 'បង្កើតទំព័រណែនាំផលិតផល Frontend។',
          tags: ['HTML', 'CSS', 'JavaScript'],
          category: 'frontend',
          role: 'អ្នកអភិវឌ្ឍន៍ Frontend',
          details:
            'បង្កើតគេហទំព័រលក់នាឡិកា Chronos & Co Responsive ដែលរួមមានផ្នែក Hero បង្ហាញបណ្តុំផលិតផលពិសេស ការច្រោះប្រភេទនាឡិកាបុរស នារី និងនាឡិកាឆ្លាតវៃ ប្លុកអត្ថបទ និងមតិអតិថិជន។',
          outcomes: [
            'បង្កើតមុខងារច្រោះប្រភេទ និងប្តូរជម្រើសផលិតផលដោយប្រើ JavaScript',
            'រៀបចំតារាងបង្ហាញបណ្តុំនាឡិកា អត្ថបទ និងមតិអតិថិជនគ្រប់ទំហំអេក្រង់',
            'រៀបចំរចនាសម្ព័ន្ធបង្ហាញផលិតផលឱ្យទាក់ទាញ និងងាយស្រួលស្វែងរក',
          ],
          liveUrl: 'https://watch-app-xi.vercel.app/',
          image: '/assets/aistudio/image_4ab4aaa3.png',
          imageAlt:
            'ទំព័រដើមគេហទំព័រ Chronos & Co បង្ហាញនាឡិកាប្រណីត និងនាឡិកាឆ្លាតវៃ។',
          imageAspect: 'auto',
          gallery: [
            {
              src: '/assets/aistudio/image_4ab4aaa3.png',
              alt: 'ទំព័រដើម Chronos & Co ដែលមានបដា Luxury Watches for Every Style។',
            },
            {
              src: '/assets/aistudio/image_8983dd4c.png',
              alt: 'ផ្នែក The Featured Collection បង្ហាញម៉ូដនាឡិកាបុរាណ និងនាឡិកាឆ្លាតវៃ។',
            },
            {
              src: '/assets/aistudio/image_1b68026d.png',
              alt: 'ទំព័រប្រភេទនាឡិកាដែលមានការច្រោះតាម All, Men’s, Women’s, Smart និង Limited។',
            },
            {
              src: '/assets/aistudio/image_f13b1857.png',
              alt: 'ផ្នែក The Chronos Journal បង្ហាញអត្ថបទណែនាំអំពីនាឡិកា។',
            },
            {
              src: '/assets/aistudio/image_53fe6b4a.png',
              alt: 'ផ្នែក Our Values និងមតិយោបល់អតិថិជនផ្កាយ ៥ នៅលើគេហទំព័រ។',
            },
          ],
        },
        {
          id: 'pnc-event-volunteer',
          title: 'អ្នកស្ម័គ្រចិត្តកម្មវិធីសាលា PNC · អ្នកសម្ភាសន៍',
          summary:
            'ចូលរួមស្ម័គ្រចិត្តជាអ្នកសម្ភាសន៍ក្នុងកម្មវិធីសាលា Passerelles Numériques Cambodia ដើម្បីភ្ជាប់ទំនាក់ទំនង និងប្រមូលមតិយោបល់ពីអ្នកចូលរួម។',
          tags: ['ស្ម័គ្រចិត្ត', 'កម្មវិធី PNC', 'ទំនាក់ទំនង'],
          category: 'volunteer',
          role: 'អ្នកស្ម័គ្រចិត្តកម្មវិធី · អ្នកសម្ភាសន៍នៅ PNC',
          details:
            'បានចូលរួមស្ម័គ្រចិត្តជាអ្នកសម្ភាសន៍ក្នុងកម្មវិធីពិព័រណ៍ការងារ និងព្រឹត្តិការណ៍សាលារបស់ Passerelles Numériques Cambodia (PNC)។ បានសហការជាមួយក្រុមអ្នកស្ម័គ្រចិត្តដើម្បីរៀបចំសំណួរ សម្ភាសន៍សិស្សានុសិស្ស និងភ្ញៀវចូលរួមយ៉ាងរួសរាយ និងចងក្រងសកម្មភាពសំខាន់ៗប្រចាំកម្មវិធី។',
          outcomes: [
            'ធ្វើបទសម្ភាសន៍ផ្ទាល់ជាមួយសិស្សានុសិស្ស និងអ្នកចូលរួមក្នុងកម្មវិធី',
            'តំណាងឱ្យ Passerelles Numériques Cambodia ដោយការទំនាក់ទំនងច្បាស់លាស់ និងរួសរាយ',
            'សហការជាមួយក្រុមរៀបចំកម្មវិធី និងក្រុមផ្សព្វផ្សាយដើម្បីចងក្រងសកម្មភាពសំខាន់ៗ',
          ],
          image: '/assets/aistudio/image_e2f68366.png',
          imageAlt:
            'ដារីកា គីម កំពុងកាន់មីក្រូហ្វូនសម្ភាសន៍សិស្សចូលរួមក្នុងកម្មវិធីសាលា Passerelles Numériques Cambodia។',
          gallery: [
            {
              src: '/assets/aistudio/image_e2f68366.png',
              alt: 'ដារីកា គីម កំពុងកាន់មីក្រូហ្វូនសម្ភាសន៍សិស្សចូលរួមក្នុងកម្មវិធីសាលា Passerelles Numériques Cambodia។',
            },
            {
              src: '/assets/aistudio/image_f6a5cd0f.png',
              alt: 'ដារីកា គីម និងក្រុមអ្នកស្ម័គ្រចិត្ត PNC កំពុងរៀបចំសំណួរសម្ភាសន៍រួមគ្នាក្នុងកម្មវិធី។',
            },
            {
              src: '/assets/aistudio/image_59fea5af.png',
              alt: 'ដារីកា គីម ជាមួយក្រុមអ្នកស្ម័គ្រចិត្ត PNC នៅក្បែរស្តង់ពិព័រណ៍ការងារ Passerelles Numériques Cambodia។',
            },
            {
              src: '/assets/aistudio/image_7670de0a.png',
              alt: 'ដារីកា គីម ពាក់កាតអ្នកស្ម័គ្រចិត្ត PNC ស្វាគមន៍ភ្ញៀវចូលរួមក្នុងបរិវេណសាលា។',
            },
            {
              src: '/assets/aistudio/image_3c7634af.png',
              alt: 'ដារីកា គីម និងក្រុមអ្នកស្ម័គ្រចិត្ត PNC ឈរនៅមុខផ្ទាំងកម្មវិធីពិព័រណ៍ការងារ និងការសិក្សាលើកទី៨ នៅ Passerelles Numériques Cambodia។',
            },
          ],
        },
        {
          id: 'codingate-company-visit',
          title: 'ទស្សនកិច្ចសិក្សានៅក្រុមហ៊ុន Codingate Technology',
          summary:
            'ចូលរួមកម្មវិធីទស្សនកិច្ចសិក្សា និងផ្លាស់ប្តូរបទពិសោធន៍នៅក្រុមហ៊ុន Codingate Technology ជាមួយ Passerelles Numériques Cambodia។',
          tags: ['ទស្សនកិច្ចសិក្សា', 'Codingate', 'PNC'],
          category: 'volunteer',
          role: 'អ្នកចូលរួមទស្សនកិច្ចសិក្សា · PNC & Codingate Technology',
          details:
            'បានចូលរួមក្នុងកម្មវិធីទស្សនកិច្ចសិក្សា ស្តីពីការផ្លាស់ប្តូរបទពិសោធន៍រវាងក្រុមហ៊ុន Codingate Technology Co., Ltd. និងអង្គការ Passerelles Numériques Cambodia (PNC)។ បានសហការពិភាក្សា ធ្វើលំហាត់ជាក្រុម និងស្វែងយល់ពីដំណើរការការងារអភិវឌ្ឍន៍កម្មវិធីជាក់ស្តែងក្នុងវិស័យបច្ចេកវិទ្យា។',
          outcomes: [
            'ផ្លាស់ប្តូរចំណេះដឹង និងបទពិសោធន៍ជាមួយវិស្វករ និងអ្នករចនានៅក្រុមហ៊ុន Codingate Technology',
            'ចូលរួមសកម្មភាពសិក្ខាសាលា និងដោះស្រាយលំហាត់ជាក្រុម',
            'ពង្រឹងការយល់ដឹងអំពីបរិយាកាសការងារបច្ចេកវិទ្យាវិជ្ជាជីវៈនៅកម្ពុជា',
          ],
          image: '/assets/codingate-company-visit.png',
          imageAlt:
            'និស្សិត Passerelles Numériques Cambodia កំពុងសហការសិក្សាក្នុងកម្មវិធីទស្សនកិច្ចសិក្សានៅក្រុមហ៊ុន Codingate Technology។',
          imageFit: 'cover',
          imageAspect: '16/9',
        },
        {
          id: 'chhoukshop-ecommerce',
          title: 'ChhoukShop · គេហទំព័រលក់គ្រឿងសំអាង',
          summary:
            'បង្កើតគេហទំព័រលក់ផលិតផលថែរក្សាសម្រស់ដោយប្រើ Laravel និង Tailwind CSS រួមមានការបង្ហាញផលិតផល ទំព័រអំពីហាង និងប្រព័ន្ធចូលគណនី។',
          tags: ['Laravel', 'Tailwind CSS', 'E-Commerce'],
          category: 'frontend',
          role: 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ · Laravel',
          details:
            'បានអភិវឌ្ឍហាងអនឡាញគ្រឿងសំអាង ChhoukShop ដោយប្រើប្រាស់ Laravel និង Tailwind CSS។ គេហទំព័ររួមមានផ្នែក Hero ប្តូររូបភាពផលិតផល ទំព័រ About Us បង្ហាញភាពជឿជាក់ កន្ត្រកទំនិញ និងទម្រង់ចូលគណនីសមាជិកបែប Split-Screen។',
          outcomes: [
            'បង្កើតទំព័រ Laravel Blade Responsive សម្រាប់ទំព័រដើម ផលិតផល អំពីយើង ទំនាក់ទំនង និង Login/Register',
            'រចនាផ្នែក Hero Carousel ស្ថិតិអតិថិជន និងកាតព័ត៌មានផលិតផលថែរក្សាស្បែក',
            'បង្កើតទម្រង់ចូលគណនីសមាជិកជាមួយការចូលតាម Google និងការប្តូរភាសា',
          ],
          liveUrl: 'https://ecommerce-frontend-sand-alpha.vercel.app/',
          image: '/assets/aistudio/image_48bf0a4b.png',
          imageAlt:
            'ទំព័រដើមគេហទំព័រ ChhoukShop ដែលបង្ហាញបដា Liquid Foundation និង Makeup Artist Collection។',
          imageAspect: 'auto',
          gallery: [
            {
              src: '/assets/aistudio/image_48bf0a4b.png',
              alt: 'ទំព័រដើម ChhoukShop បង្ហាញផលិតផល Liquid Foundation និងស្ថិតិអតិថិជន។',
            },
            {
              src: '/assets/aistudio/image_eb87e65c.png',
              alt: 'ទំព័រ About Us របស់ ChhoukShop បង្ហាញផលិតផលថែរក្សាស្បែក Glow Skin និងសេវាគាំទ្រ 24/7។',
            },
            {
              src: '/assets/aistudio/image_0997bbfe.png',
              alt: 'ទំព័រ Login របស់ ChhoukShop ជាមួយការវាយតម្លៃអតិថិជន និងប៊ូតុងចូលតាម Google។',
            },
          ],
        },
      ] as LocalizedProject[],
    },
    experience: {
      heading: 'បទពិសោធន៍ និងការអប់រំ',
      subtitle: 'កាលប្បវត្តិការងារជា Junior Designer កម្មសិក្សា និងការសិក្សានៅភ្នំពេញ។',
      items: [
        {
          id: 'skai-junior',
          isCurrent: true,
          type: 'អ្នករចនាកម្រិតដំបូង',
          period: 'បច្ចុប្បន្ន · ភ្នំពេញ',
          title: 'SKAI Technology · Junior UI/UX Designer',
          description:
            'ដឹកនាំការរចនា UI/UX និងក្រាហ្វិកសម្រាប់ WIN CLEAN Cambodia — ស្រាវជ្រាវឡូហ្គោ រចនាទំព័រដើម សេវាកម្ម និងទម្រង់ស្នើតម្លៃ កែលម្អប្លង់ក្រោយការពិនិត្យ និងផលិតកំណែភាសាខ្មែរ នាមប័ណ្ណ និងបដាបណ្តាញសង្គម។',
        },
        {
          id: 'skai-intern',
          isCurrent: false,
          type: 'កម្មសិក្សា',
          period: '៣ សីហា–៣ ធ្នូ ២០២៦ · ភ្នំពេញ',
          title: 'SKAI Technology · កម្មសិក្សាការីរចនា UI/UX',
          description:
            'រចនាផ្ទៃប្រើប្រាស់ Responsive ក្នុង Figma គូសលំហូរអ្នកប្រើ ចូលរួមពិនិត្យការរចនា និងគាំទ្រការធ្វើតេស្ត QA លើគម្រោងដូចជា Sorya AI, ABA និង Fura Habitech។',
        },
        {
          id: 'pnc',
          isCurrent: false,
          type: 'ការអប់រំ',
          period: '២០២៥–២០២៦',
          title: 'Passerelles Numériques Cambodia · បរិញ្ញាបត្ររងផ្នែកអភិវឌ្ឍន៍កម្មវិធី',
          description:
            'កម្មវិធីសិក្សា Web Programming រយៈពេល ២ ឆ្នាំ គ្របដណ្តប់លើមូលដ្ឋាន UI/UX ការសរសេរ Frontend, Python, SQL និងគម្រោងសហការក្រុម។',
        },
        {
          id: 'high-school',
          isCurrent: false,
          type: 'ការអប់រំ',
          period: '២០២២–២០២៤',
          title: 'វិទ្យាល័យ ខ្នារសណ្តាយ · សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ',
          description: '',
        },
      ] as LocalizedTimelineEntry[],
    },
    contact: {
      heading: 'មកសហការជាមួយគ្នា។',
      subtitle:
        'ខ្ញុំបើកចំហសម្រាប់ឱកាសការងាររចនា UI/UX និងការអភិវឌ្ឍន៍ Frontend តួនាទីកម្រិតដំបូង និងគម្រោងសហការនានា។',
      sendEmail: 'ផ្ញើអ៊ីមែលមកខ្ញុំ',
      linkedin: 'LinkedIn',
      copyEmail: 'ចម្លងអ៊ីមែល',
      emailCopied: 'បានចម្លងអ៊ីមែល',
    },
    footer: {
      copyright: '© ២០២៦ ដារីកា គីម',
    },
    caseStudies: {
      backToPortfolio: 'ត្រឡប់ទៅផលប័ត្រ',
      allFeaturedWork: 'ស្នាដៃសំខាន់ៗទាំងអស់',
      overviewHeading: 'ទិដ្ឋភាពទូទៅនៃគម្រោង',
      contributionHeading: 'ការចូលរួមរបស់ខ្ញុំក្នុងក្រុម',
      decisionsHeading: 'ការសម្រេចចិត្តរចនាសំខាន់ៗ',
      roleLabel: 'តួនាទីរបស់ខ្ញុំ',
      scopeLabel: 'វិសាលភាព',
      focusLabel: 'ចំណុចផ្តោតសំខាន់',
      sorya: {
        kicker: 'ករណីសិក្សា · កម្មសិក្សានៅ SKAI Technology',
        title: 'Sorya AI · កន្លែងធ្វើការ AI',
        subtitle:
          'Sorya AI ជួយក្រុមការងារគ្រប់គ្រងឯកសារ រៀបចំគម្រោង និងបង្កើតឯកសារជាមួយ AI រួមទាំងឯកសារជាភាសាខ្មែរ។',
        roleValue: 'កម្មសិក្សាការីរចនា UI/UX',
        roleNote: 'សហការជាមួយក្រុមផលិតផល និងវិស្វកម្ម',
        scopeValue: 'UI កុំព្យូទ័រ និងទូរស័ព្ទ',
        scopeNote: 'គ្រប់គ្រងឯកសារ កន្លែងធ្វើការ និងកម្មវិធីកែឯកសារ',
        focusValue: 'ផ្ទុកឯកសារ ស្វែងរក និងស្ថានភាព',
        focusNote: 'ស្ថានភាពទទេ ជោគជ័យ និងកំហុស',
        overview:
          'ក្រុមការងារដែលប្រើ Sorya AI ត្រូវការកន្លែងធ្វើការរួមមួយដែលអាចផ្ទុកឯកសារ រៀបចំការងារតាមគម្រោង ស្វែងរកឯកសារ និងព្រាងអត្ថបទជាមួយ AI ទាំងភាសាខ្មែរ និងអង់គ្លេស។',
        contribution:
          'ក្នុងនាមជាសមាជិកក្រុមផលិតផលនៅ SKAI Technology ខ្ញុំបានរចនាផ្ទៃប្រើប្រាស់កុំព្យូទ័រ និងទូរស័ព្ទក្នុង Figma សម្រាប់ការគ្រប់គ្រងឯកសារ និងកម្មវិធីកែសម្រួលអត្ថបទ ដោយផ្តោតលើលំហូរផ្ទុកឯកសារ ការស្វែងរក និងស្ថានភាព Empty / Success / Error ច្បាស់លាស់។',
        decisions: [
          {
            title: 'ស្ថានភាពផ្ទុកឯកសារ និងកំហុសច្បាស់លាស់',
            body: 'ការរចនាស្ថានភាព Empty, Success និង Error ដាច់ដោយឡែកជួយឱ្យអ្នកប្រើដឹងច្បាស់ថាឯកសាររួចរាល់សម្រាប់ស្វែងរក ឬត្រូវព្យាយាមម្តងទៀតពេលមានបញ្ហា។',
          },
          {
            title: 'កម្មវិធីកែឯកសារគាំទ្រភាសាខ្មែរ',
            body: 'អក្សរខ្មែរត្រូវការកម្ពស់បន្ទាត់ខ្ពស់ និងគម្លាតស្អាតជុំវិញប៊ូតុង។ កម្មវិធីប្រើពុម្ពអក្សរខ្មែរច្បាស់លាស់ដើម្បីឱ្យឯកសារពីរភាសាងាយអាន។',
          },
          {
            title: 'ការចូលប្រើឯកសារលើទូរស័ព្ទ',
            body: 'តារាងលើកុំព្យូទ័របំប្លែងជាកាតឯកសារមួយជួរលើទូរស័ព្ទ ជាមួយប៊ូតុងផ្ទុក និងស្វែងរកងាយចុច។',
          },
        ],
        screensHeading: 'អេក្រង់គំរូចុងក្រោយ',
        screensSubheading:
          'ផ្ទៃការងារកុំព្យូទ័រ តារាងថតគម្រោង ប៊ូតុងផ្ទុក/បង្កើត និងស្ថានភាពជូនដំណឹងកំហុសដែលបានរចនាក្នុង Figma។',
        editorSpecTitle: '៣. កម្មវិធីកែឯកសារ AI (អង់គ្លេស និងខ្មែរ)',
        editorSpecLabel: 'ស្តង់ដារពុម្ពអក្សរពីរភាសា',
        editorSpecDesc: 'ផ្ទៃព្រាងឯកសារជាមួយមុខងារ AI និងការគាំទ្រអក្សរខ្មែរពេញលេញ។',
        nextLabel: 'បន្ទាប់៖ ABA',
      },
      aba: {
        kicker: 'ករណីសិក្សា · កម្មសិក្សានៅ SKAI Technology',
        title: 'ABA · ផ្ទៃប្រើប្រាស់ឌីជីថល និងលំហូរការងារ',
        subtitle:
          'រចនាលំហូរអ្នកប្រើប្រាស់ សមាសភាគ Figma និងស្ថានភាពអេក្រង់អន្តរកម្មក្នុងអំឡុងពេលកម្មសិក្សា UI/UX នៅ SKAI Technology។',
        roleValue: 'កម្មសិក្សាការីរចនា UI/UX',
        roleNote: 'លំហូរ Figma អេក្រង់ UI និង QA',
        scopeValue: 'UI គេហទំព័រ និងទូរស័ព្ទ',
        scopeNote: 'ប្លង់សមាសភាគ ស្ថានភាព និងគំរូ',
        focusLabel: 'ការសហការ',
        focusValue: 'ការពិនិត្យ និង QA',
        focusNote: 'ការពិនិត្យការរចនា និងផ្ទៀងផ្ទាត់កូដ',
        overview:
          'ក្នុងអំឡុងពេលកម្មសិក្សានៅ SKAI Technology ខ្ញុំបានចូលរួមរៀបចំដំណើរការប្រើប្រាស់ច្រើនជំហានសម្រាប់គម្រោង ABA ទៅជាអេក្រង់ច្បាស់លាស់ទាំងលើកុំព្យូទ័រ និងទូរស័ព្ទ។',
        contribution:
          'ខ្ញុំបានគូសលំហូរអ្នកប្រើក្នុង Figma រចនាប្លង់ Responsive និងសមាសភាគប្រើឡើងវិញ កែលម្អតាមការពិនិត្យការរចនា និងគាំទ្រការធ្វើតេស្ត QA។',
        decisions: [
          {
            title: 'ភាពច្បាស់លាស់នៃជំហានលំហូរ',
            body: 'បែងចែកសកម្មភាពជាជំហានបន្តបន្ទាប់ដើម្បីឱ្យអ្នកប្រើអាចផ្ទៀងផ្ទាត់ព័ត៌មានមុនបញ្ជាក់។',
          },
          {
            title: 'លំដាប់សមាសភាគឯកភាពគ្នា',
            body: 'រៀបចំគម្លាត ពុម្ពអក្សរ និងកាតបង្ហាញឱ្យដូចគ្នាគ្រប់អេក្រង់ដើម្បីងាយយល់។',
          },
          {
            title: 'ការផ្ទៀងផ្ទាត់ជាមួយក្រុម QA',
            body: 'ពិនិត្យស្ថានភាពបន្ទាន់ ទំហំប៊ូតុងលើទូរស័ព្ទ និងការបង្ហាញគ្រប់ទំហំអេក្រង់។',
          },
        ],
        screensHeading: 'អេក្រង់គំរូចុងក្រោយ',
        screensSubheading: 'ទំព័រដើមធនាគារកុំព្យូទ័រ របាររុករក និងប៊ូតុងប្តូរភាសាដែលបានរចនាក្នុង Figma។',
        prevLabel: 'មុន៖ Sorya AI',
        nextLabel: 'បន្ទាប់៖ Fura Habitech',
      },
      fura: {
        kicker: 'ករណីសិក្សា · កម្មសិក្សានៅ SKAI Technology',
        title: 'Fura Habitech · គេហទំព័រ Responsive',
        subtitle:
          'រចនាប្លង់គេហទំព័រ និងទូរស័ព្ទក្នុង Figma សម្រាប់ Fura Habitech ដោយផ្តោតលើការស្វែងរកទីតាំង មុខងាររស់នៅឆ្លាតវៃ និងការកក់ទស្សនា។',
        roleValue: 'កម្មសិក្សាការីរចនា UI/UX',
        roleNote: 'Wireframes, Responsive UI និងការកែលម្អ',
        scopeValue: 'កុំព្យូទ័រ និងទូរស័ព្ទ',
        scopeNote: 'កាតបន្ទប់ តម្រង និងទម្រង់កក់',
        focusLabel: 'ដំណើរការ',
        focusValue: 'Figma និង QA',
        focusNote: 'ការពិនិត្យការរចនា និងតេស្តលើឧបករណ៍',
        overview:
          'Fura Habitech ត្រូវការគេហទំព័របង្ហាញលំនៅដ្ឋានដែលងាយស្រួលសម្រាប់អ្នកទស្សនាស្វែងយល់ពីលក្ខណៈឆ្លាតវៃ និងស្នើសុំមើលទីតាំងបានភ្លាមៗលើគ្រប់អេក្រង់។',
        contribution:
          'ក្នុងនាមជាកម្មសិក្សាការីនៅ SKAI Technology ខ្ញុំបានរចនាប្លង់ទំព័រក្នុង Figma រៀបចំកាត និងតម្រង កែលម្អគម្លាតក្រោយការពិនិត្យ និងគាំទ្រ QA។',
        decisions: [
          {
            title: 'កាតបង្ហាញបន្ទប់ងាយអាន',
            body: 'រៀបចំព័ត៌មានលំនៅដ្ឋានជាសេចក្តីសង្ខេបខ្លីៗដើម្បីងាយប្រៀបធៀប។',
          },
          {
            title: 'តម្រងស្វែងរកច្បាស់លាស់',
            body: 'រៀបចំរបារតម្រងលើកុំព្យូទ័រ និងទូរស័ព្ទឱ្យងាយចូលប្រើគ្រប់ពេល។',
          },
          {
            title: 'ទម្រង់ស្នើសុំមើលទីតាំងរហ័ស',
            body: 'ដាក់ប៊ូតុងកក់មើលទីតាំងនៅជាប់ព័ត៌មានបន្ទប់ដើម្បីកាត់បន្ថយជំហានទំនាក់ទំនង។',
          },
        ],
        screensHeading: 'អេក្រង់គំរូចុងក្រោយ',
        screensSubheading: 'ទំព័រលំនៅដ្ឋាន Responsive លើកុំព្យូទ័រ និងទូរស័ព្ទសម្រាប់ Winghouse L ដែលបានរចនាក្នុង Figma។',
        prevLabel: 'មុន៖ ABA',
        nextLabel: 'បន្ទាប់៖ WIN CLEAN Cambodia',
      },
      winClean: {
        kicker: 'ករណីសិក្សា · SKAI Technology · Junior Designer',
        title: 'WIN CLEAN Cambodia',
        subtitle:
          'គេហទំព័រសាជីវកម្មពហុភាសាជួយអ្នកគ្រប់គ្រងអគារនៅភ្នំពេញស្វែងយល់ពីសេវាកម្មសម្អាត និងសន្តិសុខ និងស្នើសុំសម្រង់តម្លៃ។',
        roleValue: 'Junior UI/UX Designer',
        roleNote: 'ការរចនាឡូហ្គោ និងប្លង់ Responsive',
        scopeLabel: 'សមិទ្ធផល',
        scopeValue: 'គេហទំព័រ នាមប័ណ្ណ និងបដា',
        scopeNote: 'ទំព័រដើម សេវាកម្ម តម្លៃ និងភាសាខ្មែរ',
        focusLabel: 'ភាសា',
        focusValue: 'អង់គ្លេស និងខ្មែរ',
        focusNote: 'ពុម្ពអក្សរ និងលំដាប់អត្ថបទពីរភាសា',
        overview:
          'អ្នកគ្រប់គ្រងអគារនៅភ្នំពេញត្រូវការគេហទំព័រងាយស្រួលមើលសេវាកម្មសម្អាត និងសន្តិសុខរបស់ WIN CLEAN Cambodia ទាំងជាភាសាខ្មែរ ឬអង់គ្លេស និងផ្ញើសំណើសុំតម្លៃបានយ៉ាងលឿន។',
        contribution:
          'ខ្ញុំបានស្រាវជ្រាវគំនិតឡូហ្គោ រចនាទំព័រដើម សេវាកម្ម និងទម្រង់ស្នើតម្លៃ កែលម្អគម្លាតបន្ទាប់ពីការពិនិត្យក្រុម និងធ្វើការលើកំណែភាសាខ្មែរ នាមប័ណ្ណ និងបដាបណ្តាញសង្គម។',
        decisions: [
          {
            title: 'សមភាពភាសាខ្មែរ និងអង់គ្លេស',
            body: 'អត្ថបទខ្មែរត្រូវការទំហំបញ្ឈរច្រើនជាងអង់គ្លេស ដូច្នេះប្លង់ត្រូវបានសាកល្បងជាមួយពុម្ពអក្សរខ្មែរដើម្បីឱ្យកាត និងទម្រង់មានតុល្យភាពទាំងពីរភាសា។',
          },
          {
            title: 'ផ្លូវស្នើសុំសម្រង់តម្លៃផ្ទាល់',
            body: 'ទំព័រសេវាកម្មភ្ជាប់ផ្ទាល់ទៅទម្រង់ស្នើតម្លៃដែលមានជម្រើសប្រភេទអគារ និងប្រភេទសេវាកម្មច្បាស់លាស់។',
          },
          {
            title: 'ការកែលម្អគម្លាតក្រោយការពិនិត្យ',
            body: 'ការពិនិត្យការរចនាជាបន្តបន្ទាប់បានជួយកែសម្រួលគម្លាតកាត និងភាពច្បាស់នៃចំណងជើងលើកុំព្យូទ័រ និងទូរស័ព្ទ។',
          },
        ],
        screensHeading: 'អេក្រង់គំរូ និងភាសាខ្មែរ',
        screensSubheading:
          'ទំព័រដើមលើកុំព្យូទ័រ និងទូរស័ព្ទ ជម្រើសប្រភេទអគារ ប៊ូតុងប្តូរភាសា EN / ខ្មែរ និងផ្លូវស្នើតម្លៃដែលបានរចនាក្នុង Figma។',
        khmerSampleHeading: 'គំរូពុម្ពអក្សរភាសាខ្មែរ',
        prevLabel: 'មុន៖ Fura Habitech',
      },
    },
  },
} as const;

export function getTranslations(lang: PortfolioLang) {
  return TRANSLATIONS[lang];
}
