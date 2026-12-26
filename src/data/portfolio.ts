export interface ProjectLink {
  label: string;
  url: string;
  variant: 'primary' | 'secondary';
}

export interface ProjectItem {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageLabel: string;
  tech: string[];
  featured?: boolean;
  accent: 'teal' | 'purple' | 'coral';
  highlights: string[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  tag: string;
  icon: 'rocket' | 'layout' | 'briefcase' | 'code';
  accent: 'teal' | 'purple';
  isCurrent?: boolean;
}

export interface CoreStackGroup {
  label: string;
  items: string[];
}

export const portfolioData = {
  profile: {
    name: 'Saiful Islam',
    brandPrefix: 'Saiful.Islam',
    brandSuffix: '// dev',
    initials: 'SI',
    role: 'Executive - AI Automation & Software',
    company: 'Circle Network Ltd.',
    department: 'Technology Department',
    location: 'Savar, Dhaka, Bangladesh',
    availability: 'Open to Opportunities',
    heroGreeting: "Hi, I'm",
    heroName: 'Saiful Islam.',
    heroSubheadline: 'Building AI Automation & Full-Stack Software',
    heroSummary:
      'Executive - AI Automation & Software at Circle Network Ltd. Designing intelligent customer support bots, resilient Python/FastAPI backends, and real-time React/TypeScript web apps.',
    heroStats: ['Circle Network Ltd.', '4 Live AI Systems', 'Savar, Dhaka'],
    profileImage: '/profile.jpg',
    email: 'saifulaust@gmail.com',
    githubUrl: 'https://github.com/saiful25301',
    githubHandle: '@saiful25301',
    linkedinUrl: 'https://www.linkedin.com/in/mdsaifulislamaust',
    facebookUrl: 'https://www.facebook.com/Mdsaif20/',
    resumeUrl: '#experience',
  },

  navLinks: [
    { label: 'Home', href: '#home', num: '01' },
    { label: 'About', href: '#about', num: '02' },
    { label: 'Work', href: '#projects', num: '03' },
    { label: 'Journey', href: '#experience', num: '04' },
    { label: 'Contact', href: '#contact', num: '05' },
  ],

  about: {
    sectionNumber: '01',
    sectionTitle: 'About Me',
    subtitle: 'Bento Grid — AI Automation & Full-Stack Software Focus',
    storyTitle: 'My Story',
    paragraphs: [
      'I am currently working as an Executive - AI Automation & Software in the Technology Department at Circle Network Ltd. My work focuses primarily on AI Automation, intelligent customer support bots, Python/FastAPI backends, and modern React/TypeScript web applications.',
      'From multi-group Telegram assistants supporting Bengali, Banglish, and English text/voice messages to real-time WebSocket chat consoles and analytics dashboards, I bridge applied AI with reliable full-stack engineering.',
    ],
    coreStackTitle: 'Core Stack',
    coreStackGroups: [
      {
        label: 'Backend & AI',
        items: ['Python', 'FastAPI', 'OpenAI API', 'Gemini API', 'PostgreSQL'],
      },
      {
        label: 'Frontend & Mobile',
        items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      },
      {
        label: 'DevOps & Tools',
        items: ['Docker', 'SQLAlchemy', 'WebSockets', 'Git', 'Render / Vercel'],
      },
    ] as CoreStackGroup[],
    philosophyTitle: 'Philosophy',
    philosophyText:
      'Clean architecture, resilient automation, and human-first interfaces that turn complex ISP support operations into effortless workflows.',
    currentFocusTitle: 'Current Focus',
    currentFocusPrimary: 'Executive - AI Automation & Software',
    currentFocusSecondary: 'Circle Network Ltd. · Technology Dept.',
  },

  projects: {
    sectionNumber: '03',
    sectionTitle: 'Featured Works',
    subtitle: 'Asymmetric Staggered Cards — AI Automation & ISP Software Systems Only',
    items: [
      {
        id: 'agc-support-bot',
        eyebrow: 'Featured AI Platform',
        title: 'AGC Support Assistant Bot & Console',
        description:
          'An AI-powered ISP customer support platform and multi-group Telegram bot integrating OpenAI and Gemini APIs for Bengali, Banglish, and English text and voice message support, complete with a FastAPI/PostgreSQL backend, admin overview dashboard, and automated follow-up workflows.',
        image: '/projects/agc-support-console.png',
        imageLabel: 'agc-support-frontend.onrender.com/overview',
        tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'OpenAI', 'Docker'],
        featured: true,
        accent: 'teal',
        highlights: [
          'Bengali, Banglish & English voice/text understanding',
          'Multi-group Telegram automation with automated follow-ups',
          'Admin overview console backed by FastAPI & PostgreSQL',
        ],
        links: [
          {
            label: 'Live Demo',
            url: 'https://agc-support-frontend.onrender.com/overview',
            variant: 'primary',
          },
          {
            label: 'Backend API',
            url: 'https://agc-support-assistant-bot.onrender.com',
            variant: 'secondary',
          },
        ],
      },
      {
        id: 'agc-sms-verify',
        eyebrow: 'Verification & Automation Portal',
        title: 'AGC Tech SMS & Ticket Verify',
        description:
          'A full-stack ISP technician SMS and ticket verification portal featuring automated reply-keyword polling, bilingual (Bangla & English) verification workflows, clickable analytics dashboard cards, role-based user management, and production security hardening deployed with Docker, Nginx, and SSL.',
        image: '/projects/agc-sms-verify.png',
        imageLabel: 'tokenupdate.agctechsolutions.com',
        tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Nginx'],
        accent: 'teal',
        highlights: [
          'Automated SMS reply-keyword polling & ticket verification',
          'Bilingual workflows, RBAC & Nginx/SSL hardening',
        ],
        links: [
          {
            label: 'Live Demo',
            url: 'https://tokenupdate.agctechsolutions.com/',
            variant: 'primary',
          },
        ],
      },
      {
        id: 'circle-ai-support',
        eyebrow: 'Real-Time AI Chat Platform',
        title: 'Circle AI Customer Support Platform',
        description:
          'An Intercom-inspired AI-first customer support platform featuring a bilingual (Bangla & English) messenger widget, support dashboard, WebSocket real-time chat, and Gemini API integration built with FastAPI, PostgreSQL, and React.',
        image: '/projects/circle-ai-support.png',
        imageLabel: 'circle-ai-frontend.onrender.com',
        tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Gemini API', 'Tailwind CSS'],
        accent: 'purple',
        highlights: [
          'Bilingual (Bangla & English) embeddable messenger widget',
          'WebSocket real-time agent/customer messaging',
        ],
        links: [
          {
            label: 'Live Demo',
            url: 'https://circle-ai-frontend.onrender.com/',
            variant: 'primary',
          },
          {
            label: 'GitHub',
            url: 'https://github.com/saiful25301/circle-AI-support',
            variant: 'secondary',
          },
        ],
      },
      {
        id: 'netcare-isp-support',
        eyebrow: 'ISP Analytics & Operations',
        title: 'NetCare — ISP Support & Complaint System',
        description:
          'A full-stack ISP Customer Support & Complaint Management System with real-time admin analytics dashboard, ticket tracking, SQLAlchemy ORM, Pydantic schemas, and Docker containerization.',
        image: '/projects/netcare-isp-support.png',
        imageLabel: 'netcare-isp-support-1.onrender.com',
        tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Analytics', 'Docker'],
        accent: 'coral',
        highlights: [
          'Real-time admin analytics & ticket tracking pipeline',
          'SQLAlchemy ORM, Pydantic schemas & Docker setup',
        ],
        links: [
          {
            label: 'Live Demo',
            url: 'https://netcare-isp-support-1.onrender.com/#/admin/analytics',
            variant: 'primary',
          },
        ],
      },
    ] as ProjectItem[],
  },

