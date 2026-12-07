/**
 * Site-wide configuration.
 * Only verified facts. Open items live in TODO.md.
 */
export const site = {
  name: 'Ahsan Tariq',
  role: 'Software engineer and team lead',
  company: "A'sTechware",
  companyUrl: 'https://astechware.com',
  location: 'Lahore, Pakistan',
  // TODO set the real domain after buying it. This value feeds canonical URLs,
  // Open Graph URLs, JSON-LD and the generated sitemap.
  url: 'https://pending-domain.invalid',
  email: 'ahsantariqgill2479@gmail.com',
  github: 'https://github.com/AhsanTariqGill',
  linkedin: 'https://www.linkedin.com/in/ahsan-tariq-a1783722b',
  cv: '/ahsan-tariq-cv.pdf',
  bio: 'Software engineer and team lead focused on backend and data systems.',
  description:
    "Portfolio of Ahsan Tariq, a software engineer and team lead at A'sTechware in Lahore, Pakistan. Backend, query optimisation, search and data pipelines.",
  skills: [
    'Ruby',
    'Python',
    'TypeScript',
    'SQL',
    'Ruby on Rails',
    'FastAPI',
    'NestJS',
    'PostgreSQL',
    'Redis',
    'Elasticsearch',
    'Algolia',
    'Celery',
    'BullMQ',
  ],
  education: {
    degree: 'B.Sc. Computer Science',
    institution: 'University of Engineering and Technology (UET) Lahore, Narowal Campus',
    shortInstitution: 'UET Lahore (Narowal Campus)',
    years: '2020 to 2024',
    cgpa: '3.734 / 4.00',
  },
  award: {
    text: 'University of Engineering and Technology Gold Medal, 31st Convocation, for Overall Best Performance in B.Sc. Computer Science Programme (Narowal Campus)',
    date: '14 April 2025',
  },
  awsAward:
    'AWS DeepRacer League, ranked 23rd in Pakistan in 2022, a reinforcement-learning autonomous-racing competition',
  ielts: 'IELTS Academic, overall 6.5 (July 2026)',
} as const;
