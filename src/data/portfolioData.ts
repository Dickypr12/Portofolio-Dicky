export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'fullstack' | 'webapp';
  categoryLabel: string;
  year: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  stack: string[];
  gradient: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'kenanganqr',
    number: '01',
    title: 'KENANGANQR',
    subtitle: 'Digital Memory Gallery Platform',
    category: 'fullstack',
    categoryLabel: 'Full Stack',
    year: '2026',
    domain: 'kenangan-qr.vercel.app',
    url: 'https://kenangan-qr.vercel.app/',
    tagline: 'One QR Code, Thousands of Memories.',
    description:
      'A digital memory gallery platform supporting photo and video uploads, shareable links, QR code generation, and owner moderation for visitor contributions.',
    stack: ['React.js', 'TypeScript', 'Express.js', 'Prisma', 'Supabase', 'Google OAuth'],
    gradient: 'from-zinc-900 via-zinc-800 to-zinc-900',
    image: '/images/projects/kenanganqr.jpg',
  },
  {
    id: 'bersua-coffee',
    number: '02',
    title: 'BERSUA COFFEE POS',
    subtitle: 'Business Website & Point of Sale',
    category: 'fullstack',
    categoryLabel: 'Full Stack',
    year: '2026',
    domain: 'bersua-pos.vercel.app',
    url: 'https://bersua-pos.vercel.app/',
    tagline: 'A Place to Gather & Enjoy.',
    description:
      'A business landing page and cashier Point of Sale system featuring product and category management, checkout transactions, and real-time sales reports.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Express.js', 'Supabase'],
    gradient: 'from-amber-950/40 via-zinc-900 to-zinc-900',
    image: '/images/projects/bersua.jpg',
  },
  {
    id: 'desa-kedung-jaya',
    number: '03',
    title: 'DESA KEDUNG JAYA',
    subtitle: 'Village Service Portal',
    category: 'webapp',
    categoryLabel: 'Web App',
    year: '2025',
    domain: 'desa-kedung-jaya.vercel.app',
    url: 'https://desa-kedung-jaya.vercel.app/',
    tagline: 'Digital Public Service for Desa Kedung Jaya.',
    description:
      'A civic portal where residents can request administrative documents such as domicile letters and business certificates, with role-based access for residents, staff, and admins.',
    stack: ['React.js', 'React Router', 'Vite', 'Tailwind CSS', 'Supabase'],
    gradient: 'from-emerald-950/40 via-zinc-900 to-zinc-900',
    image: '/images/projects/desa.jpg',
  },
  {
    id: 'posyandu-digital',
    number: '04',
    title: 'POSYANDU DIGITAL',
    subtitle: 'Posyandu Information System',
    category: 'webapp',
    categoryLabel: 'Web App',
    year: '2025',
    domain: 'posyandu-gamma.vercel.app',
    url: 'https://posyandu-gamma.vercel.app/',
    tagline: 'Healthy Growth, Happy Families.',
    description:
      'An information system concept built to streamline Posyandu health activities and coordination between parents, cadres, and administrators.',
    stack: ['React.js', 'TypeScript', 'Express.js', 'SQLite', 'Supabase'],
    gradient: 'from-sky-950/40 via-zinc-900 to-zinc-900',
    image: '/images/projects/posyandu.jpg',
  },
];

export interface SkillCategory {
  category: string;
  items: string[];
}

export const TECH_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Backend & DB',
    items: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'Supabase'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Vite', 'Vercel', 'Postman'],
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'DISCOVERY & SCOPE',
    desc: 'Clarifying user goals, core problems, and technical requirements before writing a single line of code.',
  },
  {
    num: '02',
    title: 'SYSTEM ARCHITECTURE',
    desc: 'Designing database schemas, REST API contracts, authentication flows, and responsive UI wireframes.',
  },
  {
    num: '03',
    title: 'FULL STACK BUILD',
    desc: 'Writing clean, modular TypeScript across frontend and backend with reliable state and data management.',
  },
  {
    num: '04',
    title: 'TESTING & REFINEMENT',
    desc: 'Validating edge cases, role-based access controls, API responses, and visual polish across devices.',
  },
  {
    num: '05',
    title: 'PRODUCTION LAUNCH',
    desc: 'Deploying to Vercel and Supabase with environment hardening, monitoring, and maintainable documentation.',
  },
];

