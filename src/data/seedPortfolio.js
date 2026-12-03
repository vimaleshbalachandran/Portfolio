export const INITIAL_PROFILE = {
  name: 'Vimalesh Balachandran',
  handle: 'vimal.dev',
  roleTitle: 'Full-Stack Software Engineer',
  taglineRecruiter:
    'Full-stack developer building reliable web applications and APIs with Java, Spring Boot, React, TypeScript, Node.js, and SQL.',
  taglineFreelance:
    'I build production web apps, REST APIs, and SQL-backed dashboards — delivered fast with clean architecture.',
  availabilityStatus: 'Open to Full-Stack Roles & Freelance',
  availabilityMode: 'available',
  location: 'India · Remote Ready',
  email: 'vimaleshbalachandran@gmail.com',
  github: 'https://github.com/vimaleshbalachandran',
  linkedin: 'https://www.linkedin.com/in/vimaleshbalachandran',
  resumeUrl: '#contact',
  bioRecruiter:
    'I build end-to-end applications across React/TypeScript frontends, Node.js & Spring Boot backends, and relational SQL databases — and I am actively expanding into Data Science.',
  bioFreelance:
    'From MVPs and custom admin dashboards to Java/Spring Boot or Node.js APIs and SQL performance tuning, I help startups and teams ship dependable software with zero-bloat UIs and clear documentation.',
  skills: [
    { name: 'Java', category: 'Backend', level: 88, focus: 'Core' },
    { name: 'Spring Boot', category: 'Backend', level: 84, focus: 'Core' },
    { name: 'Node.js', category: 'Backend', level: 85, focus: 'Core' },
    { name: 'React', category: 'Frontend', level: 88, focus: 'Core' },
    { name: 'TypeScript', category: 'Frontend', level: 82, focus: 'Core' },
    { name: 'JavaScript', category: 'Frontend', level: 90, focus: 'Core' },
    { name: 'SQL', category: 'Data & DB', level: 86, focus: 'Core' },
    { name: 'HTML5 / CSS3', category: 'Frontend', level: 92, focus: 'Core' },
  ],
  services: [
    {
      id: 'srv-fullstack',
      title: 'Full-Stack Web Apps & MVPs',
      turnaround: '2–4 weeks',
      stack: ['React', 'TypeScript', 'Node.js', 'SQL'],
      description: 'End-to-end web applications with auth, role-based dashboards, and responsive UI.',
    },
    {
      id: 'srv-backend',
      title: 'REST APIs & Backend Systems',
      turnaround: '1–3 weeks',
      stack: ['Java', 'Spring Boot', 'Node.js', 'SQL'],
      description: 'Scalable API design, relational schema modeling, and query optimization.',
    },
    {
      id: 'srv-dashboards',
      title: 'Analytics & Admin Dashboards',
      turnaround: '1–2 weeks',
      stack: ['React', 'SQL', 'REST APIs'],
      description: 'Live operational consoles with role filters, metrics telemetry, and zero-downtime CMS editing.',
    },
  ],
  dsWorkspace: {
    visible: true,
    title: 'Data Science Lab',
    statusBadge: 'Updating Live',
    headline:
      'Space for my Data Science notebooks, SQL analytics, datasets, and ML experiments — updated live anytime from Admin Studio.',
    entries: [],
  },
};

