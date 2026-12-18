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
    `Engineering manager and hands-on software architect with ${yearsSince(careerStart)}+ years in software. I started in game programming at Ubisoft, and today I build agentic AI platforms at nShift. I lead nShift's Webservices Team. Its services handle millions of requests a day for more than 10,000 business clients. I am also responsible for the multi-agent AI assistant inside nShift's products, and for the gateway that connects AI agents to the company's systems. I have led teams for ${yearsSince(leadershipStart)} years, for five of them two teams at the same time, and I still write a large part of the code.`,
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
      text: 'leading teams, hiring and mentoring, engineering standards, Agile and Scrum, Project Management (Prince2)',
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
          text: "lead the Webservices Team, one of nShift's core teams. I set the team's direction and engineering standards, including end-to-end test automation and CI/CD to AWS. I own the architecture, and I hire and mentor developers.",
        },
      ],
      projects: [
        {
          name: 'nShift Companion, AI assistant',
          context:
            "an AI assistant that lets customers use nShift's products through conversation, a key part of nShift's strategy. It is built into the checkout, tracking, returns, audit and portal products, and each product has its own AI agent.",
          bullets: [
            {
              lead: 'Hybrid routing:',
              text: "designed how requests reach the right agent. The chat window inside each product sends every request directly to that product's agent, with the user's original message and the full conversation history. There is no central orchestrator. When an agent cannot answer a question, it passes the question to another product's agent.",
            },
            {
              lead: 'Agent-to-agent delegation:',
              text: "built this delegation. Any agent can ask another product's agent for help through a shared tool. The list of available agents is loaded from the database at runtime, and a check stops agents from passing a question around in a loop.",
            },
            {
              lead: 'Five production agents:',
              text: 'built and released the agents for tracking, returns, the portal, audit and QA testing. Each agent has its own prompts (kept under version control), its own tools and its own part of the knowledge base. Admins manage the starter questions each agent suggests.',
            },
            {
              lead: 'Knowledge (RAG):',
              text: "built the pipeline that imports the help-centre articles and keeps them up to date on a schedule. Each agent searches only its own product's articles and names its sources in its answers.",
            },
            {
              lead: 'Actions:',
              text: 'connected the agents to company systems through MCP, including invoicing and user management, so they can take actions and not only answer questions.',
            },
          ],
        },
        {
          name: 'Enterprise MCP Gateway',
          context:
            "the single, controlled entry point between AI agents and nShift's systems, built on the open-source agentgateway. It serves nShift's own assistant and third-party agent platforms. It connects them to tool servers for several product areas, including shipment tracking, checkout, user management, invoicing and pickup locations. There are two versions: one for internal staff and one for external customers.",
          bullets: [
            {
              lead: 'Ownership:',
              text: 'created the gateway and took it from the first commit to production in all environments in 2026, writing most of the code.',
            },
            {
              lead: 'Access control:',
              text: 'designed the security model. Every agent must identify itself and can reach only the systems and tools it is allowed to use. Each version publishes only the tools that its users are allowed to use.',
            },
            {
              lead: 'Existing APIs as AI tools:',
              text: 'published existing REST APIs as MCP tools without rewriting them. Each product has one endpoint that combines several tool servers into one list of tools.',
            },
            {
              lead: 'Adoption:',
              text: 'wrote the architecture documentation and an onboarding guide, so that other teams can add their own MCP servers.',
            },
          ],
        },
        {
          name: 'Custom Price Calculation',
          context:
            "the new pricing engine behind nShift's self-service carrier rate cards. Customers store the prices they negotiated with their carriers (zones, weight bands, surcharges, discounts) and get the exact cost of every shipment. It replaces the pricing engine I wrote in 2009.",
          bullets: [
            {
              lead: 'Engine and API:',
              text: 'main developer in a team of three. I designed the API as a separate service and built most of its endpoints and the logic behind the editor. I also own the roadmap for new engine features.',
            },
            {
              lead: 'Rate card features:',
              text: 'added several price sheets per carrier service, 16 ready-made templates, drafts, versions and publishing. Every change goes through one validation step, and each error shows the exact line, so a rate card with errors cannot go live.',
            },
            {
              lead: 'Migration:',
              text: 'own the move of existing customers from the old service, with regression tests that keep their prices exactly the same.',
            },
            {
              lead: 'AI:',
              text: 'built a proof of concept in which an AI agent changes a rate card from an instruction in plain language, or creates one from an attached price list. I am now connecting the editor to nShift Companion.',
            },
          ],
        },
        {
          name: 'Address Lookup',
          context:
            "nShift's central address service for many countries. It provides address autocomplete, validation, geocoding and distance calculation, and it powers the search for pickup points at checkout.",
          bullets: [
            {
              text: 'Created the service from a proof of concept and was its technical owner for three years, writing about 90% of the code. Led its performance work, its adoption by other nShift products, and a design that keeps costs low: a licensed address dataset answers first, and a paid map API is used only when the dataset has no answer.',
            },
          ],
        },
        {
          name: 'FileWatcher',
          context:
            'a background program for Windows, Linux and macOS that runs on customer machines without supervision. It collects files from local folders and FTP/SFTP servers and delivers them reliably to nShift. Every file can be tracked, and the program updates itself safely.',
          bullets: [
            {
              text: 'Technical lead: I direct the development team, including an external contractor, from requirements to release.',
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
          lead: 'Architecture:',
          text: 'owned the design decisions for the whole Consignor product suite: service boundaries, shared components and the data model.',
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
          text: 'led the team behind the 50 web services that the Consignor product suite used to serve more than 10,000 business clients. I helped hire new developers and mentored them.',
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
          lead: 'Hands-on:',
          text: 'wrote a large part of the code myself, working inside the team, not only managing it.',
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
          text: 'designed and built it in 2009. Customers upload the prices they agreed with their carriers, and the engine calculates the price of every shipment from them. It is still in production across nShift and is now large enough to have its own team. Today I am the main developer of its replacement (Custom Price Calculation, above).',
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
