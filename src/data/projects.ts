export type Project = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  role: string;
  status?: string;
  current?: boolean;
  hidden?: boolean;
  stack: string[];
  cardStack: string[];
  external?: { label: string; href: string };
  context: string;
  whatIDid: string[];
  seoTitle: string;
  seoDescription: string;
};

/**
 * Facts only. No invented metrics, no client internals.
 * Open questions are tracked in TODO.md, never rendered on the page.
 */
export const projects: Project[] = [
  {
    slug: 'serva',
    index: '01',
    name: 'Serva',
    kicker: 'Legal technology · Process serving',
    tagline: 'Process-serving software for legal agencies.',
    summary: 'Backend lead on the FastAPI services.',
    role: 'Backend lead',
    status: 'In production',
    current: true,
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js'],
    cardStack: ['Python', 'FastAPI', 'PostgreSQL'],
    external: { label: 'serva.legal', href: 'https://serva.legal/' },
    context:
      "Serva is process-serving software for legal agencies, delivered through A'sTechware. It is in production.",
    whatIDid: [
      'Main backend lead on the FastAPI services, including backend architecture, code reviews and performance.',
      'Built an event-driven email intake pipeline that classifies inbound requests and extracts structured case data with large language models, with deterministic confidence scoring and a human review step before records are created.',
      'Designed a config-as-data document engine so form logic lives in versioned JSON rather than hard-coded, with validation at startup.',
      'Built the document generation and e-signing flow with an immutable record linking each document to the exact data version it came from.',
      'Kept processing responsive by never holding a database lock across an external model or storage call.',
    ],
    seoTitle: 'Serva case study | Ahsan Tariq',
    seoDescription:
      "Backend lead on Serva, process-serving software for legal agencies. Intake pipeline, config-as-data document engine and document generation. Delivered through A'sTechware.",
  },
  {
    slug: 'build-cm',
    index: '02',
    name: 'Build CM',
    kicker: 'Construction technology · AI estimation',
    tagline: 'Cost estimates from drawings and walkthrough notes.',
    summary: 'Backend engineer on the ingestion and estimate pipeline.',
    role: 'Backend engineer',
    status: 'In development',
    current: true,
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'BullMQ', 'Claude API'],
    cardStack: ['NestJS', 'TypeScript', 'PostgreSQL'],
    context:
      "Build CM is an AI pipeline for a construction client that turns architectural drawings and walkthrough notes into structured cost estimates. It is in development.",
    whatIDid: [
      'Built the ingestion and estimate pipeline. The first version extracted text from PDFs, combined it with notes, and asked the model for line items.',
      'Cut model cost and hallucination by splitting documents into overlapping chunks and scoring pages so low-value pages are dropped before the model is called.',
      'Removed duplicate line items, which in a billing system means charging a client twice. I caught exact duplicates with Jaccard and lexical matching, then added embedding-based semantic matching for items worded differently that meant the same thing, for example "Initial Removal of floor tiles" and "Clear Current Floor".',
      'Added human-in-the-loop review for ambiguous overlaps, preferring to flag rather than silently merge.',
      'Found the model missed items when drawings were extracted as plain text, because that destroys table structure, so I passed the drawings to the model as images instead, which improved detection.',
      'Built a labelled evaluation harness of 78 real line-item pairs and used it to raise deduplication precision from 0.42 to 1.00 and F1 from 0.52 to 0.81.',
    ],
    seoTitle: 'Build CM case study | Ahsan Tariq',
    seoDescription:
      "Backend work on Build CM, an AI pipeline that turns architectural drawings and walkthrough notes into structured cost estimates. NestJS, PostgreSQL, BullMQ and the Claude API.",
  },
  {
    slug: 'restaurant-resource',
    index: '03',
    name: 'Restaurant Resource',
    kicker: 'Marketplace · Directory',
    tagline: 'Search that stays fast while subscription tiers are respected.',
    summary: 'Backend lead on the Rails and Elasticsearch backend.',
    role: 'Backend lead',
    current: true,
    stack: ['Ruby on Rails', 'PostgreSQL', 'Elasticsearch', 'Next.js'],
    cardStack: ['Rails', 'Elasticsearch', 'PostgreSQL'],
    context:
      "An online directory and marketplace for restaurants, delivered through A'sTechware. I am the backend lead, including code reviews.",
    whatIDid: [
      'Cut search response times from seconds to milliseconds by replacing database-indexed queries with an Elasticsearch layer.',
      'Removed N+1 queries on listing and search pages.',
      'Built tier-weighted ranking so subscription tiers are respected in search results.',
      'Moved indexing into background jobs so writes do not wait on the search cluster.',
    ],
    seoTitle: 'Restaurant Resource case study | Ahsan Tariq',
    seoDescription:
      "Backend lead on a restaurant directory and marketplace. Replaced slow database search with Elasticsearch, removed N+1 queries and moved indexing into background jobs.",
  },
  {
    slug: 'golfpay',
    index: '04',
    name: 'Golfpay',
    kicker: 'Golf operations · Payments',
    tagline: 'Faster slot APIs and precomputed reports.',
    summary: 'Backend work on the slots API, reporting and waitlist.',
    role: 'Backend engineer',
    stack: ['Ruby on Rails', 'PostgreSQL', 'ERB with Slim', 'StimulusReflex', 'ActionCable'],
    cardStack: ['Rails', 'PostgreSQL', 'StimulusReflex'],
    context:
      "Tee times, memberships and payments for golf courses, delivered through A'sTechware. I worked on the backend as an associate software engineer from July 2024 to September 2025.",
    whatIDid: [
      'Cut the daily slots API from about 7 to 12 seconds down to about 2 to 3 seconds by merging two nested loops into one and removing database calls inside loops with eager loading.',
      'Built nightly background jobs that precompute daily, weekly, monthly and yearly reports, so report queries read from prepared data instead of calculating on request.',
      'Built a tee-time waitlist feature on slots that are computed from course settings rather than stored, handling cancellations and admin-blocked times, with caching to keep it responsive.',
    ],
    seoTitle: 'Golfpay case study | Ahsan Tariq',
    seoDescription:
      "Backend work on Golfpay. Cut the daily slots API from about 7 to 12 seconds to about 2 to 3 seconds, precomputed reports and built a tee-time waitlist.",
  },
  {
    // Hidden from lists and routes. Kept for reference only.
    slug: 'warco',
    index: '05',
    name: 'Warco',
    kicker: 'Warehouse & construction operations',
    tagline: 'Inventory tracking for a construction business.',
    summary:
      'Warco tracks materials, inventory and jobs for a construction business, replacing spreadsheet-driven stock tracking with recorded movements and job consumption.',
    role: 'Backend engineer',
    hidden: true,
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis'],
    cardStack: ['FastAPI', 'PostgreSQL', 'Celery'],
    context:
      'Warco tracks materials, inventory and jobs for a construction business, replacing spreadsheet-driven stock tracking with recorded movements and job consumption.',
    whatIDid: [
      'Built an append-only movement ledger for receipts, issues, transfers, returns and adjustments, with on-hand stock as an aggregate over movements.',
      'Wrote job consumption transactionally across multiple lines.',
      'Built a CSV import pipeline that validates and reports bad rows instead of coercing them.',
      'Built reporting queries as pre-aggregated views over the ledger, indexed on item, site and date.',
    ],
    seoTitle: 'Warco case study | Ahsan Tariq',
    seoDescription: 'Inventory and job costing backend work for a construction business.',
  },
];

/** Projects that are published in lists, routes and the sitemap. */
export const visibleProjects = projects.filter((project) => !project.hidden);

export const getProject = (slug: string): Project | undefined =>
  visibleProjects.find((project) => project.slug === slug);

export const projectNeighbours = (slug: string) => {
  const i = visibleProjects.findIndex((project) => project.slug === slug);
  return {
    previous: i > 0 ? visibleProjects[i - 1] : visibleProjects[visibleProjects.length - 1],
    next: i < visibleProjects.length - 1 ? visibleProjects[i + 1] : visibleProjects[0],
  };
};
