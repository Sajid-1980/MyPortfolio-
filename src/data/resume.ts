/** Single source of truth for portfolio UI and PDF resume */

export const personal = {
  name: 'Muhammad Sajid',
  title: 'Senior .NET Developer',
  tagline:
    'Senior .NET Developer | Full-Stack Engineer | Building Scalable Enterprise & AI-Powered Solutions',
  location: 'Islamabad, Pakistan',
  phone: '0318-1504188',
  phoneHref: 'tel:+923181504188',
  whatsapp: 'https://wa.me/923181504188',
  linkedin: 'https://linkedin.com/in/sajidbalti',
  linkedinLabel: 'linkedin.com/in/sajidbalti',
  github: 'https://github.com/Sajid-1980',
  githubLabel: 'github.com/Sajid-1980',
  email: '',
  summary:
    'Talented Senior .NET Developer and full-stack engineer with 5+ years of hands-on experience building scalable, high-performance applications. Known for delivering clean, maintainable solutions across cloud-native microservices, real-time systems, and modern AI-powered platforms. Passionate about solid architecture, DevOps excellence, and translating complex business needs into reliable software that teams and customers can trust.',
} as const

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  highlights: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Full Stack .NET Developer',
    company: 'Sutum ICT Consulting',
    location: 'Jeddah, Saudi Arabia (Remote)',
    period: '2026 – Present',
    highlights: [
      'Build and maintain multi-tenant POS, loyalty, and retail platforms integrated with Sutumatic systems.',
      'Deliver SignalR-powered real-time order flows, QR ordering, and payment integrations.',
      'Collaborate remotely with cross-functional teams on enterprise SaaS product delivery.',
    ],
  },
  {
    role: 'Senior .NET Developer',
    company: 'AWK Technologies',
    location: 'Islamabad, Pakistan',
    period: '2024 – Present',
    highlights: [
      'Lead development of enterprise .NET solutions with ASP.NET Core, microservices, and cloud deployments.',
      'Architect scalable APIs, real-time features, and CI/CD pipelines for production systems.',
      'Mentor engineers and drive clean architecture, code quality, and delivery standards.',
    ],
  },
  {
    role: 'Full Stack .NET Developer',
    company: 'Imagine Tech Solutions Corporation',
    location: 'Dubai, UAE',
    period: '2022 – 2024',
    highlights: [
      'Developed full-stack .NET and modern frontend solutions for regional enterprise clients.',
      'Implemented secure APIs, role-based access, and cloud-hosted application services.',
      'Delivered features across ERP, operations, and customer-facing digital platforms.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'ByteTech Solutions',
    location: 'Islamabad, Pakistan',
    period: '2020 – 2022',
    highlights: [
      'Built and enhanced business applications using ASP.NET Core, EF Core, and SQL Server.',
      'Owned feature delivery across the stack — APIs, UI, and database design.',
      'Improved reliability through testing, refactoring, and performance tuning.',
    ],
  },
  {
    role: '.NET Developer',
    company: 'FutureSol Tech',
    location: 'Islamabad, Pakistan',
    period: '2018 – 2020',
    highlights: [
      'Started professional career building .NET web applications and internal tools.',
      'Worked with ASP.NET MVC/Web API, SQL Server, and front-end frameworks.',
      'Gained strong foundations in OOP, SOLID, and agile delivery practices.',
    ],
  },
]

export type ProjectCategory =
  | 'All'
  | 'ERP'
  | 'AI'
  | 'POS'
  | 'Healthcare'
  | 'Logistics'
  | 'Fitness'
  | 'Loyalty'
  | 'Childcare'
  | 'Education'
  | 'Construction'

export interface ProjectItem {
  title: string
  description: string
  category: Exclude<ProjectCategory, 'All'>
  tech: string[]
}

