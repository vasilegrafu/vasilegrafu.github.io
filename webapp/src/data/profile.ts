export const site = {
  name: 'Vasile Grafu',
  // One title for the site and the resume (resume.ts reads it from here), so
  // the two cannot say different things.
  title: 'Engineering Manager and Solutions Architect, Agentic AI',
  // The line under the name in the banner, on every page. Deliberately not
  // the job title: `title` above still carries that, on the Career and Skills
  // pages and in the resume.
  strapline: 'Pursuing ideas',
  // Short form. Feeds the meta/OG description and the resume PDF, where length
  // is constrained — keep it near 160 characters.
  //
  // Getters rather than strings: the year count is derived, and vite.config.ts
  // imports this module before Vite has substituted `__BUILD_YEAR__`. Nothing
  // there reads either of these, so they are only evaluated inside the app.
  get tagline() {
    return `Engineering manager and architect with ${yearsSince(careerStart)}+ years in software, from game programming to cloud platforms, now building agentic AI systems.`;
  },
  // Long form, the summary at the top of the resume PDF — free to say more
  // than the meta description can.
  get intro() {
    return `${yearsSince(careerStart)}+ years in software development, and every phase of it: shaping the specification, designing the architecture, writing the code, holding the quality, shipping the release, and running it in production. Usually several of those at once.`;
  },
  location: 'Bucharest, Romania',
  email: 'vasilegrafu@gmail.com',
  phone: '+40 722 635 785',
  linkedin: 'https://www.linkedin.com/in/vasile-grafu-6a99369',
  github: 'https://github.com/vasilegrafu',
  url: 'https://vasilegrafu.github.io',
};

/**
 * The years every tenure figure counts from: January 2005 at Ubisoft, and
 * January 2017, the Team Manager role at Consignor — the first time the job was
 * running people rather than leading the work. The Career and home tiles count
 * from these, so the two pages cannot drift apart or go stale.
 */
export const careerStart = 2005;
export const leadershipStart = 2017;

/**
 * The AWS services in use today. The nShift role and the Skills list are the
 * same stack by definition — Skills is what I use now — so they share one
 * string and cannot drift apart. The earlier roles carry their own, smaller
 * lists: the stack grew over the years and the entries should show that.
 *
 * Services only, never sub-resources: no load balancers, no target groups.
 */
export const awsStack = 'AWS (EC2, ECS, Fargate, RDS, S3, CloudFormation, CDK)';

/** Substituted at build time by `define` in vite.config.ts. */
declare const __BUILD_YEAR__: number;

/**
 * Whole years since `year`, taken from the build year rather than the clock at
 * render time — the prerendered HTML and the page hydrating it have to agree
 * (docs/SEO.md). A function on purpose: vite.config.ts imports this module for
 * `site`, and `__BUILD_YEAR__` only exists once Vite has substituted it.
 */
export const yearsSince = (year: number) => __BUILD_YEAR__ - year;

export interface Role {
  company: string;
  position: string;
  period: string;
  location: string;
  /** What the company is. Career page only — the PDF uses `aboutShort`. */
  about?: string;
  /** One line of company context for the resume, where `about` is too long. */
  aboutShort?: string;
  /** What I did there. Optional — some roles are carried by their bullets alone. */
  summary?: string;
  /** Ordered most resume-worthy first — the PDF may show only the first few. */
  bullets: string[];
  /**
   * How many leading bullets describe the scope of the role (the teams I ran)
   * rather than the work itself. The Career page gives those stronger emphasis.
   */
  leadBullets?: number;
  /**
   * How many bullets the resume PDF shows for this role. Omit to show all.
   * Lets the Career page carry full detail while the PDF stays at two pages.
   */
  pdfBullets?: number;
  /**
   * Lucide icon for this role, used on the Career timeline and the profile
   * page's Background list. Lives on the role rather than in a positional
   * array beside it, so inserting a role cannot shift every icon below it.
   */
  icon: string;
  /**
   * Technologies in a fixed order — language and framework, data, frontend,
   * AI, cloud, delivery — then at most one practice chip last (Prince2,
   * AI-assisted engineering). Technologies only: activities and products
   * belong in the bullets. Commas inside a chip; the slash in `C# / .NET`
   * is part of the name, not a separator.
   */
  tech?: string[];
}

