/**
 * Every fact on the site lives here. Edit this file, not the components.
 * Text in square brackets is an intentional placeholder for a missing fact.
 */

export type SectionId =
  | 'home'
  | 'story'
  | 'education'
  | 'skills'
  | 'projects'
  | 'qualities'
  | 'contact'

export interface NavItem {
  num: string
  label: string
  id: SectionId
}

export interface ImageAsset {
  src: string
  alt: string
  caption?: string
  /** Crop anchor for screenshots that are taller than their frame. */
  position?: 'center' | 'top'
}

export interface LinkValue {
  label: string
  value: string
  href?: string
}

export interface AccordionItem {
  title: string
  meta?: string
  details: string[]
}

export interface SkillGroup {
  title: string
  items: Array<{ name: string; detail: string }>
}

export interface ProjectField {
  label: string
  value: string | string[]
}

export interface Project {
  no: string
  type: string
  title: string
  summary: string
  image: ImageAsset
  tone: 'tan' | 'sage'
  fields: ProjectField[]
  note?: string
  repoUrl?: string
}

export interface Quality {
  no?: string
  meta?: string
  title: string
  example: string
  image?: ImageAsset
}

export const site = {
  volume: 'VOL. 01 · PERSONAL PORTFOLIO',
  note: 'Notes on becoming',
  brand: 'Nabil Portfolio',
  name: {
    first: 'Muhammad',
    last: 'Nabil.',
  },
  subtitle: 'SOFTWARE ENGINEERING STUDENT',
  quote: 'Learning, building, and growing through every experience.',
  intro:
    "Welcome to my living journal. This is a space for the things I'm learning, the work I'm building, and the person I'm becoming along the way.",
  cv: 'cv.pdf',
  ctaPrimary: 'Explore My Story',
  ctaSecondary: 'View My CV',
  homeLabel: 'CHAPTER 01 / THE BEGINNING',
  portrait: {
    src: 'images/portrait.jpg',
    alt: 'Portrait of Muhammad Nabil',
    caption: 'Fig. 01',
  } satisfies ImageAsset,
}

/** Interface labels, kept here so no copy lives in a component. */
export const ui = {
  chapters: 'Chapters',
  contents: 'Contents',
  readingProgress: 'Reading progress',
  menu: 'Menu',
  close: 'Close',
  skipToContent: 'Skip to content',
  imageSlot: 'Image slot',
  caseStudy: 'Read the case study',
  viewRepo: 'View on GitHub',
}

export const nav: NavItem[] = [
  { num: '01', label: 'Home', id: 'home' },
  { num: '02', label: 'My Story', id: 'story' },
  { num: '03', label: 'Education', id: 'education' },
  { num: '04', label: 'Skills', id: 'skills' },
  { num: '05', label: 'Projects', id: 'projects' },
  { num: '06', label: 'Personal Qualities', id: 'qualities' },
  { num: '07', label: 'Contact', id: 'contact' },
]

export const sectionIds = nav.map((item) => item.id)

export const story = {
  label: 'CHAPTER 02 / MY STORY',
  title: 'My Story',
  photo: {
    src: 'images/my-story.jpg',
    alt: 'Muhammad Nabil',
    caption: 'Fig. 02',
  } satisfies ImageAsset,
  intro:
    "I'm Muhammad Nabil, a Software Engineering student at Universiti Teknikal Malaysia Melaka (UTeM), currently working as a Student Research Assistant under an onsemi international grant. I enjoy turning an idea into working software, from requirements and design through to coding and testing.",
  details: [
    {
      label: 'Location',
      value: 'Selandar, Melaka',
    },
    {
      label: 'Email',
      value: 'nabilisa2405@gmail.com',
      href: 'mailto:nabilisa2405@gmail.com',
    },
    {
      label: 'Phone',
      value: '+60 18-207 9658',
      href: 'tel:+60182079658',
    },
    {
      label: 'Professional interests',
      value: 'Software engineering, AI, databases, networking',
    },
    {
      label: 'Career aspirations',
      value: 'Data Analyst',
    },
  ] satisfies LinkValue[],
}

