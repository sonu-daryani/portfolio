import type { Profile } from '../types/profile'

export const profile: Profile = {
  name: 'Sonu Daryani',
  title: 'Senior Software Engineer – Full Stack',
  tagline:
    'Full stack engineer building AI-powered SaaS and enterprise workflows with Next.js, NestJS, Python, and Azure',
  image: '/profile.jpeg',
  email: 'sonudaryani135@gmail.com',
  phone: '+91 8178323382',
  location: 'Delhi, India',
  about: `Senior Software Engineer – Full Stack with around 3 years of experience building AI-powered SaaS platforms, enterprise workflows, and web applications with React, Next.js, TypeScript, Node.js, NestJS, Python, and Microsoft Azure. Currently at AINELABS AI working on enterprise projects for Zenon — including AI-agent workflows for EisnerAmper's financial statement review and investment price testing, built with Microsoft Foundry Agent and Azure Container Apps. Previously led frontend architecture for IntalentAI's AI recruitment platform and Sanya AI screening product. I build and orchestrate the product and agent layers around AI; I'm not an ML researcher, and I'm still levelling up in GenAI, system design, and cloud.`,
  availability: {
    baseLocation: 'Delhi NCR',
    localModes: ['Onsite', 'Hybrid', 'Remote'],
    remoteOnlyElsewhere: true,
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/sonu-daryani-248a18202/',
    github: 'https://github.com/sonu-daryani',
    intalent: 'https://intalent.ai/',
    unlocklife: 'https://www.unlocklife.today/',
    winity: 'https://winity.life',
  },
  skills: {
    languages: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
    frameworks: [
      'React',
      'Next.js',
      'Redux',
      'Tailwind CSS',
      'MUI',
      'Angular',
      'React Native',
    ],
    backend: [
      'NestJS',
      'Node.js',
      'GraphQL',
      'REST APIs',
      'JWT Auth',
      'PostgreSQL',
      'MongoDB',
      'Prisma ORM',
    ],
    ai: [
      'Microsoft Foundry Agent',
      'AI-agent orchestration',
      'Claude',
      'Document parsing',
      'Validation workflows',
      'Semantic analysis',
    ],
    cloud: [
      'Azure Container Apps',
      'Azure (AKS, Functions, Blob Storage, Queue, Communication Services)',
      'Microsoft Graph',
      'AWS (ECS, ElastiCache, EC2)',
      'Temporal',
    ],
    tools: [
      'Jest',
      'React Testing Library',
      'Webpack',
      'Babel',
      'Figma',
      'Git',
      'GitHub',
      'VS Code',
      'Cursor',
      'Claude',
    ],
  },
  experience: [
    {
      role: 'Senior Software Engineer – Full Stack',
      company: 'AINELABS AI',
      period: "Jun '26 – Present",
      location: 'Client: Zenon',
      points: [
        'Working on enterprise projects for Zenon, including EisnerAmper and DoForms.',
        'Building full-stack application capabilities and integrating frontend experiences with backend services.',
        'Using AI-assisted development tools, including Claude, across AINELABS AI projects to accelerate development and improve engineering productivity.',
        'Contributing to AI-powered enterprise workflows using Microsoft Foundry Agent and Azure-based infrastructure.',
      ],
    },
    {
      role: 'Senior Software Engineer (Frontend Lead)',
      company: 'IntalentAI',
      period: "Jan '26 – Feb '26",
      location: 'Remote',
      website: 'https://intalent.ai/',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fintalent.ai%2F?w=1200',
      points: [
        'Led frontend architecture for an AI-powered recruitment platform built on Next.js, including the Sanya AI product.',
        'Built resume parsing, validation pipelines, and scheduling workflows with Temporal.',
        'Collaborated with the Python ML team to integrate candidate-matching models into hiring workflows.',
        'Designed secure multi-tenant frontend experiences with RBAC and JWT auth, integrating Azure Functions, Storage, Queue, Azure Communication Services, and Microsoft Graph.',
      ],
    },
    {
      role: 'Software Engineer – Full Stack',
      company: 'Crownstack Technologies Pvt. Ltd.',
      period: "Feb '24 – Jan '26",
      location: 'Onsite',
      website: 'https://crownstack.com/',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fcrownstack.com%2F?w=1200',
      points: [
        'Developed Next.js applications integrated with NestJS microservices.',
        'Created complex UI systems, including faceted search and scheduling modules.',
        'Integrated Microsoft Graph APIs and Azure services for authentication and data synchronization.',
        'Improved development velocity using AI-assisted coding tools.',
        'Collaborated across product, design, and QA on IntalentAI, UnlockLife, LX Medical, and Quicklabs.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Deepneura Technologies LLP',
      period: "Jan '23 – Feb '24",
      location: 'Remote',
      website: 'https://deepneura.com/',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fdeepneura.com%2F?w=1200',
      points: [
        'Developed React and Angular UI for AI-driven internal platforms.',
        'Integrated APIs and backend services for secure data handling.',
        'Delivered high-quality UI aligned with the in-house product design system.',
      ],
    },
  ],
  projects: [
    {
      name: 'EisnerAmper – FSR AI Agents',
      description:
        'Financial Statement Review AI agents — document parsing, figure validation, and semantic analysis orchestrated with Microsoft Foundry Agent on Azure Container Apps.',
      detailedDescription:
        'FSR (Financial Statement Review) is an AI-agent solution for EisnerAmper, delivered through the Zenon client engagement at AINELABS AI. The agents automate financial statement review workflows. I helped design the agent-based workflow, which covers document parsing, figure validation, and semantic analysis, and I contribute to the Python backend-for-frontend and the agent orchestration running on Azure Container Apps, with a Vite frontend.',
      tech: ['Microsoft Foundry Agent', 'Python', 'Azure Container Apps', 'Vite', 'Azure'],
      link: 'https://www.eisneramper.com/',
      date: 'Jun 2026',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.eisneramper.com%2F?w=1200',
    },
    {
      name: 'EisnerAmper – IPT AI Agents',
      description:
        'Investment Price Testing AI agents — Foundry Agent orchestration that coordinates analysis and validation steps within an Azure-based architecture.',
      detailedDescription:
        'IPT (Investment Price Testing) is an AI-agent solution for EisnerAmper, delivered through the Zenon client engagement at AINELABS AI. I build AI-agent workflows that automate investment price testing and related review activities, using Microsoft Foundry Agent orchestration to coordinate analysis and validation steps in Python services on Azure Container Apps.',
      tech: ['Microsoft Foundry Agent', 'Python', 'Azure Container Apps', 'Azure'],
      link: 'https://www.eisneramper.com/',
      date: 'Jun 2026',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.eisneramper.com%2F?w=1200',
    },
    {
      name: 'Zenon – DoForms',
      description:
        'Enterprise application work on DoForms as part of the Zenon client engagement — full-stack development with Next.js, React, and TypeScript.',
      detailedDescription:
        'DoForms is an enterprise application I work on through the Zenon client engagement at AINELABS AI. My contributions are full-stack application development with Next.js, React, TypeScript, and API integrations.',
      tech: ['Next.js', 'React', 'TypeScript', 'APIs'],
      link: 'https://www.doforms.com/',
      date: 'Jun 2026',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.doforms.com%2F?w=1200',
    },
    {
      name: 'Sanya AI (within IntalentAI)',
      description:
        'Standalone AI screening & interview product inside the IntalentAI hiring platform. Owns parsing, validation, and scheduling on Temporal with custom video review on Azure.',
      detailedDescription:
        'Sanya AI is the AI screening and interview product built into the IntalentAI hiring platform. I led the frontend for it: a multi-tenant Next.js app where recruiters configure screening flows, candidates take async video interviews, and reviewers go through a custom HLS player. I implemented interview video capture, storage on Azure, HLS streaming, and the review player. Parsing, validation, and scheduling are orchestrated with Temporal, and candidate-matching ML models from the Python team are integrated into the interview flow.',
      tech: ['Next.js', 'TypeScript', 'Python', 'Temporal', 'PostgreSQL', 'Azure'],
      link: 'https://intalent.ai/',
      date: 'Jan 2026',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fintalent.ai%2F?w=1200',
    },
    {
      name: 'IntalentAI',
      description:
        'Multi-tenant Next.js recruitment platform — RBAC, faceted JSONB search, scheduling, dynamic pricing, and Azure Queue / Microsoft Graph integrations.',
      detailedDescription:
        'IntalentAI is the broader hiring platform Sanya AI sits inside. I led frontend architecture for it — multi-tenant Next.js with strict RBAC, JWT auth, and pixel-perfect UI for recruiter and candidate flows. The work covers faceted search over PostgreSQL JSONB, scheduling and dynamic pricing modules, and integrations with Azure Functions, Queue, and Microsoft Graph to keep automation pipelines and calendars in sync.',
      tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Azure'],
      link: 'https://intalent.ai/',
      date: 'Jun 2025',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fintalent.ai%2F?w=1200',
    },
    {
      name: 'Winity.life',
      description:
        'Blockchain wallet platform — multi-chain transactions, KYC (Sumsub), payments (Reap), and AWS ECS / ElastiCache / EC2 backing the wallet APIs.',
      detailedDescription:
        'Winity.life is a fintech and blockchain platform where I worked on wallet APIs and multi-chain transaction flows across Ethereum, Solana, Tron, and Polygon. Sumsub handles KYC, Reap handles payments, and AWS ECS / ElastiCache / EC2 keeps the wallet services scalable and secure. I contributed to backend APIs in NestJS plus React and React Native admin/client surfaces for wallet lifecycle and transaction visibility.',
      tech: ['NestJS', 'React', 'React Native', 'Zustand', 'Blockchain', 'AWS'],
      link: 'https://winity.life',
      date: 'Sep 2025',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwinity.life%2F?w=1200',
    },
    {
      name: 'UnlockLife',
      description:
        'Scheduling-heavy event and community platform — calendar workflows, registration pipelines, Redux-driven state, MUI + Tailwind UI system.',
      detailedDescription:
        'UnlockLife is a community-driven events platform where I built scheduling-heavy event workflows and reusable UI components with real-time API integrations. The state model leans on Redux for predictable session/registration flows, and MUI + Tailwind drive a consistent, responsive component library across desktop and mobile.',
      tech: ['Next.js', 'TypeScript', 'Redux', 'MUI', 'Tailwind CSS'],
      link: 'https://www.unlocklife.today/',
      date: 'Mar 2024',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.unlocklife.today%2F?w=1200',
    },
    {
      name: 'LX Medical',
      description:
        'Healthcare web platform with responsive interfaces, structured data workflows, and reliable form/table interactions for clinical operations.',
      detailedDescription:
        'LX Medical is a healthcare-oriented product where I focused on responsive, patient-friendly interfaces and robust internal workflows for data-heavy operations. Modular components, optimized form and table interactions, and dependable API-driven states for day-to-day clinical/business operations were the priorities.',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      link: 'https://lx-medical.com/',
      date: 'Mar 2024',
      previewImage: 'https://s.wordpress.com/mshots/v1/https%3A%2F%2Flx-medical.com%2F?w=1200',
    },
    {
      name: 'Wearo Ecommerce',
      description:
        'Side project — modern Next.js storefront with product browsing, mobile-first responsive UI, and a streamlined buyer journey.',
      detailedDescription:
        'Wearo Ecommerce is a personal side project focused on a modern Next.js storefront. I built the core buyer journey from product discovery through checkout-ready flows with mobile-first responsiveness, fast page rendering, and a clean filtering/browsing experience. Reusable UI blocks keep catalog updates and branding consistent.',
      tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
      link: 'https://wearo-ecommerce.vercel.app',
      date: 'Apr 2026',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwearo-ecommerce.vercel.app%2F?w=1200',
    },
    {
      name: 'StreamFlix',
      description:
        'Next.js streaming-style demo — browse titles, responsive catalog UI, and playback via the open-source hls-react-player package.',
      detailedDescription:
        'StreamFlix is a portfolio streaming platform built with Next.js: catalog browsing, responsive grids and detail surfaces, and playback-oriented layouts inspired by mainstream OTT apps. Video playback uses hls-react-player (MP4, HLS, DASH) with a StreamFlix-style control layer. Deployed on Vercel; focused on performance, accessible navigation, and a cohesive dark UI for video-heavy experiences.',
      tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'hls-react-player'],
      link: 'https://streamflix-nu-nine.vercel.app/',
      date: 'May 2026',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fstreamflix-nu-nine.vercel.app%2F?w=1200',
    },
    {
      name: 'hls-react-player (npm)',
      description:
        'Open-source React video player on npm — live demo, installation guide, and docs on Netlify; MP4, HLS, and DASH with StreamFlix-style controls.',
      detailedDescription:
        'Published npm package hls-react-player: a reusable StreamPlayer component for MP4, HLS (m3u8), and DASH (MPD), with auto-detection via hls.js and dash.js, custom controls, resolution/audio/subtitle selection for HLS, embed mode, optional WebVTT scrub thumbnails, and TypeScript types. Interactive demo and installation guide: quiet-maamoul-ca11c6.netlify.app (#player). Registry: npmjs.com/package/hls-react-player. Source: github.com/sonu-daryani/react-stream-player. Powers the StreamFlix demo.',
      tech: ['React', 'TypeScript', 'hls.js', 'DASH', 'npm'],
      link: 'https://quiet-maamoul-ca11c6.netlify.app/#player',
      date: 'May 2026',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fquiet-maamoul-ca11c6.netlify.app%2F?w=1200',
    },
    {
      name: 'TrackCryptoPro',
      description:
        'Live cryptocurrency prices and watchlist — responsive React app for tracking coins and saving favorites.',
      detailedDescription:
        'TrackCryptoPro is a portfolio crypto dashboard: live cryptocurrency prices, a watchlist for tracked assets, and a responsive UI tuned for quick scanning on desktop and mobile. Deployed on Vercel for fast loads and global CDN delivery.',
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      link: 'https://crypto-tracking-react-app.vercel.app/',
      date: 'May 2026',
      previewImage:
        'https://s.wordpress.com/mshots/v1/https%3A%2F%2Fcrypto-tracking-react-app.vercel.app%2F?w=1200',
    },
  ],
  achievements: [
    'Published npm library hls-react-player (React HLS/DASH/MP4 player, ~1K weekly downloads)',
    'Rockstar Rookie Award – Crownstack (2025)',
    'Best Content Award – Crownstack (2025)',
    'Project Hero Award – Crownstack (2025)',
    '500+ DSA problems solved (LeetCode, GfG)',
    'Secretary – Forum of Chemical Engineering, BIET Jhansi',
    'Head of Design – Drone Learners Club',
    'Winner – Techzion, BIET Jhansi',
  ],
  education: {
    degree: 'B.Tech – Chemical Engineering',
    institute: 'Bundelkhand Institute of Engineering and Technology, Jhansi',
    period: 'Jul 2018 – May 2022',
  },
  certification: 'Full Stack Web Development Course – AccioJob (Sep 2022 – Jan 2023)',
  learning: [
    {
      area: 'Generative AI',
      detail: 'Agent orchestration, RAG, prompt design, evals — going deeper on production AI-agent workflows beyond day-to-day Foundry Agent work.',
    },
    {
      area: 'System Design',
      detail: 'Scalable multi-tenant SaaS, queue-driven workflows, data modeling for high-throughput product surfaces.',
    },
    {
      area: 'Cloud Platforms',
      detail: 'Going deeper on Azure (AKS, Functions, Queue) and AWS (ECS, ElastiCache) beyond day-to-day usage.',
    },
  ],
}