export const INITIAL_PROJECTS = [
  {
    id: 1,
    slug: 'police-akka-portal',
    title: 'Police Akka Portal',
    tagline: 'Rapid-response women & child safety reporting and case coordination platform.',
    summary:
      'A women and child protection ecosystem built for rapid incident reporting, responder coordination, and clear status tracking.',
    category: 'Full-Stack',
    status: 'published',
    featured: true,
    sortOrder: 1,
    techStack: ['React', 'Node.js', 'SQL', 'CSS3'],
    metrics: [
      { label: 'Focus', value: 'Safety Ecosystem' },
      { label: 'Origin', value: 'College Hackathon' },
      { label: 'UX Target', value: '< 3-Click Report' },
    ],
    overview: {
      problem:
        'Citizens and campus coordinators lacked a streamlined, low-friction portal to log safety alerts and track responder status in real time.',
      solution:
        'Designed a clean React interface paired with structured incident workflows so reports reach coordinators quickly with clear priority states.',
      impact:
        'Delivered a working end-to-end hackathon prototype demonstrating rapid triage, role clarity, and accessible mobile-first reporting.',
      deliverables: ['Citizen SOS / Report UI', 'Coordinator Triage Board', 'Status Tracking Workflow'],
      timeline: 'Hackathon Sprint · Dec 2025',
      context: 'Civic Tech / Safety Portal',
    },
    architecture: {
      components: [
        'React Client (Report Wizard + Status Tracker)',
        'REST API Layer (Incident Validation & Dispatch)',
        'Relational SQL Store (Users, Cases, Audit Trail)',
      ],
      sqlSchema: `CREATE TABLE incidents (
  id INTEGER PRIMARY KEY,
  reporter_hash TEXT NOT NULL,
  severity TEXT CHECK(severity IN ('low','medium','critical')),
  status TEXT DEFAULT 'open',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`,
      apiEndpoints: [
        { method: 'POST', path: '/api/incidents', purpose: 'Submit encrypted incident payload' },
        { method: 'GET', path: '/api/incidents?status=open', purpose: 'Fetch active triage queue' },
        { method: 'PATCH', path: '/api/incidents/:id', purpose: 'Assign responder & update state' },
      ],
      tradeoffs:
        'Prioritized minimal form fields and fast client validation over heavy onboarding steps so distressed users can submit alerts quickly.',
      challenges:
        'Balancing responder visibility with reporter privacy by separating public tracking tokens from internal coordinator details.',
    },
    liveUrl: '',
    repoUrl: 'https://github.com/vimaleshbalachandran',
  },
  {
    id: 2,
    slug: 'data-analytics-dashboard',
    title: 'Data Analytics Dashboard',
    tagline: 'Interactive KPI and SQL-driven operational reporting console.',
    summary:
      'A clean interface for exploring structured datasets, filtering time-series metrics, and surfacing actionable trends without spreadsheet clutter.',
    category: 'Data & Analytics',
    status: 'published',
    featured: true,
    sortOrder: 2,
    techStack: ['React', 'TypeScript', 'Node.js', 'SQL'],
    metrics: [
      { label: 'Query Pattern', value: 'Indexed Aggregations' },
      { label: 'Rendering', value: 'Filter-First UI' },
      { label: 'Bridge', value: 'Full-Stack → DS' },
    ],
    overview: {
      problem:
        'Stakeholders had raw SQL tables and CSV exports but lacked a unified dashboard to slice metrics by category, time window, and cohort.',
      solution:
        'Built a modular React + Node.js visualization layer backed by pre-aggregated SQL views for responsive filtering.',
      impact:
        'Turned multi-step manual data checks into an instant self-serve console — laying the foundation for future Data Science & ML views.',
      deliverables: ['Dynamic Filter Bar', 'Metric Summary Cards', 'REST Aggregation Endpoints'],
      timeline: '2 Weeks · Portfolio Build',
      context: 'Analytics & Decision Support',
    },
    architecture: {
      components: [
        'Typed React Dashboard (Faceted Filters & Cards)',
        'Node.js Query Service (Parameterized SQL)',
        'SQL Views (Daily Rollups & Cohort Summaries)',
      ],
      sqlSchema: `SELECT date_trunc('day', created_at) AS day,
       category,
       COUNT(*) AS total_events
FROM telemetry_events
GROUP BY 1, 2
ORDER BY day DESC;`,
      apiEndpoints: [
        { method: 'GET', path: '/api/metrics/summary', purpose: 'Return KPI totals for active filters' },
        { method: 'GET', path: '/api/metrics/series', purpose: 'Time-bucketed chart data' },
      ],
      tradeoffs:
        'Used server-side SQL aggregations instead of shipping raw rows to the browser, keeping client memory low as datasets grow.',
      challenges:
        'Designing clean API filter contracts so adding new dimensions or future ML forecast series requires zero UI rewrites.',
    },
    liveUrl: '',
    repoUrl: 'https://github.com/vimaleshbalachandran',
  },
  {
    id: 3,
    slug: 'springboot-order-ledger-api',
    title: 'Order & Inventory REST Engine',
    tagline: 'Transactional Java + Spring Boot API with relational SQL integrity.',
    summary:
      'Production-style backend service demonstrating layered Spring Boot architecture, DTO validation, and ACID-safe SQL stock updates.',
    category: 'Backend / API',
    status: 'published',
    featured: false,
    sortOrder: 3,
    techStack: ['Java', 'Spring Boot', 'SQL'],
    metrics: [
      { label: 'Architecture', value: 'Controller → Service → Repo' },
      { label: 'Consistency', value: 'ACID Transactions' },
      { label: 'Validation', value: 'DTO + Global Handler' },
    ],
    overview: {
      problem:
        'Concurrent checkout requests can oversell inventory when stock checks and order writes are not wrapped in atomic database transactions.',
      solution:
        'Structured a Spring Boot REST API using transactional service boundaries, optimistic/row locking in SQL, and clean error contracts.',
      impact:
        'Prevents race-condition stock drift while providing predictable JSON error responses for frontend & freelance client integrations.',
      deliverables: ['REST API Spec', 'Relational SQL Schema', 'Transactional Service Layer'],
      timeline: 'Backend Architecture Showcase',
      context: 'Enterprise Java / Freelance Backend',
    },
    architecture: {
      components: [
        'Spring Web REST Controllers + Bean Validation',
        '@Transactional Service Layer',
        'Spring Data JPA / SQL Relational Schema',
      ],
      sqlSchema: `UPDATE inventory
SET available_qty = available_qty - ?
WHERE sku = ? AND available_qty >= ?;`,
      apiEndpoints: [
        { method: 'POST', path: '/api/v1/orders', purpose: 'Create atomic order & reserve stock' },
        { method: 'GET', path: '/api/v1/inventory/:sku', purpose: 'Check real-time stock level' },
      ],
      tradeoffs:
        'Chose atomic conditional SQL updates over distributed locks to keep deployment simple on a single relational database.',
      challenges:
        'Ensuring idempotent retries and clear 409 Conflict responses when concurrent buyers claim the last unit.',
    },
    liveUrl: '',
    repoUrl: 'https://github.com/vimaleshbalachandran',
  },
  {
    id: 4,
    slug: 'zero-downtime-portfolio-cms',
    title: 'Live Control-Center Portfolio CMS',
    tagline: 'This very portfolio — live SQLite CMS + SSE updates without restarts.',
    summary:
      'Self-hosted developer dashboard powered by React, Node.js, and built-in SQLite so projects and availability update live with zero downtime.',
    category: 'Full-Stack',
    status: 'published',
    featured: true,
    sortOrder: 4,
    techStack: ['React', 'JavaScript', 'Node.js', 'SQL'],
    metrics: [
      { label: 'Updates', value: 'Zero-Downtime Live' },
      { label: 'Sync', value: 'SSE Real-Time Push' },
      { label: 'Database', value: 'Built-in SQLite' },
    ],
    overview: {
      problem:
        'Static portfolios require editing source code, rebuilding, and redeploying just to add a new project or change availability.',
      solution:
        'Built an authenticated Admin Studio directly inside the portfolio dashboard connected to a persistent SQL database and live SSE stream.',
      impact:
        'New projects, freelance services, and Data Science milestones go live in seconds without shutting down the hosted server.',
      deliverables: ['Recruiter/Freelancer Lens UI', 'Ctrl+K Command Palette', 'Live Admin Studio + SQL API'],
      timeline: 'Live Production Architecture',
      context: 'Developer Platform / Self-Hosted CMS',
    },
    architecture: {
      components: [
        'React Control Center UI + Command Palette',
        'Node.js HTTP + HMAC Auth + SSE Event Bus',
        'SQLite Relational Tables (profile, projects, events, inquiries)',
      ],
      sqlSchema: `CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  status TEXT DEFAULT 'published',
  tech_stack TEXT NOT NULL,
  updated_at TEXT NOT NULL
);`,
      apiEndpoints: [
        { method: 'GET', path: '/api/bootstrap', purpose: 'Hydrate dashboard state from SQL' },
        { method: 'GET', path: '/api/stream', purpose: 'Push instant SSE refresh to open tabs' },
        { method: 'POST', path: '/api/projects', purpose: 'Publish new project live without restart' },
      ],
      tradeoffs:
        'Used Node built-in http, crypto, and node:sqlite to eliminate fragile native build dependencies while keeping real SQL persistence.',
      challenges:
        'Supporting both live server persistence when hosted full-stack and graceful fallback if previewed as a static frontend.',
    },
    liveUrl: '',
    repoUrl: 'https://github.com/vimaleshbalachandran',
  },
];

export const INITIAL_EVENTS = [
  {
    id: 1,
    title: 'Smart India Hackathon',
    date: 'March 2026',
    tag: 'Winner',
    description: 'Developed a prototype for rural healthcare tracking.',
    link: '',
    status: 'published',
    sortOrder: 1,
  },
  {
    id: 2,
    title: 'GDG Meetup',
    date: 'Feb 2026',
    tag: 'Attendee',
    description: 'Explored Gemini API and cloud deployment strategies.',
    link: '',
    status: 'published',
    sortOrder: 2,
  },
  {
    id: 3,
    title: 'Police Akka Project',
    date: 'Dec 2025',
    tag: 'Project',
    description: 'Built a safety ecosystem for women protection.',
    link: '',
    status: 'published',
    sortOrder: 3,
  },
];