export const education = {
  label: 'CHAPTER 03 / MY ACADEMIC JOURNEY',
  title: 'My Academic Journey',
  intro:
    'A timeline of my education, from previous studies to my degree. Open a milestone for details.',
  milestones: [
    {
      title: 'Universiti Teknikal Malaysia Melaka (UTeM)',
      meta: '2024 to present · FTMK',
      details: [
        'Bachelor of Computer Science (Software Engineering)',
        'CGPA 3.82',
      ],
    },
    {
      title: 'Melaka Matriculation College',
      meta: '2024',
      details: ['Matriculation programme', 'CGPA 3.90'],
    },
    {
      title: 'SMK Tebong',
      meta: 'SPM · 2023',
      details: ['Completed SPM in 2023'],
    },
  ] satisfies AccordionItem[],
  highlights: {
    title: 'Academic highlights',
    items: [
      {
        title: "Dean's List",
        details: ["Dean's List from Semester 1 to the latest semester"],
      },
    ] satisfies AccordionItem[],
  },
}

export const skills = {
  label: 'CHAPTER 04 / MY SKILLS',
  title: 'My Skills',
  intro: 'Open a skill to see examples. No ratings, just examples.',
  groups: [
    {
      title: 'Technical practice',
      items: [
        {
          name: 'Programming',
          detail: 'Java, Python, JavaScript, TypeScript, HTML and CSS',
        },
        {
          name: 'Software & tools',
          detail:
            'Node.js, Express, Spring Boot, Next.js, React, Tailwind CSS, FastAPI, PostgreSQL, MySQL, Supabase, Postman, Selenium, JMeter, SonarCloud, GitHub',
        },
        {
          name: 'Technical knowledge',
          detail:
            'TensorFlow.js, Teachable Machine, Pandas, Scikit-learn, XGBoost, Ollama, JWT authentication, UML and MVC design, software testing, subnetting and TCP/IP, micro:bit and Arduino',
        },
      ],
    },
    {
      title: 'Working with others',
      items: [
        {
          name: 'Communication',
          detail: 'Facilitated STEM innovation workshops for school pupils',
        },
        {
          name: 'Teamwork',
          detail:
            'Coached a primary school team that placed 4th in Negeri Sembilan',
        },
      ],
    },
    {
      title: 'Learning by doing',
      items: [
        {
          name: 'Problem-solving',
          detail:
            'Moved from local SonarQube to SonarCloud to get past setup problems',
        },
        {
          name: 'Adaptability',
          detail:
            'Adjusted workshop teaching methods to suit primary and secondary school pupils',
        },
        {
          name: 'Self-learning',
          detail: 'Learned Selenium and JMeter to test a web application',
        },
      ],
    },
  ] satisfies SkillGroup[],
}

export const projects = {
  label: 'CHAPTER 05 / THINGS I HAVE BUILT',
  title: 'Things I Have Built',
  intro:
    'A space for project case studies, including the work behind the finished result.',
  caseStudies: [
    {
      no: 'Case study 01',
      type: 'technical build',
      title: 'EmeNoxr',
      summary:
        'A system for detecting seizures and sending a notification when one is detected',
      image: {
        src: 'images/emenoxr-1.jpg',
        alt: 'EmeNoxr emergency monitoring dashboard',
      },
      repoUrl:
        'https://github.com/nabilisa24/EmeNoxr-Emergency-Notification',
      tone: 'tan',
      fields: [
        {
          label: 'Problem',
          value:
            'Seizures can happen when no one nearby notices, which can delay help.',
        },
        {
          label: 'My role and team size',
          value: 'Team leader, in a team of 3 members including me.',
        },
        {
          label: 'Technology',
          value: [
            'Server: Node.js 18+, Express',
            'Database: PostgreSQL, with Supabase supported for hosting',
            'Authentication and validation: JWT, Argon2id, Zod',
            'AI and camera processing: Teachable Machine, TensorFlow.js, FFmpeg (ffmpeg-static)',
            'Notifications: Telegram Bot API, Nodemailer (optional demo email or email-to-SMS gateway)',
            'Client: HTML, CSS, JavaScript',
          ],
        },
        {
          label: 'Main functions',
          value: 'Seizure detection and notification.',
        },
        {
          label: 'Result',
          value:
            'Successfully implemented a system that detects seizures through camera-based AI and sends notifications.',
        },
      ],
      note: 'A student prototype — not a certified or clinically tested medical device.',
    },
    {
      no: 'Case study 02',
      type: 'data platform',
      title: 'The Price Observatory',
      summary:
        'A Malaysian retail price intelligence and cost-of-living decision support platform',
      image: {
        src: 'images/price-observatory.png',
        alt: 'The Price Observatory homepage',
        position: 'top',
      },
      repoUrl: 'https://github.com/nabilisa24/price-observatory',
      tone: 'sage',
      fields: [
        {
          label: 'Problem',
          value:
            'Consumers often struggle to understand differences in essential product prices across retailers and locations because pricing data is scattered across sources, hard to compare over time, and difficult to interpret.',
        },
        { label: 'My role', value: 'Sole Developer' },
        {
          label: 'Technology',
          value: [
            'Frontend: Next.js, React, TypeScript, Tailwind CSS, Apache ECharts or Recharts, Leaflet',
            'Backend: Python, FastAPI, Pandas, Scikit-learn, XGBoost',
            'Database: MySQL',
            'Data sources: Malaysia PriceCatcher, Malaysia Open Data, Department of Statistics Malaysia (DOSM), World Bank, FAOSTAT',
          ],
        },
        {
          label: 'Main functions',
          value:
            'Historical price trend analysis, geographical price comparison, machine-learning price forecasting, statistical price anomaly detection, and grocery basket cost comparison.',
        },
        {
          label: 'Result',
          value:
            'Specified as a modular data-ingestion, analytics, API, and editorial web application with transparent methodology and data attribution.',
        },
      ],
      note: 'Forecasts are estimates rather than guaranteed prices, and detected anomalies indicate unusual observations rather than proven price manipulation or wrongdoing.',
    },
  ] satisfies Project[],
}