export const EXPERIENCES = [
  {
    period: 'Oct 2026 â€“ Dec 2026',
    role: 'Full Stack Developer Intern',
    company: 'PT DumbWays Indonesia',
    desc: 'Independently engineered KenanganQR and Bersua Coffee POS from UI planning and database modeling to frontend, backend REST APIs, and deployment.',
    highlight: true,
  },
  {
    period: 'Jan 2026 â€“ Mar 2026',
    role: 'Mixer Operator, Food Production',
    company: 'PT Prakarsa Alam Segar',
    desc: 'Operated food production mixing systems while strictly adhering to standard operating procedures and quality benchmarks.',
    highlight: false,
  },
  {
    period: 'Jan 2022 â€“ Dec 2025',
    role: 'Courier / Delivery Partner',
    company: 'PT Global Ekspedisi Mandiri',
    desc: 'Managed parcel pickups, optimized daily delivery routes, and ensured accurate, on-time handovers to customers.',
    highlight: false,
  },
  {
    period: 'Mar 2020 â€“ Sep 2021',
    role: 'Warehouse / Operational Staff',
    company: 'PT Cipar Sukses Bersama (Shopee)',
    desc: 'Supported fulfillment center operations including inventory handling, sorting, and warehouse organization.',
    highlight: false,
  },
];

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  link?: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    id: 'dumbways-69',
    title: 'Fullstack Developer Class – Batch #69',
    issuer: 'DumbWays.id',
    date: '2026',
    image: '/images/certificates/dumbways.png',
    link: 'https://dumbways.id/certificate?u=6b18aad811d62c0042a134d9',
  },
  {
    id: 'komdigi-dts-2026',
    title: 'Konsep Pemrograman – Micro Skill DTS 2026',
    issuer: 'Komdigi (Pusat Pengembangan Literasi Digital)',
    date: '2026',
    image: '/images/certificates/komdigi-konsep-pemrograman.jpg',
    link: 'https://digitalent.komdigi.go.id/cek-sertifikat?registrasi=2299793850-15711',
  },
  {
    id: 'komdigi-cyber-security-2026',
    title: 'Introduction to Cyber Security and Career Awareness – Micro Skill DTS 2026',
    issuer: 'Komdigi (Pusat Pengembangan Literasi Digital)',
    date: '2026',
    image: '/images/certificates/komdigi-cyber-security.png',
    link: 'https://digitalent.komdigi.go.id/cek-sertifikat?registrasi=2299734850-30493',
  },
  {
    id: 'komdigi-lab-virtual-linux-2026',
    title: 'Membangun Lab Virtual & Dasar Linux – Micro Skill DTS 2026',
    issuer: 'Komdigi (Pusat Pengembangan Literasi Digital)',
    date: '2026',
    image: '/images/certificates/komdigi-lab-virtual-linux.png',
    link: 'https://digitalent.komdigi.go.id/cek-sertifikat?registrasi=2299809850-5148',
  },
  {
    id: 'komdigi-phising-malware-2026',
    title: 'Tips Melindungi Diri Dari Ancaman Phising dan Malware di Era Digital – Micro Skill DTS 2026',
    issuer: 'Komdigi (Pusat Pengembangan Literasi Digital)',
    date: '2026',
    image: '/images/certificates/komdigi-phising-malware.png',
    link: 'https://digitalent.komdigi.go.id/cek-sertifikat?registrasi=2299835850-12469',
  },
  {
    id: 'komdigi-kecerdasan-artifisial-2026',
    title: 'Dasar-Dasar Implementasi Kecerdasan Artifisial – Micro Skill DTS 2026',
    issuer: 'Komdigi (Pusat Pengembangan Literasi Digital)',
    date: '2026',
    image: '/images/certificates/komdigi-kecerdasan-artifisial.jpg',
    link: 'https://digitalent.komdigi.go.id/cek-sertifikat?registrasi=2299748850-53413',
  },
  {
    id: 'komdigi-keamanan-informasi-2026',
    title: 'Keamanan Informasi Dasar: Cara Mengamankan Akun Digital dari Peretasan – Micro Skill DTS 2026',
    issuer: 'Komdigi (BBLSDM Komdigi Medan)',
    date: '2026',
    image: '/images/certificates/komdigi-keamanan-informasi.jpg',
    link: 'https://digitalent.komdigi.go.id/cek-sertifikat?registrasi=229123831040-3172',
  },
];