export const projects: ProjectItem[] = [
  {
    title: 'NextGen ERP',
    description:
      'SaaS ERP with Accounting & Finance, HR, Sales & CRM, Inventory & Store, Monitoring & Reporting, Procurement & Purchase, and Production/Manufacturing modules.',
    category: 'ERP',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'React', 'Azure'],
  },
  {
    title: 'Nigella Vox (AI Agent)',
    description:
      'Hyper-intelligent standalone AI agent (Nigella Sense engine) that processes voice notes, images, reels, and text; routes leads natively across WhatsApp, Instagram, and Facebook 24/7.',
    category: 'AI',
    tech: ['OpenAI', 'Semantic Kernel', '.NET', 'RAG', 'APIs'],
  },
  {
    title: 'Restaurant Management System',
    description:
      'Multi-tenant POS with Cashier/POS, KDS, order & table management, inventory & recipes, shift management, loyalty, QR digital menu, table QR ordering, self-ordering kiosk, pay-at-table QR, Tab payments, and multi-branch SignalR sync.',
    category: 'POS',
    tech: ['.NET', 'SignalR', 'SQL Server', 'React', 'Multi-tenant'],
  },
  {
    title: 'The Challenge Initiative (TCI) Dashboard',
    description:
      'Official MIS for The Challenge Initiative (TCI) in Pakistan, implemented with Greenstar Social Marketing. Enables government partners, health workers, and program managers to track family planning interventions, visualize performance dashboards, and support city/provincial reporting for evidence-based health decisions.',
    category: 'Healthcare',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'Dashboards', 'MIS'],
  },
  {
    title: 'DMIS (Dar-ul-Aman)',
    description:
      "Management Information System digitizing case management for women's shelters across Khyber Pakhtunkhwa — resident enrollment, legal/social support, inventory, HR, reporting & M&E.",
    category: 'Healthcare',
    tech: ['ASP.NET Core', 'EF Core', 'SQL Server', 'RBAC'],
  },
  {
    title: 'Fitness 99',
    description:
      'Gym Management System covering membership, staff/trainer management, workout plans, billing, attendance, and analytics.',
    category: 'Fitness',
    tech: ['.NET', 'Blazor', 'SQL Server', 'Analytics'],
  },
  {
    title: 'Loyalty System',
    description:
      'Points, coupons/codes, digital cards, customer segmentation, targeted offers, and loyalty reporting — integrated with Sutumatic systems.',
    category: 'Loyalty',
    tech: ['.NET', 'APIs', 'SQL Server', 'Segmentation'],
  },
  {
    title: 'Fleet/Logistics Tracking System',
    description:
      'Real-time vehicle tracking, route optimization, and delivery status visibility for logistics operations.',
    category: 'Logistics',
    tech: ['.NET', 'SignalR', 'Maps APIs', 'Redis'],
  },
  {
    title: 'Warehouse & Inventory (WMS)',
    description:
      'Multi-location stock tracking with barcode scanning, low-stock alerts, and inventory visibility across warehouses.',
    category: 'Logistics',
    tech: ['.NET', 'SQL Server', 'Barcode', 'APIs'],
  },
  {
    title: 'HealthLine HMIS',
    description:
      'Multi-branch Hospital/Clinic Management: patient records, appointment scheduling, role-based access, prescription & lab module, billing, and insurance claims integration.',
    category: 'Healthcare',
    tech: ['ASP.NET Core', 'EF Core', 'SQL Server', 'RBAC'],
  },
  {
    title: 'ChildCare App',
    description:
      'End-to-end childcare management platform covering child enrollment & profiles, digital attendance (check-in/check-out), parent communication portal (daily reports, photos, messaging), billing & online payments, staff scheduling & ratio compliance, health & incident tracking, medication administration logs, curriculum & milestone tracking, multi-branch management, and reports & analytics.',
    category: 'Childcare',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'React', 'Payments'],
  },
  {
    title: 'KitoKid App',
    description:
      'Adaptive, game-based learning app that helps children with slower learning abilities build core skills in reading, numbers, and memory. Difficulty adjusts to each child’s pace, tracks progress for parents and teachers, and uses rewards and encouragement to keep kids motivated and reduce frustration.',
    category: 'Education',
    tech: ['.NET', 'React', 'Mobile', 'Analytics', 'Gamification'],
  },
  {
    title: 'Rozan MIS',
    description:
      'Management Information System supporting Rozan’s operations — helpline call tracking, anonymized case logging for gender-based violence and child protection, referral tracking, and program metrics for Aangan (child safety), Zeest (women’s programs), and Rabta (police training), with automated data aggregation for monitoring and evaluation.',
    category: 'Healthcare',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'MIS', 'Reporting'],
  },
  {
    title: 'Bolo Helpline SOPs — Social Welfare',
    description:
      'Digital Standard Operating Procedures (SOPs) and workflow system for the Bolo helpline under Social Welfare — guiding call handling, case triage, escalation, and service delivery so helpline staff follow consistent, accountable processes.',
    category: 'Healthcare',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'Workflows', 'SOPs'],
  },
  {
    title: 'Matracon — Construction Powerhouse',
    description:
      'Construction management platform for Matracon covering project operations, site progress tracking, resource and materials management, workforce coordination, and reporting — built to streamline end-to-end construction workflows for a growing powerhouse brand.',
    category: 'Construction',
    tech: ['.NET', 'ASP.NET Core', 'SQL Server', 'React', 'Reporting'],
  },
]