export const qualities = {
  label: 'CHAPTER 06 / BEYOND THE CODE',
  title: 'Beyond the Code',
  items: [
    {
      no: '01',
      title: 'Self-discipline',
      example:
        "Made the Dean's List from Semester 1 to the latest semester",
    },
    {
      no: '02',
      title: 'Creativity',
      example:
        'Used camera-based AI in EmeNoxr to detect seizures and send alerts',
    },
    {
      no: '03',
      title: 'Responsibility',
      example:
        'Student Research Assistant since 2025 under an onsemi international grant, led by Dr. Nor Hafeizah binti Hassan',
    },
    {
      no: '04',
      title: 'Teamwork',
      example:
        'Coached a primary school team in a micro:bit project that placed 4th in Negeri Sembilan',
    },
    {
      no: '05',
      title: 'Willingness to learn',
      example: 'Learned Selenium and JMeter to test a web application',
    },
    {
      no: '06',
      title: 'Problem-solving',
      example:
        'Moved from local SonarQube to SonarCloud to finish a code quality scan',
    },
    {
      no: '07',
      title: 'Adaptability',
      example:
        'Adjusted workshop teaching to suit primary and secondary school pupils',
    },
  ] satisfies Quality[],
  leadership: {
    title: 'Leadership and certificates',
    items: [
      {
        meta: 'Tampin',
        title: 'Bengkel Cabaran Inspirasi Inovasi Pintar',
        example:
          'Facilitator, Bengkel Cabaran Inspirasi Inovasi Pintar, Tampin',
        image: {
          src: 'images/certificates/bengkel-tampin.jpg',
          alt: 'Muhammad Nabil receiving a certificate at Bengkel Cabaran Inspirasi Inovasi Pintar, Tampin',
        },
      },
      {
        meta: 'Negeri Sembilan',
        title: 'Bengkel Cabaran Inovasi Pintar',
        example:
          'Facilitator, Bengkel Cabaran Inovasi Pintar, Negeri Sembilan state level',
        image: {
          src: 'images/certificates/cabaran-negeri-sembilan.jpg',
          alt: 'Muhammad Nabil facilitating students at Bengkel Cabaran Inovasi Pintar, Negeri Sembilan',
        },
      },
    ] satisfies Quality[],
  },
}

export const contact = {
  label: 'CHAPTER 07 / THE NEXT CHAPTER',
  title: 'The Next Chapter',
  text: "Thank you for reading. I'm looking forward to learning from a team and contributing to work we can be proud of.",
  fields: [
    {
      label: 'Email',
      value: 'nabilisa2405@gmail.com',
      href: 'mailto:nabilisa2405@gmail.com',
    },
    {
      label: 'Phone',
      value: '+60 18-207 9658',
      href: 'tel:+60182079658',
    },
    {
      label: 'GitHub',
      value: 'https://github.com/nabilisa24',
      href: 'https://github.com/nabilisa24',
    },
    {
      label: 'Internship interest and availability',
      value: 'Available',
    },
    { label: 'Career aspirations', value: 'Data Analyst' },
  ] satisfies LinkValue[],
}
