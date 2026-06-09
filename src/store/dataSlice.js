import { createSlice } from '@reduxjs/toolkit'

const portfolioData = {
  personal: {
    name: 'Chrysanly John Corpuz Roma',
    shortName: 'CJ Roma',
    title: 'Full-Stack Web Developer',
    location: 'DIP 1, Dubai, UAE',
    phone: '+971 52 925 8013',
    email: 'chrys.romao21@gmail.com',
    languages: ['Filipino', 'English'],
    summary:
      'Cross-functional Full-Stack Developer & IT professional with 5 years of experience in Laravel, Node.js, and modern JavaScript frameworks, delivering scalable web applications, optimized APIs, and real-time solutions. Experienced in leading teams, mentoring developers, and managing end-to-end projects with clean, maintainable code — also skilled in server administration and IT operations to support infrastructure.',
  },

  education: [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Our Lady of Lourdes College',
      location: 'Valenzuela City, Philippines',
      year: '2020',
    },
  ],

  skillCategories: [
    {
      category: 'Languages & Frameworks',
      color: 'indigo',
      skills: ['HTML', 'CSS/SCSS', 'JavaScript', 'PHP', 'Dart', 'SQL', 'Vue 3', 'ReactJS', 'Angular 7–10', 'Laravel 7–10', 'NodeJS', '.NET Web API', 'Flutter', 'Ionic 5'],
    },
    {
      category: 'Databases',
      color: 'emerald',
      skills: ['MySQL', 'MariaDB', 'Firebase Firestore', 'MongoDB', 'PostgreSQL'],
    },
    {
      category: 'Web & API Design',
      color: 'violet',
      skills: ['REST API', 'Laravel Sanctum', 'Laravel Passport', 'Eloquent ORM', 'CodeIgniter 2–3', 'TailwindCSS', 'Bootstrap 3–5', 'Material Design', 'Swagger'],
    },
    {
      category: 'Tools & Platforms',
      color: 'amber',
      skills: ['GitHub', 'GitLab', 'Azure', 'AWS S3', 'Hostinger', 'XAMPP', 'Postman', 'JIRA', 'Trello', 'Figma', 'HeidiSQL', 'phpMyAdmin'],
    },
    {
      category: 'Practices',
      color: 'rose',
      skills: ['TDD', 'SOLID Principles', 'Conventional Commits', 'Agile / Scrum', 'Code Review', 'Sprint Planning', 'PHPUnit', 'Pest'],
    },
    {
      category: 'DevOps & Build Tools',
      color: 'sky',
      skills: ['Docker (basic)', 'Vite', 'Webpack', 'Laravel Mix', 'NPM', 'Composer', 'Firebase Emulator', 'Laragon', 'Homestead'],
    },
  ],

  experience: [
    {
      company: 'Almutakamela Vehicle Testing and Registration',
      location: 'UAE',
      role: 'Senior PHP Developer',
      period: 'Nov 2025 – Present',
      current: true,
      description:
        'Developed a modular ERP system using Laravel PHP, implementing core business functionalities across finance and mobile platforms.',
      achievements: [
        'Built an Evaluation module covering comprehensive business logic across departments',
        'Created secure REST APIs using Laravel Sanctum for mobile app integration',
        'Implemented financial aging logic to accurately compute debit and credit balances including advanced aging scenarios',
        'Developed asset depreciation features for financial accuracy',
        'Refactored mobile onsite and online registration forms for improved UX',
        'Performed code refactoring and performance optimization to improve maintainability and system speed',
      ],
    },
    {
      company: 'OmniQuest PH (Unilab)',
      location: 'Philippines',
      role: 'Senior PHP Developer',
      period: 'March 2025 – August 2025',
      current: false,
      description:
        "Led development and maintenance of a complex CRM integrating five enterprise systems for Unilab, one of the Philippines' largest pharmaceutical companies.",
      achievements: [
        'Integrated five enterprise systems into a unified CRM platform for Unilab',
        'Optimized APIs and database processes for high-volume pharmaceutical operations',
        'Maintained and enhanced legacy CodeIgniter platforms with modern practices',
        'Implemented scalable automation solutions and comprehensive documentation',
      ],
    },
    {
      company: 'ThinkBit Solutions Phils. Inc.',
      location: 'Philippines',
      role: 'Web Developer',
      period: 'November 2022 – February 2025',
      current: false,
      description:
        'Led full-stack Laravel development for multiple high-performance web applications, delivering scalable systems with real-time features, API integrations, and secure authentication.',
      achievements: [
        'Built real-time backend systems using Pusher, Firebase, and Twilio APIs (Barrantes project)',
        'Integrated workflows with Google Maps, Monday.com, and AWS S3 for operational efficiency',
        'Refactored legacy Laravel 5 systems to latest versions with optimized APIs (Barcast)',
        'Built secure authentication with Twilio OTP and Laravel Passport OAuth',
        'Created facial recognition login POC with activity logging and API integration',
        'Managed Agile ceremonies and mentored junior developers across multiple projects',
      ],
    },
    {
      company: 'TourismoPH',
      location: 'Philippines',
      role: 'Junior Software Engineer',
      period: 'September 2020 – October 2022',
      current: false,
      description:
        'Contributed to full-stack development using Laravel, Node.js, ReactJS, Angular, and PostgreSQL/MySQL for a growing tourism technology platform.',
      achievements: [
        'Built JWT-secured booking system with real-time availability and ReactJS front-end',
        'Developed vendor management system with Laravel-to-Node.js CMS migration',
        'Created ALIF Partylist membership system with bulk CSV uploads and dynamic reports',
        'Delivered Angular dashboards with Swagger documentation for multiple clients',
        'Applied Agile methodologies for sprint planning and backlog management',
      ],
    },
    {
      company: 'V. Zuniga Logistics (Pepsi Warehouse)',
      location: 'Philippines',
      role: 'IT, Operations & Office Administrator',
      period: 'November 2018 – December 2020',
      current: false,
      description:
        'Managed warehouse operations and personnel while providing full IT support and system administration for a logistics company.',
      achievements: [
        'Led migration and workflow implementation of ZAP inventory management systems',
        'Provided IT support and troubleshooting for hardware and software issues',
        'Generated operational reports and conducted inventory audits',
        'Managed warehouse operations and coordinated personnel scheduling',
      ],
    },
  ],
}

const dataSlice = createSlice({
  name: 'data',
  initialState: portfolioData,
  reducers: {},
})

export default dataSlice.reducer
