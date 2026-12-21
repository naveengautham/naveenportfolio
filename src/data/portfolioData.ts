/**
 * PORTFOLIO CONTENT
 * =================
 * Every piece of text, every link and every list on the site comes from this file.
 * Components never contain professional content, so day-to-day updates only need
 * this file plus (optionally) a file dropped into `public/`.
 * The step-by-step version of these notes is in PORTFOLIO_CONTENT_GUIDE.md.
 *
 * Quick rules
 * - Dates are "YYYY-MM" strings, for example "2022-09". Leave a date out if unknown.
 * - Optional fields (anything marked `?` in src/types/portfolio.ts) can simply be left out.
 *   The UI hides the matching element. Never use "" or "TBD" as a placeholder.
 * - `published: false` keeps an entry here but hides it on the site. Use it for
 *   anything you have not confirmed.
 * - Text may contain {{experienceYears}} and {{organisationCount}}. They are replaced
 *   with values calculated from the dates below, so they never go out of date.
 * - Story text (whoAmI, careerEvolution) may link to a project with
 *   [[Label|project:<project id>]]. Unpublished targets become plain text.
 * - Adding assets (no code changes needed):
 *     public/certificates/<certification id>.pdf|png|jpg|jpeg|webp   certificate file
 *     public/certificates/<certification id>-thumb.webp|png|jpg      optional thumbnail
 *     public/projects/<project id>.webp|png|jpg                      project screenshot
 *     public/company-logos/<experience id>.svg|png|webp              optional company logo
 *     public/resume/<resume.file>                                    resume PDF
 *   Restart `npm run dev` after adding a file so it is picked up.
 * - This file is also read by vite.config.ts at build time (page title, meta tags,
 *   sitemap). Keep it free of imports other than types.
 */
import type { PortfolioData } from "../types/portfolio.ts";