export interface SkillCategory {
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Core .NET & Backend',
    skills: [
      'C#',
      '.NET 8/9/10',
      'ASP.NET Core',
      'ASP.NET Core MVC',
      'Web API',
      'Minimal APIs',
      'SignalR',
      'gRPC',
      'Blazor Full-Stack',
      'Razor Components/Pages',
      'Entity Framework Core',
      'LINQ',
      'Dapper',
      'MediatR',
      'CQRS',
      'AutoMapper',
      'FluentValidation',
      'Serilog',
      'Polly',
      'Hangfire',
      'Quartz.NET',
    ],
  },
  {
    name: 'Frontend',
    skills: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Angular',
      'Vue.js',
      'Tailwind CSS',
      'Bootstrap 5',
      'HTML5',
      'CSS3',
      'SCSS',
      'jQuery',
    ],
  },
  {
    name: 'Mobile',
    skills: ['Flutter', 'Dart', 'React Native', '.NET MAUI'],
  },
  {
    name: 'Cloud & DevOps',
    skills: [
      'AWS',
      'Azure (App Service, Functions, Storage, Service Bus, Key Vault)',
      'Azure DevOps CI/CD',
      'GitHub Actions',
      'GitLab CI/CD',
      'Docker',
      'Kubernetes',
      'Helm',
      'Terraform',
      'Nginx',
      'IIS',
    ],
  },
  {
    name: 'Databases',
    skills: [
      'SQL Server 2022',
      'PostgreSQL',
      'MySQL',
      'MariaDB',
      'SQLite',
      'MongoDB',
      'Redis',
      'Elasticsearch',
    ],
  },
  {
    name: 'Architecture & Messaging',
    skills: [
      'Microservices',
      'Clean/Onion/Hexagonal Architecture',
      'DDD',
      'Event-Driven Architecture',
      'Dapr',
      'RabbitMQ',
      'Kafka',
      'MassTransit',
    ],
  },
  {
    name: 'Security',
    skills: [
      'ASP.NET Core Identity',
      'JWT',
      'OAuth 2.0',
      'OpenID Connect',
      'IdentityServer',
      'RBAC',
      'OWASP',
    ],
  },
  {
    name: 'Testing',
    skills: ['xUnit', 'NUnit', 'MSTest', 'Moq', 'BenchmarkDotNet'],
  },
  {
    name: 'AI & Modern Tech',
    skills: [
      'OpenAI API',
      'Azure OpenAI',
      'ML.NET',
      'LangChain',
      'Semantic Kernel',
      'RAG',
      'Vector Databases',
      'AI Chatbots',
    ],
  },
  {
    name: 'Practices',
    skills: [
      'SOLID',
      'Design Patterns',
      'Agile/Scrum',
      'DevOps',
      'DI',
      'Repository Pattern',
      'Unit of Work',
      'Clean Code',
      'OOP',
      'Async Programming',
      'Multithreading',
    ],
  },
]

/** Condensed skill lines for the PDF resume */
export const pdfCoreSkills = [
  {
    label: 'Backend',
    value:
      'C#, .NET 8/9/10, ASP.NET Core, MVC, Web API, Minimal APIs, SignalR, gRPC, Blazor, EF Core, Dapper, MediatR, CQRS, Hangfire, Quartz.NET, Serilog, Polly',
  },
  {
    label: 'Frontend',
    value:
      'TypeScript, JavaScript, React, Next.js, Angular, Vue.js, Tailwind CSS, Bootstrap 5, HTML5, CSS3, SCSS, jQuery',
  },
  {
    label: 'Mobile',
    value: 'Flutter, Dart, React Native, .NET MAUI',
  },
  {
    label: 'Cloud & DevOps',
    value:
      'Azure (App Service, Functions, Storage, Service Bus, Key Vault), AWS, Docker, Kubernetes, Helm, Terraform, GitHub Actions, Azure DevOps, GitLab CI/CD, Nginx, IIS',
  },
  {
    label: 'Data',
    value:
      'SQL Server 2022, PostgreSQL, MySQL, MariaDB, SQLite, MongoDB, Redis, Elasticsearch',
  },
  {
    label: 'Architecture',
    value:
      'Microservices, Clean/Onion/Hexagonal, DDD, Event-Driven, Dapr, RabbitMQ, Kafka, MassTransit',
  },
  {
    label: 'AI & Security',
    value:
      'OpenAI, Azure OpenAI, Semantic Kernel, LangChain, RAG, ML.NET, JWT, OAuth 2.0, OpenID Connect, IdentityServer, RBAC, OWASP',
  },
  {
    label: 'Testing & Practices',
    value:
      'xUnit, NUnit, Moq, SOLID, Design Patterns, Agile/Scrum, DI, Repository/UoW, Clean Code, Async/Multithreading',
  },
]

