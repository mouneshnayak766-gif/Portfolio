export const projectsSection = {
  eyebrow: 'Featured Projects',
  title: 'Selected work that mixes product thinking and clean execution',
  description: 'Each project is designed to be easy to extend and pleasant to use.'
};

export const projectActionLabels = {
  github: 'GitHub',
  liveDemo: 'Live demo',
  viewDetails: 'View details'
};

export const projectDetailPage = {
  notFoundTitle: 'Project not found',
  notFoundDescription: 'This project could not be loaded.',
  backToPortfolio: 'Back to portfolio',
  featuredLabel: 'Featured project',
  overviewTitle: 'Project overview',
  featuresTitle: 'Features',
  techTitle: 'Tech stack',
  challengesTitle: 'Challenges',
  learningTitle: 'What I learned',
  linksTitle: 'Links',
  githubLabel: 'GitHub',
  liveDemoLabel: 'Live demo'
};

export const projects = [
  {
    slug: 'aurora-dashboard',
    name: 'Aurora Dashboard',
    shortDescription: 'A modern analytics workspace for product and operations teams.',
    summary: 'Aurora helps teams monitor growth, customer health, and delivery health inside one polished workspace.',
    overview: 'Aurora Dashboard is a SaaS analytics experience built for teams that need fast visibility across key product metrics. The interface blends lightweight charts, flexible filters, and a calm visual system so data stays approachable.',
    challenges: ['Balancing dense data with a calm UI', 'Creating a reusable charting pattern', 'Keeping interactions lightweight on large datasets'],
    whatILearned: 'I learned how much a thoughtful information hierarchy matters when the data volume increases.',
    features: ['Multi-view analytics layout', 'Advanced filtering and saved views', 'Dark mode and responsive layouts'],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    thumbnail: '/images/aurora-dashboard.svg',
    screenshots: ['/images/aurora-dashboard.svg', '/images/aurora-dashboard.svg'],
    github: 'https://github.com/avachen/aurora-dashboard',
    demo: 'https://aurora-demo.example.com',
    accent: 'from-sky-500 to-cyan-400'
  },
  {
    slug: 'fintech-platform',
    name: 'Fintech Platform',
    shortDescription: 'A secure account operations experience built for finance teams.',
    summary: 'This platform helps teams manage onboarding, reviews, and account workflows without losing clarity.',
    overview: 'The product is designed around trust, precision, and speed. The experience combines clear forms, stateful workflow views, and guided review steps to make complex tasks feel manageable.',
    challenges: ['Designing an efficient multi-step workflow', 'Supporting a broad set of permissions', 'Keeping compliance information readable'],
    whatILearned: 'I learned how to reduce cognitive load with progressive disclosure and strong empty states.',
    features: ['Workflow-driven task views', 'Granular permissions and audit history', 'Accessible form patterns'],
    tech: ['React', 'Next.js', 'Framer Motion', 'Node.js'],
    thumbnail: '/images/fintech-platform.svg',
    screenshots: ['/images/fintech-platform.svg', '/images/fintech-platform.svg'],
    github: 'https://github.com/avachen/fintech-platform',
    demo: 'https://fintech-demo.example.com',
    accent: 'from-violet-500 to-indigo-400'
  },
  {
    slug: 'collab-studio',
    name: 'Collab Studio',
    shortDescription: 'A team workspace for planning, shipping, and sharing updates.',
    summary: 'Collab Studio creates a calm place for distributed teams to move work from idea to launch.',
    overview: 'Collab Studio combines lightweight project boards with rich storytelling. The experience emphasizes momentum, clarity, and collaboration without the visual noise of traditional tools.',
    challenges: ['Making collaboration feel calm rather than crowded', 'Supporting both board and timeline views', 'Designing for frequent mobile usage'],
    whatILearned: 'I learned that a small set of well-chosen interactions can make a workspace feel significantly more intuitive.',
    features: ['Realtime activity feed', 'Shareable project views', 'Mobile-first planning layout'],
    tech: ['React', 'Tailwind CSS', 'Supabase', 'WebSockets'],
    thumbnail: '/images/collab-studio.svg',
    screenshots: ['/images/collab-studio.svg', '/images/collab-studio.svg'],
    github: 'https://github.com/avachen/collab-studio',
    demo: 'https://collab-demo.example.com',
    accent: 'from-emerald-500 to-lime-400'
  }
];