export const portfolioData: PortfolioData = {
  // ---------------------------------------------------------------------------
  // Personal information
  // ---------------------------------------------------------------------------
  personalInformation: {
    fullName: "Naveen Udayakumar",
    designation: "Senior Software Development Engineer",
    organisation: "Accenture in India",
    location: "Chennai, Tamil Nadu, India",
    email: "naveengautham97@gmail.com",
    phone: "+91 7338982355",
    // Drives "7+ years of experience". Overlapping roles are never added together.
    careerStart: "2019-03",
    currentEmployerStart: "2022-09",
    // File inside /Assets. Swap the file name to change the photo.
    photo: { file: "Naveen_uday.webp", alt: "Portrait of Naveen Udayakumar" },
  },

  // ---------------------------------------------------------------------------
  // Hero copy
  // ---------------------------------------------------------------------------
  professionalSummary: {
    headline: ["Building enterprise applications.", "Exploring the possibilities of AI."],
    intro:
      "With {{experienceYears}}+ years of experience in React and JavaScript, I build enterprise web applications and explore how artificial intelligence can solve everyday problems.",
  },

  // ---------------------------------------------------------------------------
  // "Who am I": first-person story, shown as five chapters (tabs on desktop,
  // an accordion on mobile). One string per paragraph.
  //   {{experienceYears}}            replaced with the calculated years
  //   [[NaviBloom|project:navibloom]] link to a project (plain text if it is not published)
  //   [[Services|section:services]]   link to a page section
  // Do not add family names, photographs, financial amounts or medical details.
  // ---------------------------------------------------------------------------
  whoAmI: {
    heading: ["The person", "behind the code."],
    chapters: [
      {
        id: "journey",
        title: "My Journey",
        paragraphs: [
          "I'm Naveen Udayakumar, a Senior Software Development Engineer at Accenture, based in Chennai, India.",
          "My journey into technology began with an engineering degree from Valliammai Engineering College. In 2019, I started my professional career at Cognizant, where I developed my foundation in JavaScript, React and modern web development.",
          "My journey continued through Tata Consultancy Services and Accenture, giving me opportunities to work on enterprise applications, complex financial workflows and large-scale software development.",
          "Over the past {{experienceYears}} years, I've grown from someone focused on writing code into an engineer who enjoys understanding problems, exploring possibilities and taking ownership of solutions.",
        ],
      },
      {
        id: "how-i-work",
        title: "How I Work",
        paragraphs: [
          "I believe good engineering starts with understanding the problem.",
          "Before implementing a solution, I spend time understanding the existing architecture, business requirements, dependencies and potential impact on users.",
          "I value maintainable code, reusable components, accessibility and collaboration.",
          "Whether I'm developing a new feature, investigating a production issue or reviewing an existing implementation, I aim to leave the application in a better state.",
          "I also incorporate AI-powered development tools into my workflow to explore solutions, understand unfamiliar code and improve the way I approach engineering tasks.",
        ],
      },
      {
        id: "why-ai",
        title: "Why AI",
        paragraphs: [
          "After several years in software development, I became curious about how artificial intelligence could change the way we build and use software.",
          "What started with exploring AI-assisted coding tools gradually developed into an interest in Generative AI, large language models, intelligent agents and workflow automation.",
          "I've been developing my knowledge through professional certifications, hands-on projects, technical workshops and independent experimentation.",
          "My current goal is to combine my front-end engineering experience with AI development to build applications that can understand information, assist users and simplify complex tasks.",
        ],
      },
      {
        id: "building",
        title: "What I'm Building",
        paragraphs: [
          "Some of my best project ideas have come from challenges I've experienced personally.",
          "Becoming a father inspired me to create [[NaviBloom|project:navibloom]], an application designed to help parents organise their child's healthcare records, vaccinations and growth information.",
          "Helping my father understand his pension income, fixed deposits and post office investments led me to develop [[RupeeLeaf|project:rupeeleaf]], an AI-powered income tax planner.",
          "I've also been exploring expense management, invoice extraction, business dashboards and AI agents.",
          "These projects give me an opportunity to take an idea through the entire development journey, from identifying a problem to designing, developing, testing and deploying a solution.",
        ],
      },
      {
        id: "beyond-code",
        title: "Beyond Code",
        paragraphs: [
          "Outside my professional work, I'm a husband, a father and someone who enjoys learning how things work.",
          "Family has become one of my biggest sources of motivation and has influenced several of the applications I build.",
          "I enjoy exploring emerging technologies, learning about business processes and discovering how software can make everyday tasks easier.",
          "I'm particularly interested in helping individuals and small businesses adopt technology through practical websites, applications and automation.",
          "My long-term ambition is to grow as an engineer who can bring together software development, artificial intelligence and real-world business needs.",
        ],
      },
    ],
  },

  // Four principles shown under "Who am I".
  engineeringPhilosophy: {
    heading: "How I approach engineering.",
    principles: [
      { id: "understand", title: "Understand", text: "Understand the business problem before writing code." },
      { id: "simplify", title: "Simplify", text: "Break complex requirements into manageable solutions." },
      { id: "build", title: "Build", text: "Create accessible, maintainable and reusable applications." },
      { id: "improve", title: "Improve", text: "Continuously learn, evaluate and refine the solution." },
    ],
  },

  availability: {
    indicator: "Open to full-time opportunities and freelance projects.",
    openTo: [
      "Full-time AI-related opportunities",
      "Senior front-end engineering opportunities",
      "Suitable freelance projects",
      "AI-powered application development",
      "Business website development",
    ],
  },

  // ---------------------------------------------------------------------------
  // Navigation. Sections with no content are removed automatically.
  // ---------------------------------------------------------------------------
  navigation: {
    primary: [
      { label: "About", sectionId: "about" },
      { label: "Experience", sectionId: "experience" },
      { label: "Work", sectionId: "work" },
      { label: "Projects", sectionId: "projects" },
      { label: "Skills", sectionId: "skills" },
      { label: "Credentials", sectionId: "credentials" },
      { label: "Contact", sectionId: "contact" },
    ],
    more: [
      { label: "Learning", sectionId: "learning" },
      { label: "Achievements", sectionId: "achievements" },
      { label: "Services", sectionId: "services" },
    ],
  },

  // ---------------------------------------------------------------------------
  // Professional experience. Newest first is not required: the list is sorted by
  // start date. The same company appears once, even if LinkedIn shows several
  // overlapping positions (see Cognizant).
  //
  // To add a company, copy an entry and change the values. Omit `end` for a
  // current role. Do not name clients or internal projects.
  // ---------------------------------------------------------------------------
  experience: [
    {
      id: "accenture",
      company: "Accenture in India",
      designation: "Senior Software Development Engineer",
      employmentType: "Full-time",
      start: "2022-09",
      location: "Chennai, Tamil Nadu, India",
      industry: "US Financial Services",
      responsibilities: [
        "Develop and maintain enterprise web applications using React.js and JavaScript.",
        "Contribute to micro-frontend applications supporting complex financial workflows.",
        "Build reusable UI components and integrate REST APIs.",
        "Implement conditional rendering, validation and application state management.",
        "Analyse existing application behaviour and implement enhancements while preserving established workflows.",
        "Resolve application defects and support production stabilisation and hypercare activities.",
        "Improve accessibility using ARIA attributes, keyboard navigation, focus management and axe testing.",
        "Improve unit test coverage and maintain SonarQube quality standards.",
        "Participate in code reviews, merge request management and release validation.",
        "Work with Jenkins pipelines and automated quality checks.",
        "Use Kiro, Amazon Q and GitHub Copilot to support code analysis, debugging and development.",
        "Collaborate with cross-functional Agile teams.",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "REST APIs",
        "Micro-frontends",
        "Git",
        "Jenkins",
        "SonarQube",
        "Cypress",
        "Accessibility",
        "Kiro",
        "Amazon Q",
        "GitHub Copilot",
      ],
    },
    {
      id: "tata-consultancy-services",
      company: "Tata Consultancy Services",
      designation: "React Developer",
      employmentType: "Full-time",
      start: "2021-12",
      end: "2022-09",
      location: "Chennai, Tamil Nadu, India",
      description:
        "Worked as a React Developer, contributing to front-end application development using React.js.",
      technologies: ["React.js"],
    },
    {
      id: "cognizant",
      company: "Cognizant",
      designation: "JavaScript and React Developer",
      employmentType: "Full-time",
      start: "2019-03",
      end: "2021-12",
      location: "Chennai, Tamil Nadu, India",
      description:
        "Started my software development career working with JavaScript, web technologies and React-based application development, with exposure to Redux and Redux Saga.",
      technologies: [
        "JavaScript",
        "React.js",
        "Redux",
        "Redux Saga",
        "HTML",
        "CSS",
        "Git",
        "Node.js",
        "Server Side JavaScript",
      ],
    },
  ],

  experienceSection: {
    heading: ["Professional", "experience."],
    description:
      "{{organisationCount}} organisations and a path from front-end engineering towards AI application development, newest first.",
  },

  // ---------------------------------------------------------------------------
  // Career evolution. Merged with `experience` into ONE timeline: a milestone with
  // `experienceId` shows that company's card underneath. Milestones are sorted by
  // `year` (newest first, "Next" on top); entries with the same year keep this order.
  // Experience entries that no milestone mentions still appear, placed by start year.
  // ---------------------------------------------------------------------------
  careerEvolution: [
    {
      id: "next",
      year: "Next",
      text: "Continuing towards AI application engineering, intelligent agents and workflow automation.",
    },
    {
      id: "independent-apps",
      year: "2026",
      text: "Developed independent applications including [[NaviBloom|project:navibloom]] and [[RupeeLeaf|project:rupeeleaf]].",
    },
    { id: "ai-credentials", year: "2026", text: "Completed AI Generalist and Google ADK credentials." },
    {
      id: "genai-copilot",
      year: "2025",
      text: "Completed Google Generative AI Leader and Microsoft GitHub Copilot certifications.",
    },
    { id: "join-accenture", year: "2022", text: "Joined Accenture.", experienceId: "accenture" },
    {
      id: "join-tcs",
      year: "2021",
      text: "Joined Tata Consultancy Services as a React Developer.",
      experienceId: "tata-consultancy-services",
    },
    {
      id: "start-cognizant",
      year: "2019",
      text: "Started my software development career at Cognizant.",
      experienceId: "cognizant",
    },
    { id: "degree", year: "2018", text: "Completed Bachelor of Engineering." },
  ],

  // ---------------------------------------------------------------------------
  // Enterprise work: areas of contribution. No client names, no screenshots.
  // ---------------------------------------------------------------------------
  enterpriseWork: {
    heading: ["Enterprise work,", "in practice."],
    description:
      "Areas of contribution within enterprise front-end delivery. Client names and project details are kept confidential.",
    items: [
      {
        id: "enterprise-front-end",
        title: "Enterprise Front-End Development",
        description:
          "Developed and enhanced React-based enterprise interfaces supporting complex application workflows, reusable components and API integrations.",
        tags: ["React.js", "JavaScript", "REST APIs", "Reusable Components"],
      },
      {
        id: "financial-workflows",
        title: "Financial Application Workflows",
        description:
          "Contributed to financial services interfaces involving multi-step workflows, conditional business rules, validation and investment-related user interactions.",
        tags: ["Micro-frontends", "Validation", "Conditional Rendering"],
      },
      {
        id: "stabilisation-hypercare",
        title: "Application Stabilisation and Hypercare",
        description:
          "Investigated application defects, analysed existing functionality and worked on resolving issues while preserving established business behaviour.",
        tags: ["Defect Resolution", "Production Support", "Hypercare"],
      },
      {
        id: "accessibility",
        title: "Accessibility and Inclusive Design",
        description:
          "Improved keyboard interactions, focus management, screen reader support, ARIA attributes and accessibility compliance through axe-based validation.",
        tags: ["ARIA", "Keyboard Navigation", "Focus Management", "axe"],
      },
      {
        id: "quality-release",
        title: "Code Quality and Release Engineering",
        description:
          "Worked with unit testing, code coverage, SonarQube, Jenkins, Git workflows and release validation.",
        tags: ["Unit Testing", "SonarQube", "Jenkins", "Git", "Cypress"],
      },
      {
        id: "ai-assisted-development",
        title: "AI-Assisted Development",
        description:
          "Used AI development assistants to understand codebases, analyse existing implementations, investigate defects, explore refactoring opportunities and support test development.",
        tags: ["Kiro", "Amazon Q", "GitHub Copilot"],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Independent projects.
  //
  // To add a project: copy an entry, give it a unique `id`, and (optionally) add
  // `public/projects/<id>.webp` as the screenshot. Use anonymised demo data only.
  //
  // To move a project from prototype to live: change `status` to "live" and add
  // `liveUrl`. Buttons only appear when the matching URL exists.
  //
  // Entries with `published: false` are not on the site. Fill in the confirmed
  // details, then remove that line (or set it to true).
  // ---------------------------------------------------------------------------
  projects: {
    heading: ["Real problems.", "Practical solutions."],
    description:
      "A collection of independent applications, experiments and AI-powered solutions inspired by practical challenges.",
    items: [
      {
        id: "navibloom",
        title: "NaviBloom",
        subtitle: "Baby Healthcare and Growth Tracker",
        categories: ["Healthcare"],
        projectType: "Independent Project",
        status: "live",
        featured: true,
        description:
          "A digital healthcare companion designed to help parents organise their child's healthcare records, vaccinations and growth information in one place.",
        problemSummary: "Managing baby healthcare and vaccination records across multiple sources.",
        problem:
          "Managing vaccination schedules, medical documents and growth records across multiple sources can be challenging for new parents.",
        motivation: "Becoming a father inspired me to build it.",
        solution:
          "Created a centralised application inspired by my personal experience as a father.",
        contribution:
          "Took the idea through the full journey: identifying the problem, then designing, developing, testing and deploying the solution.",
        features: [
          "Baby profile management",
          "Automatic age calculation",
          "Vaccination tracking",
          "Growth monitoring",
          "Interactive charts",
          "Medical document uploads",
          "Healthcare reminders",
        ],
        // Screenshots must use anonymised demo data, never a real child's records.
        screenshotAlt: "NaviBloom dashboard showing anonymised demonstration data",
        liveUrl: "https://navibloom.vercel.app",
      },
      {
        id: "rupeeleaf",
        title: "RupeeLeaf",
        subtitle: "AI-Powered Income Tax Planner",
        categories: ["Finance", "AI Applications"],
        projectType: "Independent Project",
        featured: true,
        description:
          "An AI-powered application designed to simplify income tax planning for Indian individuals and families.",
        problemSummary: "Understanding income tax across multiple sources of income and investments.",
        problem:
          "Calculating income tax across salary, pension income, fixed deposits and post office investment schemes can be difficult for individuals managing multiple income sources.",
        motivation:
          "Helping my father understand his pension income, fixed deposits and post office investments.",
        solution:
          "Created an application that brings income calculations, investment information and AI-assisted research together in one place.",
        contribution:
          "Took the idea through the full journey: identifying the problem, then designing, developing, testing and deploying the solution.",
        features: [
          "Salary income calculations",
          "Pension income calculations",
          "Fixed deposit interest tracking",
          "Post office investment tracking",
          "Multiple income sources",
          "AI-assisted research",
          "Tax slab calculations",
          "Rebate calculations",
          "TDS calculations",
          "Personal AI API configuration",
          "Downloadable PDF reports",
        ],
        aiIntegration: ["AI-assisted research"],
        screenshotAlt: "RupeeLeaf tax planner showing anonymised demonstration figures",
        // Resolved from the LinkedIn short link https://lnkd.in/gpSphSZE
        liveUrl: "https://rupeeleaf-tax.hatchable.site/plan",
      },
      {
        id: "agentic-ai-projects",
        title: "Agentic AI Projects",
        subtitle: "Generative AI and Multi-Agent Experiments",
        categories: ["AI Agents"],
        projectType: "Hands-on Learning Project",
        status: "learning-project",
        featured: true,
        learningObjective: "Exploring collaboration between multiple AI agents.",
        description:
          "A collection of practical Generative AI and Agentic AI experiments exploring collaborative agents, conversational workflows and AI automation.",
        stack: [
          "AutoGen",
          "OpenAI APIs",
          "Multi-agent systems",
          "GroupChat",
          "UserProxyAgent",
          "AssistantAgent",
          "ConversableAgent",
        ],
        aiIntegration: ["OpenAI APIs"],
        repoUrl: "https://github.com/naveengautham/Agentic_AI",
      },

      // --- Unpublished until you confirm status, links and screenshots ---------
      {
        id: "business360",
        published: false,
        title: "Business360",
        categories: ["Business Applications"],
        problemSummary: "Monitoring different business departments from a single dashboard.",
        description:
          "Business dashboard for monitoring sales, operations, marketing, finance, manpower, efficiency and ROI.",
      },
      {
        id: "expense-tracker",
        published: false,
        title: "Expense Tracker",
        categories: ["Business Applications"],
        problemSummary: "Manually entering receipt and invoice details.",
        description:
          "Expense management application supporting receipt processing, invoice extraction, expense categorisation and financial dashboards.",
      },
      {
        // Client name is intentionally not stored here. Add it to `title` only after
        // the client has confirmed that it may be shown publicly.
        id: "energy-systems-website",
        published: false,
        title: "Energy Systems Company Website",
        categories: ["Client Work"],
        projectType: "Client Project",
        description:
          "Commercial business website development project for an energy systems company.",
      },
      {
        id: "insurance-assistant",
        published: false,
        title: "Insurance Assistant",
        categories: ["AI Applications"],
        description:
          "AI-powered assistant for exploring and understanding insurance-related information.",
      },
      {
        id: "baby-feed-tracker",
        published: false,
        title: "Baby Feed Tracker",
        categories: ["Healthcare"],
        projectType: "Independent Project",
        description: "Personal application for tracking feeding activity.",
      },
      {
        id: "google-adk-paint-agent",
        published: false,
        title: "Google ADK Paint Agent",
        categories: ["AI Agents", "Experiments"],
        description:
          "Practical agent development exercise using Google ADK and Vertex AI Search.",
        stack: ["Google ADK", "Vertex AI Search"],
      },
      {
        id: "bigquery-ai-agent",
        published: false,
        title: "BigQuery AI Agent",
        categories: ["AI Agents", "Experiments"],
        description:
          "Hands-on learning exercise involving BigQuery, AI agents and evaluation workflows.",
        stack: ["BigQuery"],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Certifications and credentials (externally issued only).
  //
  // To add one: copy an entry, give it a unique `id`, and add the file
  // `public/certificates/<id>.pdf` (or png/jpg/jpeg/webp). No code changes.
  // Leave out `expires`, `credentialId`, `issued` or `verifyUrl` when not available.
  // `featured: true` entries are shown first and in the initial collapsed view.
  // `type` must be accurate: only real certifications use "professional-certification".
  // ---------------------------------------------------------------------------
  certifications: {
    heading: ["Continuous learning.", "Practical application."],
    description:
      "Professional certifications, technical credentials and hands-on learning across software engineering, Generative AI and intelligent automation.",
    items: [
      {
        id: "google-antigravity",
        title: "Accelerate Development with Antigravity",
        issuer: "Google",
        category: "AI Development Tools",
        type: "skill-badge",
        issued: "2026-12",
        credentialId: "30044674",
        featured: true,
        verifyUrl:
          "https://partner.skills.google/public_profiles/00082061-8fe6-423f-bae5-b1423e44114f/badges/30044674",
      },
      {
        id: "google-adk",
        title: "Deploy an Agent with Agent Development Kit (ADK)",
        issuer: "Google",
        category: "Agentic AI",
        type: "skill-badge",
        issued: "2026-12",
        expires: "2031-10",
        featured: true,
        verifyUrl:
          "https://www.credly.com/badges/977d264e-09b8-40a9-83cb-611173752f3d/linked_in_profile",
      },
      {
        id: "ai-generalist",
        title: "AI Generalist",
        issuer: "House Of Edtech",
        category: "Generative AI",
        type: "course-completion",
        issued: "2026-08",
        credentialId: "cb9291f2-77ab-4752-b216-f7035b845792",
        featured: true,
        verifyUrl: "https://app.aicareeraccelerator.in/certificate/1DnXoNSs3UMwKSP",
      },
      {
        id: "be10x-ai-tools-workshop",
        title: "AI Tools Workshop",
        issuer: "Be10x",
        category: "AI Development Tools",
        type: "workshop",
        // Issue date is not available, so none is shown.
        verifyUrl: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971592621",
      },
      {
        id: "github-copilot",
        title: "GitHub Copilot",
        issuer: "Microsoft",
        category: "AI Development Tools",
        type: "professional-certification",
        issued: "2025-09",
        expires: "2027-09",
        credentialId: "90EAE6C1AAFD6C4F",
        featured: true,
        verifyUrl:
          "https://learn.microsoft.com/api/credentials/share/en-us/UdayakumarNaveen-1388/90EAE6C1AAFD6C4F?sharingId",
      },
      {
        id: "intro-github-copilot",
        title: "Introduction to GitHub Copilot",
        issuer: "Microsoft",
        category: "AI Development Tools",
        type: "course-completion",
        issued: "2025-08",
        credentialId: "UFT9IZ3C3V82",
        verifyUrl: "https://www.coursera.org/account/accomplishments/verify/UFT9IZ3C3V82",
      },
      {
        id: "google-generative-ai-leader",
        title: "Generative AI Leader Certification",
        issuer: "Google",
        category: "Generative AI",
        type: "professional-certification",
        issued: "2025-07",
        expires: "2028-07",
        credentialId: "f676cfb278144903a02cf53a09e3ea77",
        featured: true,
        verifyUrl:
          "https://www.credly.com/badges/f5bba861-c446-4aca-bffe-273b7f676f7e/linked_in_profile",
      },
      {
        id: "gen-ai-beyond-the-chatbot",
        title: "Gen AI: Beyond the Chatbot",
        issuer: "Google",
        category: "Generative AI",
        type: "skill-badge",
        issued: "2025-07",
        credentialId: "16802335",
        verifyUrl:
          "https://partner.cloudskillsboost.google/public_profiles/00082061-8fe6-423f-bae5-b1423e44114f/badges/16802335",
      },
      {
        id: "gen-ai-foundational-concepts",
        title: "Gen AI: Unlock Foundational Concepts",
        issuer: "Google",
        category: "Generative AI",
        type: "skill-badge",
        issued: "2025-07",
        credentialId: "16803789",
        verifyUrl:
          "https://partner.cloudskillsboost.google/public_profiles/00082061-8fe6-423f-bae5-b1423e44114f/badges/16803789",
      },
      {
        id: "gen-ai-navigate-the-landscape",
        title: "Gen AI: Navigate the Landscape",
        issuer: "Google",
        category: "Generative AI",
        type: "skill-badge",
        issued: "2025-07",
        credentialId: "16804905",
        verifyUrl:
          "https://partner.cloudskillsboost.google/public_profiles/00082061-8fe6-423f-bae5-b1423e44114f/badges/16804905",
      },
      {
        id: "gen-ai-apps",
        title: "Gen AI-Apps",
        issuer: "Google",
        category: "Generative AI",
        type: "skill-badge",
        issued: "2025-07",
        expires: "2035-01",
        credentialId: "16818371",
        verifyUrl:
          "https://partner.cloudskillsboost.google/public_profiles/00082061-8fe6-423f-bae5-b1423e44114f/badges/16818371",
      },
      {
        id: "gen-ai-agents",
        title: "Gen AI-Agents",
        issuer: "Google",
        category: "Agentic AI",
        type: "skill-badge",
        issued: "2025-07",
        expires: "2035-01",
        credentialId: "16867364",
        verifyUrl:
          "https://partner.cloudskillsboost.google/public_profiles/00082061-8fe6-423f-bae5-b1423e44114f/badges/16867364",
      },
      {
        id: "ibm-generative-ai",
        title: "Generative AI: Introduction and Applications",
        issuer: "IBM",
        category: "Generative AI",
        type: "course-completion",
        issued: "2025-05",
        credentialId: "LKEX9YS9UG1Z",
        featured: true,
        verifyUrl: "https://www.coursera.org/account/accomplishments/verify/LKEX9YS9UG1Z",
      },
      {
        id: "thriving-together",
        title: "Thriving Together",
        issuer: "Thrive Global",
        category: "Professional Development",
        type: "professional-learning",
        // Programme page only. It is not proof of the individual credential.
        programmeUrl: "https://thriveglobal.com/products/learn-programs",
      },
      {
        id: "skillsoft-reactjs-ui",
        title: "FSD Front-End Development: UI Development with ReactJS",
        issuer: "Skillsoft",
        category: "Front-End Development",
        type: "course-completion",
        issued: "2022-10",
        credentialId: "60009445",
        verifyUrl:
          "https://skillsoft.digitalbadges.skillsoft.com/5636a1e7-a411-44e0-8678-c55b26ed14ef",
      },
      {
        id: "cutshort-certified",
        title: "Cutshort Certified",
        issuer: "Cutshort",
        category: "Professional Development",
        type: "professional-learning",
        issued: "2021-08",
        // No public verification URL exists, so no Verify button is shown.
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Technical skills. `level` is one of:
  //   "professional"  used in professional roles
  //   "hands-on"      used in projects or labs, not in a paid role
  //   "learning"      currently learning
  //   "foundational"  working knowledge
  // Leave `level` out when there is not enough evidence. A course or certificate
  // alone does not justify "professional".
  // ---------------------------------------------------------------------------
  technicalSkills: {
    heading: ["Craft, by", "discipline."],
    description:
      "Skills grouped by area and labelled by how I have used them: in professional roles, in hands-on projects, or as current learning.",
    groups: [
      {
        id: "front-end",
        title: "Front-End Development",
        skills: [
          { name: "React.js", level: "professional" },
          { name: "JavaScript ES6+", level: "professional" },
          { name: "HTML5", level: "professional" },
          { name: "CSS3", level: "professional" },
          { name: "JSX", level: "professional" },
          { name: "Redux", level: "professional" },
          { name: "Redux Saga", level: "professional" },
          { name: "Responsive Web Design", level: "professional" },
          { name: "Reusable Components", level: "professional" },
          { name: "Micro-frontends", level: "professional" },
          { name: "REST API Integration", level: "professional" },
        ],
      },
      {
        id: "development-technologies",
        title: "Development Technologies",
        skills: [
          { name: "Node.js", level: "professional" },
          { name: "Server Side JavaScript", level: "professional" },
          { name: "Git", level: "professional" },
          { name: "GitHub", level: "hands-on" },
          { name: "Webpack" },
          { name: "WinSCP" },
        ],
      },
      {
        id: "testing-quality",
        title: "Testing and Quality",
        skills: [
          { name: "Unit Testing", level: "professional" },
          { name: "Regression Testing", level: "professional" },
          { name: "Cypress", level: "professional" },
          { name: "SonarQube", level: "professional" },
          { name: "Code Coverage", level: "professional" },
          { name: "Code Reviews", level: "professional" },
          { name: "Accessibility Testing", level: "professional" },
          { name: "axe", level: "professional" },
          { name: "ARIA", level: "professional" },
          { name: "WCAG", level: "professional" },
        ],
      },
      {
        id: "devops-delivery",
        title: "DevOps and Delivery",
        skills: [
          { name: "Jenkins", level: "professional" },
          { name: "CI/CD", level: "professional" },
          { name: "Git Workflows", level: "professional" },
          { name: "Release Management" },
          { name: "Vercel", level: "hands-on" },
          { name: "Agile", level: "professional" },
          { name: "Scrum" },
          { name: "Jira", level: "professional" },
        ],
      },
      {
        id: "generative-ai",
        title: "Generative AI",
        skills: [
          { name: "Generative AI", level: "hands-on" },
          { name: "Large Language Models", level: "hands-on" },
          { name: "Prompt Engineering", level: "hands-on" },
          { name: "AI-Assisted Development", level: "professional" },
          { name: "AI Workflow Automation", level: "learning" },
        ],
      },
      {
        id: "ai-agents",
        title: "AI Development and Agents",
        skills: [
          { name: "Google Agent Development Kit", level: "hands-on" },
          { name: "AutoGen", level: "hands-on" },
          { name: "Multi-Agent Systems", level: "hands-on" },
          { name: "OpenAI APIs", level: "hands-on" },
          { name: "Gemini" },
          { name: "Google AI Studio" },
          { name: "Vertex AI Search", level: "hands-on" },
          { name: "AI Agent Evaluation", level: "hands-on" },
        ],
      },
      {
        id: "ai-tools",
        title: "AI Development Tools",
        skills: [
          { name: "Kiro", level: "professional" },
          { name: "Amazon Q", level: "professional" },
          { name: "GitHub Copilot", level: "professional" },
          { name: "Claude" },
          { name: "ChatGPT" },
        ],
      },
      {
        id: "learning",
        title: "Currently Learning and Exploring",
        skills: [
          { name: "Python", level: "learning" },
          { name: "Agentic AI", level: "learning" },
          { name: "Retrieval-Augmented Generation", level: "learning" },
          { name: "Model Context Protocol", level: "learning" },
          { name: "LangChain", level: "learning" },
          { name: "LangGraph", level: "learning" },
          { name: "Google Cloud", level: "learning" },
          { name: "AI Application Architecture", level: "learning" },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Learning journey. Only use status "completed" when evidence exists (a
  // certificate or similar). Leave `status` out when unsure.
  // ---------------------------------------------------------------------------
  learningJourney: {
    heading: ["Learning beyond", "the framework."],
    description:
      "My experience in enterprise development has encouraged me to explore how AI can support software engineering, automation and application development. I am building practical knowledge through certifications, hands-on labs and independent projects.",
    exploring: {
      heading: "Currently exploring.",
      note: "These are learning and exploration areas, not claims of professional proficiency.",
      items: [
        { title: "Google ADK", description: "AI agent development" },
        { title: "Model Context Protocol", description: "Connecting AI applications with external tools" },
        { title: "Retrieval-Augmented Generation", description: "Knowledge-based AI applications" },
        { title: "LangGraph", description: "Agent workflow orchestration" },
        { title: "Python", description: "AI application development" },
        { title: "Kiro", description: "AI-assisted software engineering" },
        { title: "CRM and ERP", description: "Business application development" },
      ],
    },
    focusAreas: [
      { title: "Generative AI", status: "hands-on-practice" },
      { title: "Large Language Models", status: "hands-on-practice" },
      { title: "Prompt Engineering", status: "hands-on-practice" },
      { title: "Agentic AI", status: "hands-on-practice" },
      { title: "Google Agent Development Kit", status: "hands-on-practice" },
      { title: "Multi-Agent Systems", status: "hands-on-practice" },
      { title: "AI-Assisted Development", status: "hands-on-practice" },
      { title: "AI Agent Evaluation", status: "hands-on-practice" },
      { title: "Model Context Protocol", status: "currently-learning" },
      { title: "Retrieval-Augmented Generation", status: "currently-learning" },
      { title: "Python", status: "currently-learning" },
      { title: "Google Cloud AI Services", status: "currently-learning" },
      { title: "AI Workflow Automation", status: "exploring" },
    ],
    activities: [
      // Status left out: only the Be10x AI Tools Workshop is evidenced (see Credentials).
      { title: "Be10x AI Mastery Programme" },
      { title: "Google ADK hands-on labs", status: "hands-on-practice" },
      { title: "Vertex AI Search exercises", status: "hands-on-practice" },
      { title: "BigQuery AI agent evaluation exercises", status: "hands-on-practice" },
      { title: "Kiro Enterprise exploration", status: "exploring" },
      { title: "AI-assisted software engineering", status: "hands-on-practice" },
      { title: "Practical AI application development", status: "hands-on-practice" },
    ],
  },

  // ---------------------------------------------------------------------------
  // Achievements. Items with `kind: "assessment"` are counted in the About
  // statistics. Internal recognition stays unpublished until public disclosure is
  // confirmed. Do not add metrics or awards that cannot be verified.
  // ---------------------------------------------------------------------------
  achievements: {
    heading: ["Ownership,", "impact, and growth."],
    description:
      "Continued to deliver value through strong accountability, team collaboration, and a committed focus on quality, learning, and stability across enterprise product work.",
    items: [
      { id: "years", kind: "career", text: "{{experienceYears}}+ years of software development experience" },
      { id: "organisations", kind: "career", text: "Professional experience across {{organisationCount}} IT organisations" },
      { id: "linkedin-react", kind: "assessment", text: "LinkedIn React.js Skill Assessment passed" },
      { id: "linkedin-javascript", kind: "assessment", text: "LinkedIn JavaScript Skill Assessment passed" },
      { id: "genai-leader", kind: "credential", text: "Google Generative AI Leader Certification" },
      { id: "github-copilot", kind: "credential", text: "Microsoft GitHub Copilot Certification" },
      { id: "ai-generalist", kind: "credential", text: "AI Generalist certification" },
      { id: "ai-applications", kind: "career", text: "Practical AI application development" },
      { id: "enterprise-delivery", kind: "career", text: "Enterprise application delivery and release support" },
      { id: "accessibility-quality", kind: "career", text: "Contributions to accessibility and code quality" },
      { id: "independent-apps", kind: "career", text: "Independent application development" },

      // Internal items. Publish only if your employer allows public disclosure.
      { id: "llm-p3-plus", kind: "internal", published: false, text: "LLM P3+ internal proficiency achievement" },
      { id: "internal-recognition", kind: "internal", published: false, text: "Recognised internally for ownership, dependability and timely delivery" },
      { id: "internal-security", kind: "internal", published: false, text: "Internal security compliance achievement (Secure Behavior Score Elite)" },
    ],
  },

  education: [
    {
      institution: "Valliammai Engineering College",
      degree: "Bachelor of Engineering (BE)",
      specialisation: "Electrical, Electronics and Communications Engineering",
      startYear: 2014,
      endYear: 2018,
    },
  ],

  // ---------------------------------------------------------------------------
  // Social links. Add an entry to show another link in the contact section,
  // footer and structured data.
  // ---------------------------------------------------------------------------
  socialLinks: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/naveen-udayakumar-051b32184/",
      kind: "linkedin",
    },
    { label: "GitHub", url: "https://github.com/naveengautham", kind: "github" },
  ],

  services: {
    heading: ["How I can", "help."],
    ctaLabel: "Discuss Your Project",
    items: [
      {
        id: "business-websites",
        title: "Business Website Development",
        description:
          "Responsive business websites designed around the organisation's services, customers and business goals.",
      },
      {
        id: "react-applications",
        title: "React Application Development",
        description: "Custom front-end applications and reusable user interfaces.",
      },
      {
        id: "business-dashboards",
        title: "Business Dashboards",
        description:
          "Interactive dashboards for monitoring business operations, sales, expenses and performance.",
      },
      {
        id: "ai-applications",
        title: "AI-Powered Applications",
        description:
          "Applications integrating supported AI services for practical business use cases.",
      },
      {
        id: "workflow-automation",
        title: "Workflow Automation",
        description:
          "Exploring and implementing automation for suitable repetitive business processes.",
      },
      {
        id: "website-enhancement",
        title: "Website Enhancement",
        description:
          "Improvements to existing websites covering usability, responsiveness, accessibility and maintainability.",
      },
    ],
  },

  // Two cards shown before the contact section. An action is hidden when its target
  // is not available (no resume file, section not shown, ...). "discuss" scrolls to the
  // contact form and preselects `enquiryType` when that option exists in `contact.enquiryTypes`.
  visitorCards: [
    {
      id: "hiring",
      heading: "Looking for an engineer?",
      description:
        "Explore my professional experience, technical expertise and the applications I've built.",
      actions: [
        { label: "View Experience", kind: "section", sectionId: "experience", primary: true },
        { label: "View Certifications", kind: "section", sectionId: "credentials" },
        { label: "Download Resume", kind: "resume" },
      ],
    },
    {
      id: "projects",
      heading: "Have a project in mind?",
      description:
        "Let's explore how a website, application or AI-powered solution could support your business.",
      actions: [
        { label: "Explore My Projects", kind: "section", sectionId: "projects" },
        { label: "View Services", kind: "section", sectionId: "services" },
        {
          label: "Discuss a Project",
          kind: "discuss",
          enquiryType: "Freelance Website Development",
          primary: true,
        },
      ],
    },
  ],

  contact: {
    heading: ["Let's build", "something useful."],
    intro:
      "I am open to full-time engineering opportunities, AI-related roles, freelance development projects and technical collaborations.",
    enquiryTypes: [
      "Full-time Opportunity",
      "Freelance Website Development",
      "React Application Development",
      "AI Application Development",
      "Business Dashboard",
      "Technical Collaboration",
      "Other",
    ],
  },

  // The Download Resume buttons stay hidden until this file exists.
  resume: { file: "Naveen-Udayakumar-Resume.pdf" },

  // Used for the page title, meta tags, Open Graph, sitemap and structured data.
  // `siteUrl` is the current Vercel address. Change it if you add a custom domain.
  seoMetadata: {
    title:
      "Naveen Udayakumar | Senior Software Development Engineer | React & AI Applications",
    description:
      "Senior Software Development Engineer with {{experienceYears}}+ years of React and JavaScript experience, exploring Generative AI, Agentic AI and practical application development.",
    siteUrl: "https://naveenportfolio-sandy.vercel.app",
    locale: "en_IN",
  },
};