// The Career page. Same points and wording as the resume's roles
// (src/data/resume.ts), in plain, senior English: many readers are not native
// speakers. No figure that is not public: no team sizes, no counts of
// services, agents, products, environments or requests.
export const experience: Role[] = [
  {
    company: 'nShift (formerly Consignor)',
    position: 'Engineering Manager',
    icon: 'lucide:sparkles', // nShift, AI era
    period: 'January 2022 – Present',
    location: 'Bucharest, Romania',
    aboutShort:
      'Global delivery management platform: more than 1,000 carriers in about 190 countries.',
    about:
      'nShift is a global leader in delivery and experience management software, formed in 2021 by the merger of Consignor, Unifaun and Transsmart. Its cloud platform covers the whole parcel journey: delivery options at checkout, rule-based carrier selection, labels and documents, tracking and returns. It connects retailers, logistics providers (3PLs) and manufacturers to more than 1,000 carriers in about 190 countries, with integrations into more than 450 OMS, ERP and WMS systems.',
    summary:
      'I lead the Webservices Team, one of nShift’s core teams, whose services support several business-critical systems. I combine the roles of engineering manager, software architect, AI engineer and developer: I own the architecture, write a large part of the code, build the AI systems on top of it, and set the direction for the team.',
    bullets: [
      'Team leadership: Lead the Webservices Team, one of nShift’s core teams. Set goals and direction, and keep the team motivated and effective.',
      'Engineering standards: Defined the team’s development practices and quality standards, improving collaboration and delivery speed.',
      'Technical guidance: Review designs, resolve complex technical issues together with the developers, and make the key technical decisions.',
      'Hiring and mentoring: Hire, onboard and mentor engineers to build a skilled and cohesive team.',
      'Agile delivery: Act as Scrum Master: stand-ups, planning and retrospectives, and clear communication between product owners and developers.',
      'Software architecture: Design scalable, secure and maintainable systems.',
      'Software engineering: Build the shared components, application structure, data flow and database design of the team’s services.',
      'AI engineering: Build agentic AI systems: LLMs, agent orchestration, RAG, MCP servers and tool integrations.',
      'Cloud: Own the AWS environments the services run on, and the CI/CD pipelines that deploy to them.',
      'Test automation: Helped build the end-to-end test framework for the APIs and the UI, and its test suites.',
    ],
    leadBullets: 1,
    tech: [
      'C# / .NET, ASP.NET Core',
      'Python, FastAPI, SQLAlchemy',
      'SQL Server, PostgreSQL',
      'JavaScript, TypeScript, ReactJS, Material UI',
      'LLMs, Agents, RAG, MCP',
      awsStack,
      'Git, GitHub, GitHub Actions',
      'Docker',
      'pytest, Playwright',
      'AI-assisted engineering',
    ],
  },
  {
    company: 'Consignor (formerly Edisoft)',
    position: 'Team Manager',
    icon: 'lucide:globe', // two teams, e-commerce reach
    period: 'January 2017 – January 2022',
    location: 'Bucharest, Romania',
    aboutShort:
      'Scandinavia’s leading multi-carrier shipping software; more than 10,000 business customers.',
    about:
      'Founded in Oslo in 1997, Consignor became one of the largest suppliers of transport administration and multi-carrier shipping software in Scandinavia. It served more than 10,000 business customers from offices in Norway, Sweden, Denmark, Finland, Romania and the UK. In 2021 it merged with Unifaun and Transsmart to form nShift.',
    summary:
      'I led two teams at the same time, the Webservices Team and the Integration Team, and took the role each situation required: team manager, technical lead, project manager (Prince2) or developer. This meant hiring and training new team members, owning the key architecture decisions, running projects across teams, and continuing to write code. These years also included the 2021 merger with Unifaun and Transsmart that formed nShift.',
    bullets: [
      'Two teams at once: Led the Webservices Team, responsible for the web services behind the Consignor client applications, and the Integration Team, which connected Consignor to WooCommerce, Magento and Klarna.',
      'Team leadership: Set goals and direction for both teams, and aligned them on one platform.',
      'Hiring and mentoring: Hired, onboarded and trained the engineers who joined both teams.',
      'Technical guidance: Resolved complex technical issues together with the developers.',
      'Software architecture: Owned the design decisions for the Consignor product suite: service boundaries, shared components and the data model.',
      'Software engineering: Built shared components, application structure and database design across the suite, and the PHP integrations with the e-commerce platforms.',
      'Cloud: Moved the platform on AWS from EC2 to Docker containers on ECS and Fargate, with CI/CD pipelines that deploy to them.',
    ],
    leadBullets: 1,
    tech: [
      'C# / .NET, ASP.NET Core',
      'PHP',
      'AWS (EC2, ECS, Fargate, S3, CloudFormation)',
      'Git, Bitbucket, GitLab',
      'Docker',
      'Project Management (Prince2)',
    ],
  },
  {
    company: 'Consignor (formerly Edisoft)',
    position: 'Technical Lead',
    icon: 'lucide:layers', // the platform applications
    period: '2010 – 2017',
    location: 'Bucharest, Romania',
    summary:
      'I led the Webservices Team, responsible for the web services of the Consignor application suite, which served more than 10,000 business clients.',
    bullets: [
      'Webservices Team: Led the team responsible for the web services of the Consignor product suite.',
      'Core applications: Built Routing Codes and Sending Edifacts, both still part of the nShift platform.',
      'Custom Price Calculation Engine: Continued to develop the engine as its use grew across the platform.',
      'Software architecture: Owned the design decisions for the Consignor suite, from service boundaries to the data model.',
      'Software engineering: Wrote a large part of the code, working within the team as well as leading it.',
      'Mentoring: Onboarded junior and senior developers, and contributed to hiring.',
    ],
    leadBullets: 1,
    tech: [
      'C# / .NET, ASP.NET MVC, WCF',
      'SQL Server',
      'JavaScript, jQuery',
      'AWS (EC2, S3)',
      'SVN and Git (Bitbucket, GitLab)',
    ],
  },
  {
    company: 'Edisoft',
    position: 'Senior Software Engineer',
    icon: 'lucide:code-xml', // hands-on developer
    period: '2009 – 2010',
    location: 'Bucharest, Romania',
    aboutShort: 'Later renamed Consignor; today part of nShift.',
    about:
      'Edisoft was later renamed Consignor, the Scandinavian multi-carrier shipping software company that merged with Unifaun and Transsmart in 2021 to form nShift. The name changed, but the platform and the team remained the same.',
    summary:
      'I designed and built the Custom Price Calculation Engine, and in 2010 took over the Webservices Team as Technical Lead.',
    bullets: [
      'Custom Price Calculation Engine: Designed and built the engine that calculates the price of every shipment from the rates customers agree with their carriers.',
      'Still in production: In use across nShift since 2009. Now the main developer of its replacement, Custom Price Calculation.',
      'Grew into a team: The application grew large enough to need its own team, which builds price sheets with customers and trains them to use it.',
      'Promotion: In 2010, took over the Webservices Team as Technical Lead.',
    ],
    tech: [
      'C# / .NET, ASP.NET Web Forms, WCF',
      'SQL Server',
      'SVN',
    ],
  },
  {
    company: 'TeamNet',
    position: 'Senior Software Engineer',
    icon: 'lucide:package', // TeamNet, ERP
    period: '2008 – 2009',
    location: 'Bucharest, Romania',
    aboutShort: 'Romanian technology and systems integration company.',
    about:
      'TeamNet International is a Romanian technology and systems integration company that delivers software, IT infrastructure and technology solutions for large public and private organisations.',
    summary:
      'I owned Optimus ERP modules end to end, from specification through testing and deployment.',
    bullets: [
      'Optimus ERP modules: Owned modules of the Optimus ERP system end to end: specification, development, testing and deployment.',
      'Feature planning: Planned new features together with the design department.',
      'Quality: Improved existing features, and analysed and resolved the defects reported by the quality department.',
    ],
    tech: ['C# / .NET, WinForms', 'SQL Server'],
  },
  {
    company: 'Ubisoft',
    position: 'Game Programmer',
    icon: 'lucide:gamepad-2', // Ubisoft
    period: 'January 2005 – June 2008',
    location: 'Bucharest, Romania',
    aboutShort: 'One of the world’s largest video game publishers.',
    about:
      'Ubisoft is a French video game publisher and one of the largest in the world, with studios in more than 45 locations and franchises such as Assassin’s Creed, Far Cry, Rainbow Six and Prince of Persia. Ubisoft Bucharest, opened in 1992, was the company’s first production studio outside France and became one of its largest.',
    summary:
      'I designed, developed and optimised gameplay and platform modules for released and in-development games.',
    bullets: [
      'Silent Hunter 4: Designed and built the framework that manages how the submarine’s crew, weapons and equipment develop during the game.',
      'King Kong (PC): Windows Media Center integration, multithreaded rendering and the security module.',
      'Blazing Angels (PC): Save and load system, and Windows Media Center integration.',
      'Tom Clancy’s H.A.W.X: ERS (Enhanced Reality System) module.',
    ],
    tech: [
      'C++, STL',
      'Linear algebra, Calculus, Probability',
    ],
  },
];

