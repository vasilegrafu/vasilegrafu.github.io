// The resume's own content: what /resume-print renders and public/cv.pdf is
// printed from. It is written for the PDF and deliberately not shared with
// the Career and Projects pages: a resume says each fact once and keeps the
// detail the website has room for out of it.
//
// Plain punctuation only: no em dashes and no curly quotes. Applicant-tracking
// systems read the PDF's text, and those characters came out broken there.
//
// A bullet's `lead` is set in bold before its text, punctuation included, so
// it can end in a colon, a comma or nothing. Links inside a text are written
// as [label](url).
import { careerStart, leadershipStart, site, yearsSince } from './profile';

export interface ResumeBullet {
  lead?: string;
  text: string;
}

export interface ResumeProject {
  name: string;
  /** What the project is and why it matters, after the name. */
  context: string;
  bullets: ResumeBullet[];
}

export interface ResumeRole {
  period: string;
  location: string;
  position: string;
  company: string;
  /** One line of company context. */
  about?: string;
  bullets: ResumeBullet[];
  /** Shown under a "Key projects" label after the role's own bullets. */
  projects?: ResumeProject[];
  tech: string;
}

export const resume = {
  /** The site's own title, so the resume and the Career page cannot drift apart. */
  headline: site.title,

  // A function rather than a string: the year counts come from the build year,
  // which only exists once Vite has substituted it (see yearsSince).
  summary: () => [
    `Engineering manager and hands-on software architect with ${yearsSince(careerStart)}+ years in software. I started in game programming at Ubisoft, and today I build agentic AI platforms at nShift. I lead nShift's Webservices Team, one of the core teams behind nShift's delivery platform. I am also responsible for the multi-agent AI assistant inside nShift's products, and for the gateway that connects AI agents to the company's systems. I have led teams for ${yearsSince(leadershipStart)} years, for five of them two teams at the same time, and I still write a large part of the code.`,
  ],
  languages: 'Romanian (native), English (professional working proficiency)',

  skills: [
    {
      label: 'Agentic AI',
      text: 'multi-agent systems, RAG, MCP servers and gateways, LLMs (Claude, AWS Bedrock), AI-assisted engineering',
    },
    {
      label: 'Software and solution architecture',
      text: 'distributed services and APIs at scale, Domain-Driven Design, System Design; C#, .NET, ASP.NET Core, Entity Framework, Python, FastAPI',
    },
    {
      label: 'Cloud and DevOps',
      text: 'AWS (EC2, ECS, Fargate, RDS, S3, CloudFormation, CDK), Docker, GitHub Actions, CI/CD pipelines',
    },
    {
      label: 'Delivery and quality',
      text: 'from proof of concept to production, roadmaps, adoption across teams; end-to-end and regression test automation (pytest, Playwright)',
    },
    {
      label: 'Data and frontend',
      text: 'SQL Server, PostgreSQL, database design, TypeScript, React',
    },
    {
      label: 'Engineering management',
      text: 'leading teams, hiring and mentoring, engineering standards, Agile and Scrum',
    },
  ],

  openSource: {
    /** Opens the section, before the projects: why the research exists. Its
     *  last line leads straight into the two projects under it. */
    intro: {
      paragraphs: [
        'My main interest today is how AI changes the way we build software.',
        'AI makes code fast and cheap to write. But it does not keep a system consistent, understood and under control. This is the part I work on: using AI in real engineering without losing the qualities that make software reliable.',
        'Two projects on this topic:',
      ],
    },
    /** The projects, in the order of the list above. Each one's `meta` is
     *  followed by its `links`, the repository first. */
    projects: [
      {
        meta: 'Developer tools, AI',
        year: '2026',
        links: [
          {
            label: 'github.com/vasilegrafu/project.specs-builder',
            href: 'https://github.com/vasilegrafu/project.specs-builder',
          },
          {
            label: 'Research article',
            href: 'https://vasilegrafu.github.io/research/specifications-as-a-graph',
          },
          {
            label: 'Video tutorials',
            href: 'https://www.youtube.com/playlist?list=PLAlCi-PFDpyk',
          },
        ],
        title: 'Specifications as a graph',
        where: 'personal project',
        bullets: [
          {
            text: 'A Claude Code skill that helps you write a product specification in plain language. It stores the specification as a graph of small, linked facts. Each fact is written only once, and before you make a change, it shows you what the change will affect.',
          },
          {
            text: 'Specialised AI agents can also create the specification from an existing product. People read the result in a browser, and coding agents read the same files. Published with a research article and a series of five video tutorials.',
          },
        ] as ResumeBullet[],
        tech: 'Claude Code, Agent Skills, multi-agent, Python, SQLite, JavaScript',
      },
      {
        meta: 'Developer tools, AI',
        year: '2026',
        links: [
          {
            label: 'github.com/vasilegrafu/project.application-builder',
            href: 'https://github.com/vasilegrafu/project.application-builder',
          },
        ],
        title: 'Controlling vibe coding',
        where: 'personal project (in progress)',
        bullets: [
          {
            text: 'A Claude Code skill that makes AI follow the existing code instead of inventing its own design. It finds the patterns that the parts of a codebase share, writes new code that follows them, and asks the developer when the parts do not agree. The AI decides only what you allow it to decide.',
          },
          {
            text: 'It adds features in the style of the existing code, or moves an application to another technology stack. It checks the result step by step: the code builds, the tests pass, and the structure and API match the original. Tested on codebases of up to 12,000 files, in Python, TypeScript, JavaScript and C#.',
          },
        ] as ResumeBullet[],
        tech: 'Claude Code, Agent Skills, Python',
      },
    ],
  },

  // Each role carries the full list of what I did there, the same points as
  // the Career page, in plain English. Key projects follow as one sentence
  // each: a reader who wants the detail finds it on the Projects page.
  roles: [
    {
      period: '2022 - Present',
      location: 'Bucharest, Romania',
      position: 'Engineering Manager',
      company: 'nShift (formerly Consignor)',
      about: 'A global delivery management platform, connected to more than 1,000 carriers in about 190 countries.',
      bullets: [
        {
          lead: 'Team leadership:',
          text: "lead the Webservices Team, one of nShift's core teams. I set clear goals and direction, and keep every team member motivated and effective.",
        },
        {
          lead: 'Engineering standards:',
          text: 'set the development practices and quality standards the team works by, so that it works well together and delivers faster.',
        },
        {
          lead: 'Technical guidance:',
          text: 'solve difficult problems together with the developers, review designs, and make the important technical decisions.',
        },
        {
          lead: 'Hiring and mentoring:',
          text: 'hire, onboard and mentor engineers, to build a skilled team that works well together.',
        },
        {
          lead: 'Scrum Master:',
          text: 'run the stand-ups, planning and retrospectives, and keep communication clear between product owners and developers.',
        },
        {
          lead: 'Software architecture:',
          text: 'design and build systems that scale, stay secure and are easy to maintain.',
        },
        {
          lead: 'Software engineering:',
          text: 'shared components, application structure, data flow, database design, security and infrastructure.',
        },
        {
          lead: 'AI engineering:',
          text: 'the agentic AI systems built on top: LLMs, agent orchestration, RAG, and MCP servers and tool integrations.',
        },
        {
          lead: 'Cloud:',
          text: 'the AWS environments the services run on, and the CI/CD pipelines that deploy to them.',
        },
        {
          lead: 'Test automation:',
          text: 'helped build the end-to-end test framework for the APIs and the UI, and the tests that run on it.',
        },
      ],
      projects: [
        {
          name: 'nShift Companion',
          context:
            "Conversational AI assistant embedded in nShift's products (checkout, tracking, returns, audit and customer portal), built on a multi-agent architecture with a dedicated agent for each product.",
          bullets: [
            {
              lead: 'Architecture:',
              text: "Designed the multi-agent routing model. Requests go directly to the product's agent with the full conversation context, replacing an orchestrator-first design that lost context on follow-up questions. Agents delegate cross-product questions to each other.",
            },
            {
              lead: 'Delivery:',
              text: 'Built and released the production agents, each with its own prompts, tools and knowledge scope.',
            },
            {
              lead: 'Knowledge (RAG):',
              text: 'Built the retrieval pipeline that indexes help-centre content on a schedule, scoped per product, with cited sources.',
            },
            {
              lead: 'Integrations:',
              text: 'Connected the agents to core business systems (invoicing, user management) through MCP, so they can take actions, not only answer questions.',
            },
          ],
        },
        {
          name: 'Enterprise MCP Gateway',
          context:
            "Central, secured access layer between AI agents and nShift's systems, based on the Model Context Protocol and the open-source agentgateway, with separate internal and external deployments.",
          bullets: [
            {
              lead: 'Ownership:',
              text: 'Initiated and led the project from first commit to production in 2026, across all environments.',
            },
            {
              lead: 'Security:',
              text: 'Designed the access model: OAuth 2.0 and JWT authentication, authorisation per service, and exposure of only the tools each audience may use.',
            },
            {
              lead: 'Integration:',
              text: 'Exposed existing REST APIs as MCP tools without changes to them. Unified the tool servers of several product areas, with one endpoint per product.',
            },
            {
              lead: 'Adoption:',
              text: 'Wrote the architecture documentation and the onboarding guide that other teams use.',
            },
          ],
        },
        {
          name: 'Custom Price Calculation',
          context:
            'Self-service pricing engine for carrier rates negotiated by customers (zones, weight bands, surcharges, discounts). It succeeds the engine I built in 2009.',
          bullets: [
            {
              lead: 'Engine and API:',
              text: 'Lead developer. Designed the pricing API as a standalone service and delivered most of its endpoints and the editor logic.',
            },
            {
              lead: 'Roadmap:',
              text: 'Own the engine roadmap: multiple price sheets per service, ready-made templates, drafts, versioning and publishing, with validation that stops invalid rate cards from going live.',
            },
            {
              lead: 'Migration:',
              text: 'Own the migration of existing customers from the legacy service, with regression testing that guarantees identical prices.',
            },
            {
              lead: 'AI:',
              text: 'Built a proof of concept in which an AI agent edits rate cards from natural-language instructions. Integration with nShift Companion is in progress.',
            },
          ],
        },
        {
          name: 'Address Lookup',
          context:
            "nShift's central address service for multiple countries (autocomplete, validation, geocoding and distance). It powers pickup-point search at checkout.",
          bullets: [
            {
              lead: 'Ownership:',
              text: 'Took it from proof of concept to production platform, as technical owner and main developer.',
            },
            {
              lead: 'Performance:',
              text: 'Delivered fast autocomplete with in-memory search indexes, confirmed by stress testing before rollout.',
            },
            {
              lead: 'Cost:',
              text: 'Designed the data strategy: licensed address data first, and a paid map API only as a fallback.',
            },
            {
              lead: 'Adoption:',
              text: 'Led the adoption across products, including a step-by-step migration of pickup-point search.',
            },
          ],
        },
        {
          name: 'FileWatcher',
          context:
            'Cross-platform agent (Windows, Linux, macOS) that transfers files reliably from customer systems and FTP/SFTP servers to nShift, with full traceability and automatic updates.',
          bullets: [
            {
              lead: 'Leadership:',
              text: 'Technical lead and project owner. Direct the development team, including an external contractor, from requirements to release.',
            },
          ],
        },
      ],
      tech: 'C#, .NET, ASP.NET Core, Python, FastAPI, SQL Server, PostgreSQL, React, TypeScript, Claude, AWS Bedrock, RAG, MCP, AWS (ECS, Fargate, RDS, S3, CDK), Docker, GitHub Actions, pytest, Playwright',
    },
    {
      period: '2017 - 2022',
      location: 'Bucharest, Romania',
      position: 'Team Manager',
      company: 'Consignor (formerly Edisoft)',
      about: 'The leading multi-carrier shipping software in Scandinavia. It merged into nShift in 2021.',
      bullets: [
        {
          lead: 'Two teams at once:',
          text: 'led the Webservices Team, which ran the web services behind the Consignor client applications, and the Integration Team, which connected Consignor to WooCommerce, Magento and Klarna.',
        },
        {
          lead: 'Team leadership:',
          text: 'set goals and direction for both teams, and made sure both teams worked toward the same platform.',
        },
        {
          lead: 'Hiring and mentoring:',
          text: 'hired, onboarded and trained the people who joined either team.',
        },
        {
          lead: 'Technical guidance:',
          text: 'solved difficult problems together with the developers.',
        },
        {
          lead: 'Software architecture:',
          text: 'owned the design decisions for the whole Consignor product suite: service boundaries, shared components and the data model.',
        },
        {
          lead: 'Software engineering:',
          text: 'shared components, application structure and database design across the suite, and the PHP integrations with the e-commerce platforms.',
        },
        {
          lead: 'Cloud:',
          text: 'moved the platform on AWS from EC2 to Docker containers on ECS and Fargate, with CI/CD pipelines that deploy to them.',
        },
      ],
      tech: 'C#, .NET, ASP.NET Core, PHP, AWS (EC2, ECS, Fargate, S3, CloudFormation), Docker, Git, Prince2',
    },
    {
      period: '2010 - 2017',
      location: 'Bucharest, Romania',
      position: 'Technical Lead',
      company: 'Consignor (formerly Edisoft)',
      bullets: [
        {
          lead: 'Webservices Team:',
          text: 'led the team behind the web services of the Consignor product suite, which served more than 10,000 business clients.',
        },
        {
          lead: 'Core applications:',
          text: 'built Routing Codes and Sending Edifacts. Both are still part of the nShift platform today.',
        },
        {
          lead: 'Custom Price Calculation Engine:',
          text: 'continued to develop the engine I built in 2009, as more of the platform started to use it.',
        },
        {
          lead: 'Software architecture:',
          text: 'owned the design decisions for the Consignor suite, from service boundaries to the data model.',
        },
        {
          lead: 'Software engineering:',
          text: 'wrote a large part of the code myself, as part of the team, not only as its lead.',
        },
        {
          lead: 'Mentoring:',
          text: 'onboarded junior and senior developers, and helped hire the people who joined.',
        },
      ],
      tech: 'C#, .NET, ASP.NET MVC, WCF, SQL Server, JavaScript, AWS (EC2, S3)',
    },
    {
      period: '2009 - 2010',
      location: 'Bucharest, Romania',
      position: 'Senior Software Engineer',
      company: 'Edisoft',
      bullets: [
        {
          lead: 'Custom Price Calculation Engine:',
          text: 'designed and built it. Customers upload the prices they agreed with their carriers, and the engine calculates the price of every shipment from them.',
        },
        {
          lead: 'Still in production:',
          text: 'written in 2009 and still in use across nShift. I am now the main developer of its replacement (Custom Price Calculation, above).',
        },
        {
          lead: 'Grew into a team:',
          text: 'the application became large enough to need its own team, first at Edisoft and later at Consignor. The team builds price sheets with customers and trains them to use it.',
        },
        {
          lead: 'Promotion:',
          text: 'when the team manager left in 2010, I took over the Webservices Team as Technical Lead.',
        },
      ],
      tech: 'C#, .NET, ASP.NET Web Forms, WCF, SQL Server',
    },
    {
      period: '2008 - 2009',
      location: 'Bucharest, Romania',
      position: 'Senior Software Engineer',
      company: 'TeamNet',
      about: 'A Romanian technology and systems integration company, working for large public and private organisations.',
      bullets: [
        {
          lead: 'Optimus ERP modules:',
          text: 'owned modules of the Optimus ERP system from start to finish: specification, development, testing and deployment.',
        },
        {
          lead: 'Feature planning:',
          text: 'planned the development of new features together with the design department.',
        },
        {
          lead: 'Quality:',
          text: 'improved existing features, and analysed and fixed every defect reported by the quality department.',
        },
      ],
      tech: 'C#, .NET, WinForms, SQL Server',
    },
    {
      period: '2005 - 2008',
      location: 'Bucharest, Romania',
      position: 'Game Programmer',
      company: 'Ubisoft',
      about: 'One of the largest video game publishers in the world. Its Bucharest studio was its first production studio outside France.',
      bullets: [
        {
          lead: 'Silent Hunter 4:',
          text: 'designed and built the framework that manages how the crew, weapons and equipment of the submarine develop during the game.',
        },
        {
          lead: 'King Kong (PC):',
          text: 'Windows Media Center integration, multithreaded rendering and the security module.',
        },
        {
          lead: 'Blazing Angels (PC):',
          text: 'the save and load system, and the Windows Media Center integration.',
        },
        {
          lead: "Tom Clancy's H.A.W.X:",
          text: 'the ERS (Enhanced Reality System) module.',
        },
      ],
      tech: 'C++, STL',
    },
  ] as ResumeRole[],

  education: [
    {
      degree: 'MSc in Computer Science, Specialization in Project Management',
      school: 'Academy of Economic Studies, Bucharest',
      period: '2000 - 2002',
    },
    {
      degree: 'Bachelor in Business Administration, Major in Computer Science',
      school: 'Academy of Economic Studies, Bucharest',
      period: '1995 - 2000',
    },
  ],
};