  experience: {
    sectionNumber: '04',
    sectionTitle: 'My Journey & Experience',
    subtitle: 'From web development foundations to AI automation and full-stack software engineering.',
    items: [
      {
        id: 'circle-network',
        title: 'Executive - AI Automation & Software',
        company: 'Circle Network Ltd. · Full-time',
        duration: 'Dec 2026 - Present · On-site',
        location: 'Savar, Dhaka, Bangladesh',
        description:
          'Working in the Technology Department at Circle Network, focusing on AI-driven workflow automation and full-stack software development.',
        tag: 'AI Automation · Python',
        icon: 'rocket',
        accent: 'teal',
        isCurrent: true,
      },
      {
        id: 'razib-marketing',
        title: 'Junior WordPress Developer',
        company: 'Razib Marketing · Full-time',
        duration: 'May 2026 - Oct 2026 (6 mos) · On-site',
        location: 'Savar, Polashbari',
        description:
          'Developed and customized WordPress websites, Elementor layouts, and responsive web interfaces for client marketing projects.',
        tag: 'WordPress · Elementor',
        icon: 'layout',
        accent: 'purple',
      },
      {
        id: 'ecomfixr',
        title: 'Web Developer',
        company: 'eComFixR · Internship',
        duration: 'Jan 2026 - Apr 2026 (4 mos) · On-site',
        location: 'Mirpur, Dhaka, Bangladesh',
        description:
          'Worked on e-commerce web development, layout customization, and site maintenance.',
        tag: 'Web Development · Internship',
        icon: 'briefcase',
        accent: 'teal',
      },
      {
        id: 'bitm',
        title: 'Web Development Intern',
        company: 'BASIS Institute of Technology & Management (BITM) · Full-time',
        duration: 'Oct 2023 - Dec 2023 (3 mos)',
        location: 'Dhaka, Bangladesh',
        description:
          'Gained hands-on understanding of the entire web development lifecycle, from planning and design to deployment and maintenance.',
        tag: 'HTML5 · CSS3',
        icon: 'code',
        accent: 'purple',
      },
    ] as ExperienceItem[],
  },

  contact: {
    sectionNumber: '05',
    sectionTitle: 'Get In Touch',
    heading: "Let's build something intelligent together.",
    description:
      'Have an AI automation workflow, customer support bot, or full-stack web platform in mind? Send a message below and I will get back to you soon.',
    web3formsEndpoint: 'https://api.web3forms.com/submit',
  },
};