export interface SkillCategory {
  group: string;
  icon: string; // lucide icon name, used on the Skills page (the PDF ignores it)
  blurb: string; // one-line intro, used on the Skills page (the PDF ignores it)
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    group: 'AI & Machine Learning',
    icon: 'lucide:brain',
    blurb: 'Agentic systems in production — and the theory underneath them.',
    items: [
      'AI-Assisted Software Development',
      'Agentic Architectures & LLM Orchestration',
      'RAG (Retrieval-Augmented Generation)',
      'MCP Gateways, MCP Servers & tool integrations',
      'Machine Learning, Neural Networks & Deep Learning Foundations',
    ],
  },
  {
    group: 'Backend & Architecture',
    icon: 'lucide:server',
    blurb: 'Designing and building the services that carry the business.',
    items: [
      'C#, .NET, ASP.NET Core, Entity Framework, LINQ',
      'Python, FastAPI, Flask, SQLAlchemy',
      'Solution & Software Architecture',
      'Framework Design',
      'API Design (REST, SOAP/WCF)',
    ],
  },
  {
    group: 'Cloud, Data & DevOps',
    icon: 'lucide:cloud',
    blurb: 'Running systems reliably on AWS, from database to pipeline.',
    items: [
      awsStack,
      'Git, GitHub, GitHub Actions',
      'Docker, CI/CD',
      'End-to-end testing (pytest, Playwright)',
      'SQL Server, PostgreSQL',
      'Database Design, Relational Databases',
    ],
  },
  {
    group: 'Leadership & Management',
    icon: 'lucide:users',
    blurb: 'Building, growing, and running engineering teams.',
    items: [
      'Engineering Management',
      'Team & Technical Leadership',
      'Hiring & Mentoring',
      'Agile / Scrum',
      'Project Management (Prince2)',
      'Strategic Planning',
    ],
  },
  {
    group: 'Frontend & Web',
    icon: 'lucide:monitor',
    blurb: 'Interfaces for the platforms and tools I build.',
    items: [
      'JavaScript, TypeScript, jQuery',
      'ReactJS, Material UI',
      'HTML, CSS, SASS',
      'Astro, Tailwind CSS, HTMX',
      'Server-Rendered Web (ASP.NET MVC + Razor, Flask + Jinja)',
    ],
  },
  {
    group: 'Foundations',
    icon: 'lucide:sigma',
    blurb: 'The math and fundamentals everything else stands on.',
    items: [
      'Probability, Linear Algebra, Calculus, Statistics',
      'Data Structures & Algorithms',
      'Problem Solving & Analytical Thinking',
      'Software Architecture Principles',
      'Design Patterns & Clean Code',
    ],
  },
];