/** Short project blurbs for the PDF (all featured projects) */
export const pdfProjects = [
  {
    title: 'NextGen ERP',
    category: 'ERP',
    description:
      'SaaS ERP with Accounting, HR, CRM, Inventory, Procurement, Production, and Reporting modules.',
  },
  {
    title: 'Nigella Vox (AI Agent)',
    category: 'AI',
    description:
      'Standalone AI agent processing voice, images, reels, and text; routes leads across WhatsApp, Instagram, and Facebook 24/7.',
  },
  {
    title: 'Restaurant Management System',
    category: 'POS',
    description:
      'Multi-tenant POS with KDS, QR ordering, kiosk, loyalty, Tab payments, and real-time multi-branch sync via SignalR.',
  },
  {
    title: 'The Challenge Initiative (TCI) Dashboard',
    category: 'Healthcare',
    description:
      'Greenstar MIS for TCI Pakistan — tracks family planning interventions, performance dashboards, and provincial health reporting.',
  },
  {
    title: 'DMIS (Dar-ul-Aman)',
    category: 'Healthcare',
    description:
      "MIS for women's shelters in KP — enrollment, legal/social support, inventory, HR, reporting & M&E.",
  },
  {
    title: 'Fitness 99',
    category: 'Fitness',
    description:
      'Gym management: membership, trainers, workout plans, billing, attendance, and analytics.',
  },
  {
    title: 'Loyalty System',
    category: 'Loyalty',
    description:
      'Points, coupons, digital cards, segmentation, targeted offers, and reporting — integrated with Sutumatic.',
  },
  {
    title: 'Fleet/Logistics Tracking',
    category: 'Logistics',
    description:
      'Real-time vehicle tracking, route optimization, and delivery status for logistics operations.',
  },
  {
    title: 'Warehouse & Inventory (WMS)',
    category: 'Logistics',
    description:
      'Multi-location stock tracking, barcode scanning, and low-stock alerts across warehouses.',
  },
  {
    title: 'HealthLine HMIS',
    category: 'Healthcare',
    description:
      'Multi-branch hospital/clinic system: EMR, appointments, RBAC, lab/prescription, billing, and insurance claims.',
  },
  {
    title: 'ChildCare App',
    category: 'Childcare',
    description:
      'Childcare platform: enrollment, digital attendance, parent portal, billing/payments, staff ratios, health & medication logs, curriculum milestones, multi-branch, and analytics.',
  },
  {
    title: 'KitoKid App',
    category: 'Education',
    description:
      'Adaptive game-based learning for children with slower learning abilities — reading, numbers, memory, progress tracking, and positive reinforcement.',
  },
  {
    title: 'Rozan MIS',
    category: 'Healthcare',
    description:
      'MIS for Rozan — helpline & anonymized GBV/child-protection case logging, referrals, and program metrics (Aangan, Zeest, Rabta) with M&E automation.',
  },
  {
    title: 'Bolo Helpline SOPs — Social Welfare',
    category: 'Healthcare',
    description:
      'SOP & workflow system for the Bolo Social Welfare helpline — call handling, case triage, escalation, and consistent service delivery.',
  },
  {
    title: 'Matracon — Construction Powerhouse',
    category: 'Construction',
    description:
      'Construction platform for Matracon — project ops, site progress, materials & workforce coordination, and reporting for end-to-end construction workflows.',
  },
]

export const education = [
  {
    degree: 'Bachelor of Software Engineering',
    institution:
      'Shaheed Zulfikar Ali Bhutto Institute of Science and Technology (SZABIST)',
    location: 'Islamabad, Pakistan',
    period: 'Jan 2019 – Jan 2023',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const

export const projectCategories: ProjectCategory[] = [
  'All',
  'ERP',
  'AI',
  'POS',
  'Healthcare',
  'Logistics',
  'Fitness',
  'Loyalty',
  'Childcare',
  'Education',
  'Construction',
]