export const education = [
  {
    school: 'Academy of Economic Studies, Bucharest',
    degree: 'Master of Science in Computer Science, Specialization in Project Management',
    period: '2000 – 2002',
  },
  {
    school: 'Academy of Economic Studies, Bucharest',
    degree:
      'Bachelor in Business Administration, Major in Computer Science, Specialization in Computer Science Applied in Business',
    period: '1995 – 2000',
  },
];

export interface Project {
  title: string;
  /** Lucide icon, on the project rather than in a positional array. */
  icon: string;
  role: string;
  /** What the system is, in a sentence or two. My part goes in `did`. */
  description: string;
  /**
   * What I did on it, four to six lines. `label` is the bold lead a skimming
   * reader takes in; `text` is the detail for a technical one.
   */
  did?: { label: string; text: string }[];
  tags: string[];
  /**
   * Where to read more, under the tags. A path starting with "/" stays on the
   * site; anything else opens in a new tab. Only for work that is public.
   */
  links?: { label: string; href: string }[];
}

// The systems I built, for the Projects page only: written for recruiters and
// employers, so what each one does and my part in it, not how. The order is
// deliberate: my own open-source work first, then the AI work at nShift.
// Neither the printable resume nor the Career page reads this list, but the
// wording follows the resume's key projects.
//
// Plain, senior English: many readers are not native speakers.
//
// Public page: no internal hostnames, suppliers, customers, scopes or costs,
// and no figure that is not public: no team sizes, no counts of agents,
// products, environments or tool servers. Backends are named by business
// function only.
export const projects: Project[] = [
  {
    title: 'Specifications as a graph',
    icon: 'lucide:network',
    role: 'Creator · Personal project, open source · 2026',
    description:
      'specs-builder turns a conversation into a complete product specification. You describe the product in plain language to Claude Code, and it writes the requirements, rules, screens and a clickable prototype with you, asking about anything left open. Everything is stored as small, linked facts, so nothing is written twice, and every change shows its impact before it is made.',
    did: [
      {
        label: 'End-to-end design',
        text: 'Designed and built the instructions Claude Code follows, the structure each specification is stored in, and the web application that displays it in the browser.',
      },
      {
        label: 'Single source of truth',
        text: 'Each fact (a requirement, a rule, a screen) is written once and linked to everything that depends on it, so the specification, the prototype and the code stay consistent.',
      },
      {
        label: 'Impact before change',
        text: 'For each requested change, it lists every affected requirement, screen and flow, waits for approval, and then flags what needs review.',
      },
      {
        label: 'Start from an existing product',
        text: 'Its agents write the specification from an existing product (code, database, APIs, website or documents), and show where each requirement came from.',
      },
      {
        label: 'For people and for AI',
        text: 'Product owners, designers and testers read it in the browser, with a map of all connections and a clickable prototype, and can share it as a single HTML file. Coding agents read the same files and rebuild only what changed.',
      },
    ],
    tags: ['Claude Code', 'Agent Skills', 'Multi-agent', 'Python', 'SQLite', 'JavaScript'],
    links: [
      { label: 'Read the research', href: '/research/specifications-as-a-graph' },
      { label: 'Source on GitHub', href: 'https://github.com/vasilegrafu/project.specs-builder' },
      { label: 'Video series', href: 'https://www.youtube.com/playlist?list=PLAlCi-PFDpyk' },
    ],
  },
  {
    title: 'nShift Companion',
    icon: 'lucide:bot-message-square',
    role: 'Lead engineer · nShift · 2025 – present',
    description:
      'Conversational AI assistant embedded in nShift’s products (checkout, tracking, returns, audit and customer portal), built on a multi-agent architecture with a dedicated agent for each product.',
    did: [
      {
        label: 'Architecture',
        text: 'Designed the multi-agent routing model. Requests go directly to the product’s agent with the full conversation context, and agents delegate cross-product questions to each other.',
      },
      {
        label: 'Production agents',
        text: 'Built and released the production agents, each with its own prompts, tools and knowledge scope, and admin-managed starter questions.',
      },
      {
        label: 'Knowledge (RAG)',
        text: 'Built the retrieval pipeline that indexes help-centre content on a schedule, scoped per product, with cited sources.',
      },
      {
        label: 'Actions, not only answers',
        text: 'Connected the agents to core business systems through MCP, and built a support-ticket flow in which the assistant drafts the ticket and creates it only after the user confirms.',
      },
    ],
    tags: [
      'Python',
      'FastAPI',
      'AWS Bedrock',
      'Claude',
      'Multi-agent',
      'RAG',
      'MCP',
      'React',
      'AWS ECS Fargate',
      'Docker',
      'GitHub Actions',
    ],
  },
  {
    title: 'Enterprise MCP Gateway',
    icon: 'lucide:workflow',
    role: 'Creator and project owner · nShift · 2026 – present',
    description:
      'Central, secured access layer between AI agents and nShift’s systems, based on the Model Context Protocol (MCP). AI clients, including nShift’s own assistant and third-party agent platforms, connect through the gateway, which verifies their identity and permissions and routes each request to the right tool server: tracking, user management, invoicing and more.',
    did: [
      {
        label: 'Ownership',
        text: 'Initiated and led the technical design and the build on the open-source agentgateway, and took it from first commit to production across all environments.',
      },
      {
        label: 'Security',
        text: 'Designed the access model: every caller is authenticated, permissions are enforced per tool server, and private backends receive only the identity details they need.',
      },
      {
        label: 'Internal and external deployments',
        text: 'Each deployment exposes only the tools its audience may use, with one endpoint per product that combines several tool servers.',
      },
      {
        label: 'Integration',
        text: 'Exposed existing REST APIs as MCP tools without changes to them, and built a reference tool server as a template for other teams.',
      },
      {
        label: 'Release process',
        text: 'Versioned, immutable releases with rollback, health checks and security scanning, and integration tests that verify every deployed environment in one run.',
      },
      {
        label: 'Adoption',
        text: 'Wrote the architecture documentation and the onboarding guide that teams use to add their own tool servers, and connected nShift’s AI assistant to the first tools.',
      },
    ],
    tags: ['MCP', 'Python', 'AWS ECS Fargate', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'Custom Price Calculation',
    icon: 'lucide:calculator',
    role: 'Lead developer · nShift · 2026 – present',
    description:
      'Self-service pricing engine for carrier rates negotiated by customers (zones, weight bands, surcharges, discounts), maintained as digital rate cards. The engine calculates the exact cost of each shipment under the customer’s agreement. It replaces the custom-price part of an older pricing service.',
    did: [
      {
        label: 'Engine and API',
        text: 'Lead developer. Designed the pricing API as a standalone service and delivered most of its endpoints and the logic behind the rate-card editor.',
      },
      {
        label: 'Roadmap',
        text: 'Own the engine roadmap: multiple price sheets per service, a richer pricing model, ready-made templates, and drafts, versioning and publishing.',
      },
      {
        label: 'Validation',
        text: 'Every change passes one validation step, so an invalid rate card cannot go live, and each error points to the exact line so rate managers can fix it themselves.',
      },
      {
        label: 'Migration',
        text: 'Own the migration of existing customers from the legacy service, with backwards compatibility and regression testing that guarantees identical prices.',
      },
      {
        label: 'AI',
        text: 'Built a proof of concept in which an AI agent edits a rate card from a natural-language instruction and returns a validated sheet with a summary of the changes.',
      },
      {
        label: 'Quality',
        text: 'Automated API tests on every environment, browser tests for the editor, and the user manual and design documentation.',
      },
    ],
    tags: [
      'C#',
      '.NET 10',
      'React',
      'TypeScript',
      'SQL Server',
      'Claude Agent SDK',
      'AWS ECS Fargate',
      'Docker',
      'GitHub Actions',
    ],
  },
  {
    title: 'Address Lookup (Address Intelligence Service)',
    icon: 'lucide:map-pin',
    role: 'Creator and technical lead · nShift · 2023 – present',
    description:
      'nShift’s central address service for multiple countries: autocomplete, address and postcode validation, geocoding and distance. It powers pickup-point search at checkout, where an exact location decides which parcel lockers and service points shoppers are offered.',
    did: [
      {
        label: 'Ownership',
        text: 'Took it from proof of concept to a production platform other teams depend on, as technical owner and main developer, guiding the developers and QA engineers who joined.',
      },
      {
        label: 'Address features',
        text: 'Autocomplete, geocoding, reverse geocoding, postcode validation, postcode details, address splitting and distance, in one API.',
      },
      {
        label: 'Performance',
        text: 'Delivered fast autocomplete with in-memory search indexes, and improved startup time, memory use and behaviour under traffic spikes, confirmed by stress testing before rollout.',
      },
      {
        label: 'Cost',
        text: 'Designed the data strategy: licensed address data first, a paid map API only as a fallback, and scheduled data updates.',
      },
      {
        label: 'Adoption',
        text: 'Led the adoption across products, including a step-by-step migration of pickup-point search.',
      },
    ],
    tags: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'AWS ECS Fargate', 'Docker', 'GitHub Actions'],
  },
  {
    title: 'FileWatcher',
    icon: 'lucide:cloud',
    role: 'Technical lead · nShift · 2026 – present',
    description:
      'Cross-platform agent (Windows, Linux, macOS) installed on customer machines. It monitors local folders and FTP, FTPS and SFTP servers, and transfers every completed file reliably to nShift, including through network interruptions, restarts and updates.',
    did: [
      {
        label: 'Leadership',
        text: 'Technical lead and project owner. Direct the development team, including an external contractor, from requirements to release.',
      },
      {
        label: 'Management application',
        text: 'Built most of the management web application used daily by support: accounts, profiles, delivery endpoints, watch targets, settings, audit events and per-file status.',
      },
      {
        label: 'Reliable delivery',
        text: 'Contributed to the core pipeline: detecting new files, waiting until a file is complete, uploading and archiving. Added a deduplication key so that repeated deliveries are safely ignored.',
      },
    ],
    tags: ['C#', '.NET 10', 'ASP.NET Core', 'SFTP', 'GitHub Actions'],
  },
];
