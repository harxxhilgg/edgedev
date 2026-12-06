import React from "react";

type SocialItem = {
  github: string;
  linkedin: string;
  email: string;
  twitter: string;
  instagram: string;
  linktree: string;
  steam: string;
  ytmusic: string;
};

export const socials: SocialItem = {
  github: "https://github.com/harxxhilgg/",
  linkedin: "https://www.linkedin.com/in/harxxhilgg/",
  email: "harshilp046@gmail.com",
  twitter: "https://x.com/batterydefuser",
  instagram: "https://www.instagram.com/harshildrowns/",
  linktree: "https://linktr.ee/harxxhil.gg",
  steam: "https://steamcommunity.com/id/harxxhilgg/",
  ytmusic: "https://music.youtube.com/@harshilsdeath",
};

export type TechItem = {
  tech: string;
  techDescription?: string;
  url: string;
  icon: string;
};

export const techData: TechItem[] = [
  {
    tech: "TypeScript",
    url: "https://www.typescriptlang.org/",
    icon: "/typescript-icon.svg",
  },
  {
    tech: "JavaScript",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: "/javascript-icon.svg",
  },
  {
    tech: "React",
    url: "https://react.dev/",
    icon: "/react.svg",
  },
  {
    tech: "Next.js",
    url: "https://nextjs.org/",
    icon: "/nextjs-icon.svg",
  },
  {
    tech: "React Native",
    url: "https://reactnative.dev/",
    icon: "/react.svg",
  },
  {
    tech: "npm",
    url: "https://npmjs.com/",
    icon: "/npm-icon.svg",
  },
  {
    tech: "Node.js",
    url: "https://nodejs.org/",
    icon: "/nodejs-icon.svg",
  },
  {
    tech: "PostgreSQL",
    url: "https://www.postgresql.org/",
    icon: "/postgresql.svg",
  },
  {
    tech: "Expo",
    url: "https://expo.dev/",
    icon: "/expo-icon.svg",
  },
  {
    tech: "SQL",
    url: "https://www.iso.org/standard/63555.html",
    icon: "/sql-icon.svg",
  },
  {
    tech: "Tailwind CSS",
    url: "https://tailwindcss.com/",
    icon: "/tailwindcss-icon.svg",
  },
  {
    tech: "Nativewind",
    url: "https://www.nativewind.dev/",
    icon: "/nativewind-icon.svg",
  },
  {
    tech: "Express.js",
    url: "https://expressjs.com/",
    icon: "/express-icon.svg",
  },
  {
    tech: "MongoDB",
    url: "https://www.mongodb.com/",
    icon: "/mongodb-icon.svg",
  },
  {
    tech: "Git",
    url: "https://git-scm.com/",
    icon: "/git-icon.svg",
  },
  {
    tech: "GitHub",
    url: "https://github.com/",
    icon: "/github-icon.svg",
  },
  {
    tech: "VS Code",
    url: "https://code.visualstudio.com/",
    icon: "/vscode-icon.svg",
  },
  {
    tech: "Cursor",
    url: "https://cursor.com/",
    icon: "/cursor-icon.svg",
  },
  {
    tech: "Postman",
    url: "https://www.postman.com/",
    icon: "/postman-icon.svg",
  },
  {
    tech: "Ubuntu",
    url: "https://ubuntu.com/",
    icon: "/ubuntu-icon.svg",
  },
  {
    tech: "Linux",
    url: "https://www.linux.org/",
    icon: "/linux-icon.svg",
    techDescription: "Distro: Pop!_OS, Arch (btw)",
  },
  {
    tech: "Vite",
    url: "https://vitejs.dev/",
    icon: "/vite-icon.svg",
  },
  {
    tech: "Jest",
    url: "https://jestjs.io/",
    icon: "/jest-icon.svg",
  },
  {
    tech: "Socket.IO",
    url: "https://socket.io/",
    icon: "/socket-io-icon.svg",
  },
  {
    tech: "Docker",
    url: "https://www.docker.com/",
    icon: "/docker-icon.svg",
  },
  {
    tech: "Figma",
    url: "https://www.figma.com/",
    icon: "/figma-icon.svg",
  },
  {
    tech: "Firebase",
    url: "https://firebase.com/",
    icon: "/firebase-icon.svg",
  },
  {
    tech: "Google Cloud Console",
    url: "https://console.cloud.google.com/",
    icon: "/google-cloud-icon.svg",
  },
  {
    tech: "HTML",
    url: "https://en.wikipedia.org/wiki/HTML",
    icon: "/html-icon.svg",
  },
  {
    tech: "CSS",
    url: "https://en.wikipedia.org/wiki/CSS",
    icon: "/css-icon.svg",
  },
  {
    tech: "React Testing Library",
    url: "https://testing-library.com/docs/react-testing-library/intro/",
    icon: "/testing-library-icon.svg",
  },
  {
    tech: "shadcn/ui",
    url: "https://ui.shadcn.com/",
    icon: "/shadcn-ui-icon.svg",
  },
  {
    tech: "mdx",
    url: "https://mdxjs.com/",
    icon: "/mdx-icon.svg",
  },
  {
    tech: "Vercel",
    url: "https://vercel.com/",
    icon: "/vercel.svg",
  },
  {
    tech: "Prisma",
    url: "https://prisma.io",
    icon: "/prisma-icon.svg",
  },
  {
    tech: "Supabase",
    techDescription: "Auth, Database",
    url: "https://supabase.com",
    icon: "/supabase-icon.svg",
  },
  {
    tech: "Redis",
    url: "https://redis.io",
    icon: "/redis-icon.svg",
  },
  {
    tech: "Zustand",
    url: "https://zustand-demo.pmnd.rs/",
    icon: "/zustand-icon.svg",
  },
  {
    tech: "Axios",
    url: "https://axios-http.com/",
    icon: "/axios-icon.svg",
  },
  {
    tech: "React Router",
    url: "https://reactrouter.com/",
    icon: "/react-router-icon.svg",
  },
  {
    tech: "Google Play Console",
    url: "https://play.google.com/console/",
    icon: "/google-play-console-icon.svg",
  },
  {
    tech: "WXT",
    url: "https://wxt.dev/",
    icon: "/wxt-icon.svg",
  },
  {
    tech: "Vitest",
    url: "https://vitest.dev/",
    icon: "/vitest-icon.svg",
  },
  {
    tech: "Cloudflare Turnstile",
    url: "https://www.cloudflare.com/application-services/products/turnstile/",
    icon: "/cloudflare-icon.svg",
  },
  {
    tech: "Bun",
    url: "https://bun.sh/",
    icon: "/bun-icon.svg",
  },
];

export type homeExperienceItem = {
  id: string;
  icon: string;
  alt: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string | null;
  location: string;
  jobType: string;
};

export const homeExperienceData: homeExperienceItem[] = [
  {
    id: "41b48b2d84d4608e95b63107c9b48f53",
    icon: "/itf-icon.png",
    alt: "IT Futurz Icon",
    company: "IT Futurz",
    role: "React Native Developer Intern",
    startDate: "August 2025",
    endDate: "October 2025",
    location: "Surat, India",
    jobType: "On Site",
  },
  {
    id: "573818ba41b98da3262bbdafae1eb417",
    icon: "/byte-xl-icon.png",
    alt: "ByteXL Icon",
    company: "ByteXL",
    role: "Frontend Intern",
    startDate: "May 2024",
    endDate: "July 2024",
    location: "Vadodara, India",
    jobType: "On Site",
  },
];

export type ExperienceItem = {
  id: string;
  icon: string;
  alt: string;
  company: string;
  role: string;
  website: string;
  linkedin: string;
  startDate: string;
  endDate?: string | null;
  location: string;
  jobType: string;
  children?: React.ReactNode;
  technologies: string[];
  responsibilities: string[];
  // social links (optional)
  instagram?: string;
  facebook?: string;
  twitter?: string;
  youtube?: string;
};

export const experienceData: ExperienceItem[] = [
  {
    id: "41b48b2d84d4608e95b63107c9b48f53",
    icon: "/itf-icon.png",
    alt: "IT Futurz Icon",
    company: "IT Futurz",
    role: "React Native Intern",
    website: "https://itfuturz.in/",
    linkedin: "https://www.linkedin.com/company/it-futurz/",
    startDate: "August 2025",
    endDate: "October 2025",
    location: "Surat, India",
    jobType: "On Site",
    technologies: [
      "React Native",
      "Nativewind",
      "Git",
      "GitHub",
      "MongoDB",
      "Figma",
      "Expo",
      "Postman",
      "VS Code",
      "Firebase",
      "Google Cloud Console",
      "Socket.IO",
    ],
    responsibilities: [
      "Developed and enhanced features for delivery portal mobile application using React Native (Expo).",
      "Implemented real-time communication using sockets and integrated map-based functionality for location tracking.",
      "Worked on UI development, state management and backend API integration to deliver end-to-end features.",
      "Collaborated in developing, debugging and optimizing application with backend team.",
    ],
    instagram: "https://www.instagram.com/itfuturz_digital/",
    facebook: "https://www.facebook.com/ITFuturz/",
  },
  {
    id: "573818ba41b98da3262bbdafae1eb417",
    icon: "/byte-xl-icon.png",
    alt: "ByteXL Icon",
    company: "ByteXL",
    role: "Frontend Intern",
    website: "https://www.bytexl.com/",
    linkedin: "https://www.linkedin.com/company/bytexl/",
    startDate: "May 2024",
    endDate: "July 2024",
    location: "Vadodara, India",
    jobType: "On Site",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Git",
      "Tailwind CSS",
      "SQL",
      "Node.js",
    ],
    responsibilities: [
      "Progressed from foundational web standards (HTML5, CSS3, JavaScript) to modern ecosystem tools, mastering React, Tailwind CSS, and Git version control, while grounding problem-solving strategies in core Data Structures and Algorithms.",
      "Applied this technical stack to architect SkillZone' a full-stack solution utilizing Node.js and Express, where you designed scalable backend logic and engineered RESTful APIs to handle data processing and server-side operations.",
      "Integrated these backend services with a responsive React frontend to finalize the application architecture, demonstrating end-to-end development proficiency and documenting these technical achievements within a professional developer portfolio.",
    ],
    facebook: "https://www.facebook.com/byteXL/",
    youtube: "https://www.youtube.com/channel/UCDI3dUKMgAgqrp6Yzvymm1A",
    instagram: "https://www.instagram.com/byteXL/",
  },
];

export type ProjectFeatureItem = {
  title?: string;
  description?: string;
};

export type ProjectWhyIBuiltItem = {
  description: string;
};

export type FuturePlanItem = {
  description: string;
};

export type ProjectDetails = {
  description: string;
  timeline: string;
  role: string;
  team: string;
  tag?: string;
  note?: string;
  overview: string;
  feature?: ProjectFeatureItem[];
  whyIBuiltTitle?: string;
  whyIBuilt?: ProjectWhyIBuiltItem[];
  futurePlans?: FuturePlanItem[];
  images?: string[];
};

export type SubProjectMetaItem = {
  label: string;
  value: string;
};

export type SubProjectItem = {
  id: string;
  slug: string;
  image?: string;
  alt?: string;
  title: string;
  tag?: string;
  status: "Live" | "Building" | "Developed";
  version?: string;
  description: string;
  website?: string;
  github?: string;
  meta?: SubProjectMetaItem[];
  technologies: string[];
  feature?: ProjectFeatureItem[];
};

export type ProjectItem = {
  id: string;
  slug: string;
  image: string;
  alt: string;
  status: "Live" | "Building" | "Developed";
  title: string;
  description: string;
  website?: string;
  github?: string;
  technologies: string[];
  details: ProjectDetails;
  subProjects?: SubProjectItem[];
};

export const projectData: ProjectItem[] = [
  {
    id: "9b41e7d2a5c34f8190d6e23c481ab59f",
    slug: "passsy",
    image: "/projects/passsy-final.png",
    alt: "Passsy Landing Page Image",
    status: "Live",
    title: "Passsy",
    description:
      "A privacy-focused password generator and AES-256-GCM encrypted vault built with Next.js and Supabase, paired with an official cross-browser extension for instant autofill.",
    website: "https://passsy.vercel.app",
    github: "https://github.com/harxxhilgg/passsy",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Zustand",
      "WXT",
      "Cloudflare Turnstile",
      "Vitest",
      "React Testing Library",
      "Axios",
      "Bun",
      "Base UI",
      "Node.js crypto (AES-256-GCM)",
    ],
    details: {
      description:
        "Passsy is a privacy-focused password generator and encrypted cloud vault designed to keep credentials simple to generate, organize, and autofill across devices. Sensitive fields (password, email, and username) are encrypted server-side with AES-256-GCM before being stored in PostgreSQL, while the official Passsy browser extension brings domain-matched credentials and inline autofill straight to login forms.",
      timeline: "1 Month",
      role: "Full Stack",
      team: "Solo",
      tag: "a zero-knowledge encrypted password vault & browser extension",
      note: "Passsy separates non-sensitive website domains (kept plaintext for fast indexing and host matching) from encrypted credentials (email, username, and password encrypted with AES-256-GCM using a unique 96-bit IV and 128-bit auth tag). The companion browser extension shares your active web session cookie so you never need to enter a separate master password in the browser.",
      overview:
        "Built with Next.js App Router, React 19, TypeScript, Prisma, and Supabase, Passsy combines an instant client-side password generator (usable without signing in) with an authenticated Google OAuth vault backed by PostgreSQL. Its companion WXT browser extension connects directly to Passsy's extension API routes, bringing one-click popup autofill, inline Shadow DOM credential pickers, and save/update prompts to Chrome, Brave, and Firefox.",
      feature: [
        {
          title: "Instant Password Generator:",
          description:
            "Generate cryptographically strong passwords (6–100 characters) with toggles for numbers and symbols, live strength scoring, and one-click copy—even as a guest.",
        },
        {
          title: "AES-256-GCM Encrypted Vault:",
          description:
            "Store, edit, pin, and delete credentials per authenticated user. Sensitive payloads are encrypted server-side with unique 96-bit IVs and 128-bit authentication tags before PostgreSQL persistence.",
        },
        {
          title: "Extended Multi-Field Search & Pinning:",
          description:
            "Filter saved credentials across site names, emails, and usernames with bolded match highlighting, while pinned records float automatically to the top.",
        },
        {
          title: "Import & Export (/import-export):",
          description:
            "Import auto-detected CSV or JSON exports (including browser password exports) with duplicate skipping, and export all or manually selected records as CSV or JSON.",
        },
        {
          title: "Activity History (/activity):",
          description:
            "Review a searchable audit log of vault actions (saved, updated, deleted) with relative timestamps and clear-history controls.",
        },
        {
          title: "Bot Protection & Favicon Resolution:",
          description:
            "Protects auth and vault endpoints with Cloudflare Turnstile and automatically resolves high-resolution site favicons with clean fallbacks.",
        },
      ],
      whyIBuiltTitle:
        "I built Passsy and its companion extension to create a fast, lightweight password manager I would actually use every day—combining real cryptographic storage with seamless browser integration.",
      whyIBuilt: [
        {
          description:
            "To implement authenticated AES-256-GCM encryption in Node.js while balancing fast domain search and secure credential storage.",
        },
        {
          description:
            "To design a cohesive ecosystem spanning a Next.js 16 web application and a cross-browser WXT extension communicating over session-authenticated APIs.",
        },
        {
          description:
            "To handle browser extension engineering challenges such as Shadow DOM style isolation, React-safe input dispatching, and host domain matching.",
        },
        {
          description:
            "To build production-grade workflows including CSV/JSON import-export, audit activity logging, Cloudflare Turnstile bot protection, and automated Vitest test suites.",
        },
      ],
      futurePlans: [
        {
          description:
            "Publish Passsy Extension to the Chrome Web Store and Firefox Add-ons (AMO) for one-click store installation.",
        },
        {
          description:
            "Explore client-side end-to-end key derivation (master passphrase / WebCrypto) for full zero-knowledge decryption in the browser.",
        },
        {
          description:
            "Add password health checks (weak, reused, or breached password detection) and TOTP 2FA code storage.",
        },
        {
          description:
            "Support keyboard shortcuts and passkey / WebAuthn management across web and extension.",
        },
      ],
    },
    subProjects: [
      {
        id: "4e8c12f9b3a74d608e51c92a7b30f114",
        slug: "passsy-extension",
        image: "/projects/passsy-extension-final.png",
        alt: "Passsy Extension Popup Image",
        title: "Passsy Extension",
        tag: "Official cross-browser extension for domain-matched autofill & quick password generation",
        status: "Live",
        version: "v0.12.0",
        description:
          "Built with WXT (Manifest V3 for Chrome/Brave and MV2 for Firefox), Passsy Extension syncs with your active Passsy web session so credentials stay in sync without storing a local master password.",
        website: "https://github.com/harxxhilgg/passsy-extension/releases",
        github: "https://github.com/harxxhilgg/passsy-extension",
        meta: [
          { label: "Framework", value: "WXT (MV3 / MV2)" },
          { label: "Browsers", value: "Chrome · Brave · Firefox" },
          { label: "Auth Model", value: "Session-Synced" },
        ],
        technologies: [
          "WXT",
          "TypeScript",
          "Tailwind CSS",
          "Radix UI",
          "Zustand",
          "Axios",
          "Shadow DOM",
          "Happy DOM",
          "Vitest",
        ],
        feature: [
          {
            title: "Session-Synced Auth & Caching:",
            description:
              "Reuses your Passsy HTTP-only session cookie via withCredentials and caches short-lived vault state in browser.storage.session.",
          },
          {
            title: "Domain-Matched Popup Autofill:",
            description:
              "Automatically surfaces matching logins for the active tab's hostname (including sibling subdomains) and fills fields with React-safe native setters.",
          },
          {
            title: "Inline Shadow DOM Autofill & Generator:",
            description:
              "Focus any login or signup input to reveal an isolated Shadow DOM P button with a keyboard-navigable credential picker and inline quick password generator.",
          },
          {
            title: "Save & Update Login Prompts:",
            description:
              "Detects newly submitted or changed credentials on websites and offers one-click saving or updating straight back to your Passsy vault via POST/PATCH extension APIs.",
          },
        ],
      },
    ],
  },
  {
    id: "a8f2d6c19b743e05f1a9c8372d60be4",
    slug: "plotq",
    image: "/projects/plotq-final.png",
    alt: "PlotQ Landing Page Image",
    status: "Live",
    title: "PlotQ",
    description:
      "A full-stack movie and TV show tracking app built with Next.js, letting users discover titles, organize their watchlists, track viewing progress, and manage their collections with intuitive drag-and-drop interactions.",
    website: "https://plotq.vercel.app",
    github: "https://github.com/harxxhilgg/plotq",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Upstash Redis",
      "TMDB API",
      "Axios",
      "Zustand",
      "@dnd-kit",
      "Lucide-React",
    ],
    details: {
      description:
        "PlotQ is a full-stack application for organizing movies and TV shows in one place. Users can discover titles through TMDB-powered search, add them to a personal collection, and manage their viewing progress across four categories: Watchlist, Watching, Upcoming, and Watched. The application combines Google authentication, a normalized PostgreSQL data model, Redis caching, and an interactive drag-and-drop board to deliver a responsive and persistent media-tracking experience.",
      timeline: "1 Month",
      role: "Full Stack",
      team: "Solo",
      tag: "a full-stack movie and TV show tracking app",
      // note: "",
      overview:
        "A full-stack media management application built with Next.js App Router and TypeScript. It integrates TMDB for media discovery, Supabase Auth for Google OAuth, Prisma with PostgreSQL for persistent user collections, and Upstash Redis for API caching. The dashboard features a drag-and-drop board powered by dnd-kit, allowing users to organize and reorder titles while keeping their changes synchronized with the database.",
      feature: [
        {
          title: "TMDB Powered Media Research:",
          description:
            "Integrates the TMDB API to search for movies and TV shows, display relevant titles and poster artwork, and add selected results directly to a personal collection.",
        },
        {
          title: "Four-Category Media Board:",
          description:
            "Organizes titles into Watchlist, Watching, Upcoming, and Watched categories, providing a clear overview of what users want to watch, are currently watching, and have completed.",
        },
        {
          title: "Four-Category Media Board:",
          description:
            "Organizes titles into Watchlist, Watching, Upcoming, and Watched categories, providing a clear overview of what users want to watch, are currently watching, and have completed.",
        },
        {
          title: "Drag-and-Drop Organization:",
          description:
            "Uses dnd-kit to support interactive reordering within categories and moving titles between categories. Updated statuses and positions are persisted to PostgreSQL, with optimistic UI updates and error handling.",
        },
        {
          title: "Google OAuth Authentication:",
          description:
            "Uses Supabase Auth and server-side session handling to authenticate users, protect dashboard access, and associate each personal collection with its authenticated user.",
        },
        {
          title: "Normalized PostgreSQL Data Model:",
          description:
            "Separates canonical movie and TV show records from user-specific collection entries using Media and UserMedia models. This avoids duplicating shared media records across users and enforces uniqueness for user-media relationships.",
        },
        {
          title: "Redis API Caching:",
          description:
            "Uses Upstash Redis to cache TMDB search results and the daily landing-page quote, reducing repeated external API requests and improving response efficiency.",
        },
        {
          title: "Persistent Collections and Deletion:",
          description:
            "Persists user collections, viewing statuses, and item positions through Prisma and PostgreSQL. Includes item removal with confirmation and account deletion workflows.",
        },
        {
          title: "Dynamic Quote of the Day:",
          description:
            "Integrates Dumb APIs to display a daily quote and author on the landing page, using Redis caching to avoid repeatedly fetching the same daily content.",
        },
        {
          title: "Responsive UI and Feedback:",
          description:
            "Uses Tailwind CSS, shadcn/ui, Lucide icons, and toast notifications to deliver a consistent interface with interactive dialogs, loading states, destructive-action confirmations, and clear operation feedback.",
        },
      ],
      whyIBuiltTitle:
        "I built PlotQ to create a practical, full-stack application that combines external API integration, persistent data management, and polished interactive UI into a useful everyday product.",
      whyIBuilt: [
        {
          description:
            "To build a personal media tracker that makes organizing movies and TV shows more intuitive than maintaining separate lists.",
        },
        {
          description:
            "To gain practical experience integrating third-party APIs and using Redis to cache frequently requested data.",
        },
        {
          description:
            "To implement a normalized relational data model that separates shared media metadata from user-specific collection state.",
        },
        {
          description:
            "To build a responsive drag-and-drop interface with persistent ordering, optimistic updates, and error handling.",
        },
        {
          description:
            "To strengthen my understanding of authentication, server-side authorization, database operations, and production deployment using Next.js and Supabase.",
        },
      ],
      futurePlans: [
        {
          description:
            "Add detailed media pages with synopsis, release information, genres, ratings, and additional metadata from TMDB.",
        },
        {
          description:
            "Improve collection management with filtering, sorting, and more powerful search across saved titles.",
        },
        {
          description:
            "Add automated unit, integration, and end-to-end tests for authentication, media operations, drag-and-drop behavior, and persistence.",
        },
        {
          description:
            "Improve loading, empty, and error states while continuing to refine the dashboard's responsive design and accessibility.",
        },
        {
          description:
            "Explore additional media discovery features and ways to make tracking upcoming releases and seasons more useful.",
        },
      ],
    },
  },
  {
    id: "7c3a91f0e8426bd1548fa9c2371d60be",
    slug: "protected-notepad",
    image: "/projects/protected-notepad-final.png",
    alt: "Protected Notepad Landing Page Image",
    status: "Live",
    title: "Protected Notepad",
    description:
      "An encrypted, privacy-focused online notepad built with Next.js, allowing users to create and access password-protected notes through shareable slugs.",
    website: "https://protected-notepad.vercel.app",
    github: "https://github.com/harxxhilgg/protected-text",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "CodeMirror",
      "@noble/ciphers",
      "CryptoJS",
    ],
    details: {
      description:
        "Protected Notepad is a privacy-focused web application that provides a simple interface for creating and securely accessing encrypted notes. Each document is identified by a unique slug and protected with a password, while the application combines client-side encryption, PostgreSQL persistence through Prisma and Supabase, and a responsive CodeMirror-based editor.",
      timeline: "1 Month",
      role: "Full Stack",
      team: "Solo",
      tag: "a privacy-focused encrypted notepad",
      note: "The application is designed around privacy and simplicity: users can create a document through a custom slug, edit its contents in a full-featured code editor, and protect the saved content with a password. Encryption is handled before the content is persisted, while authentication to the document itself is separate from the application's database access.",
      overview:
        "A secure and minimal notepad application focused on encrypted document storage and a frictionless user experience. It combines Next.js Server Actions, Prisma, Supabase PostgreSQL and client-side cryptography with a responsive CodeMirror editor and custom document access flow.",
      feature: [
        {
          title: "Password-Protected Documents:",
          description:
            "Documents are accessed through unique slugs and protected with a password-based unlock and save flow, preventing unauthorized access to stored content.",
        },
        {
          title: "Client-Side Encryption:",
          description:
            "Note contents are encrypted before being persisted using modern cryptographic primitives from @noble/ciphers, keeping plaintext content out of the database.",
        },
        {
          title: "CodeMirror Editor:",
          description:
            "Integrated CodeMirror with Markdown support and a responsive editor experience, providing a powerful editing environment while adapting to different screen sizes.",
        },
        {
          title: "Persistent PostgreSQL Storage:",
          description:
            "Uses Prisma with Supabase-hosted PostgreSQL to persist documents reliably, with Server Actions handling document creation, retrieval, updates and deletion.",
        },
        {
          title: "Responsive & Minimal UI:",
          description:
            "Built with Tailwind CSS and shadcn/ui components to create a clean interface with responsive layouts, dialogs, notifications and interactive states.",
        },
        {
          title: "Unsaved Changes Protection:",
          description:
            "Tracks saved and current document content to warn users before accidentally leaving or reloading a page with unsaved changes.",
        },
      ],
      whyIBuiltTitle:
        "I created Protected Notepad to explore how a simple notepad experience could be combined with real-world security, persistence and production-oriented application architecture.",
      whyIBuilt: [
        {
          description:
            "To build a practical application around client-side encryption rather than treating security as an afterthought.",
        },
        {
          description:
            "To gain hands-on experience with Next.js Server Actions, Prisma and Supabase PostgreSQL in a production-style application.",
        },
        {
          description:
            "To implement a clean document-access flow using unique slugs, password protection and dedicated create and unlock dialogs.",
        },
        {
          description:
            "To integrate CodeMirror into a responsive Next.js application and build a polished editing experience around it.",
        },
        {
          description:
            "To practice production-focused concerns such as database health feedback, error handling, unsaved-change protection and keyboard shortcuts.",
        },
      ],
      futurePlans: [
        {
          description:
            "Improve the document security model with stronger password-derived key management and additional cryptographic safeguards.",
        },
        {
          description:
            "Add richer document management features such as document expiration, sharing controls and configurable access policies.",
        },
        {
          description:
            "Expand the editor with additional Markdown functionality, formatting tools and improved document previews.",
        },
        {
          description:
            "Add automated testing for encryption, document actions and critical editor workflows using Jest and React Testing Library.",
        },
        {
          description:
            "Continue improving observability and administrative logging for database access, document actions and application health.",
        },
      ],
    },
  },
  {
    id: "66b29b9160d8c685ae44f97539d255e3",
    slug: "nextry",
    image: "/projects/nextry-final.png",
    alt: "Nextry Image",
    status: "Live",
    title: "Nextry",
    description:
      "A high-performance Next.js application featuring an AI-powered roasting engine, immersive 3D visuals, and real-time URL state synchronization.",
    website: "https://nex-try.vercel.app",
    github: "https://github.com/harxxhilgg/nextry",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Gemini",
      "Prisma",
      "Redis",
      "Supabase",
      "Redux Toolkit",
      "Framer Motion",
      "Three.js",
      "GSAP",
      "nuqs",
      "zod",
      "React Hook Form",
      "Vercel",
    ],
    details: {
      description:
        "Nextry is a cutting-edge web application that showcases the power of the modern React ecosystem. At its core is an 'AI Roaster' powered by Google's Gemini 2.5 Flash model, which generates witty, context-aware punchlines based on user-provided bios. The application features a highly interactive UI built with Tailwind CSS 4, Framer Motion, and Three.js, ensuring a premium feel with fluid animations and responsive design.",
      timeline: "2 Months",
      role: "Full Stack",
      team: "Solo",
      tag: "AI Powered Next.js Template",
      note: "The project leverages the latest experimental features of React 19 and Next.js 16, including Server Actions and enhanced metadata handling. It uses Supabase for secure authentication and Prisma as a type-safe ORM for PostgreSQL.",
      overview:
        "A sophisticated dashboard application integrating diverse Generative AI features with high-end motion design and secure data management.",
      feature: [
        {
          title: "AI Roasting Engine:",
          description:
            "Integrated Google Gemini 2.5 Flash to generate personalized, multi-level punchlines (Mild, Medium, Savage) with built-in copy-to-clipboard functionality for easy sharing.",
        },
        {
          title: "URL-Synced State (nuqs):",
          description:
            "Implemented real-time URL state management using nuqs, allowing users to share or bookmark specific roast configurations and dashboard views instantly.",
        },
        {
          title: "Immersive 3D & Motion UI:",
          description:
            "Developed a visually rich interface using React Three Fiber for 3D elements and GSAP/Framer Motion for complex, high-performance layout transitions.",
        },
        {
          title: "Robust Data Architecture:",
          description:
            "Built a type-safe backend using Prisma with PostgreSQL and integrated Supabase SSR for seamless authentication and session management.",
        },
      ],
      whyIBuiltTitle:
        "I created Nextry to push the boundaries of modern full-stack development by combining the latest Generative AI models with high-end frontend engineering and the newest React 19 primitives.",
      whyIBuilt: [
        {
          description:
            "To master the cutting-edge features of Next.js 16 and React 19, focusing on Server Components and optimized data fetching.",
        },
        {
          description:
            "To explore practical implementations of Generative AI in user-facing applications using the Google GenAI SDK.",
        },
        {
          description:
            "To implement advanced state management strategies, combining Redux Toolkit for global state and nuqs for URL-based state.",
        },
        {
          description:
            "To practice creating premium user experiences through the integration of 3D visuals and sophisticated motion libraries.",
        },
        {
          description:
            "To build a production-grade authentication and data layer using Supabase and Prisma.",
        },
      ],
      futurePlans: [
        {
          description:
            "Introduce a global 'Roast Gallery' where users can showcase and upvote the funniest AI-generated punchlines.",
        },
        {
          description:
            "Implement 'Roast Vision' using Gemini Multimodal models to analyze and roast profile pictures directly.",
        },
        {
          description:
            "Expand the dashboard with real-time analytics for user engagement and AI response metrics.",
        },
        {
          description:
            "Develop a mobile-native version using React Native or Expo to bring the immersive experience to handheld devices. (in progress)",
        },
      ],
    },
  },
  {
    id: "e5f1d11a084e19d5872ba2b845942671",
    slug: "minimal",
    image: "/projects/minimal/minimal-final.png",
    alt: "Minimal Expo Starter Kit Image",
    status: "Developed",
    title: "Minimal",
    description:
      "A production-grade Expo application starter kit featuring fully integrated Supabase authentication, robust route protection, global state management and premium UI primitives.",
    github: "https://github.com/harxxhilgg/reusables-ex",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "Uniwind",
      "Supabase",
      "Redux Toolkit",
      "MMKV (Fastest Key-Value Storage for Mobile Applications)",
    ],
    details: {
      description:
        "Minimal is a high-performance mobile application template designed to accelerate the development of the modern Expo ecosystem. It provides a solid foundation with a pre-configured architecture for authentication, navigation, and state management maintaining a premium feel with fluid animations and a responsive design powered by Uniwind.",
      timeline: "Ongoing",
      role: "Full Stack",
      team: "Solo",
      tag: "an expo application starter kit",
      note: "The 'Developed' status indicates that this is a production-ready boilerplate rather than a retail app. It is designed to be used as a CLI-driven template where developers can toggle features like authentication providers (Supabase, Clerk, etc.) and state management strategies during project initialization.",
      overview:
        "A comprehensive template for Expo applications that solves common architectural challenges out-of-the-box. It features a hardened route handler, seamless authentication flows and a curated set of UI components designed for both performance and aesthetic appeal.",
      feature: [
        {
          title: "Integrated Supabase Auth:",
          description:
            "Pre-configured Supabase SSR authentication with secure session persistence, Redux-integrated auth state, and specialized hooks for easy access to user data.",
        },
        {
          title: "Dynamic Route Protection:",
          description:
            "Implemented a sophisticated layout-based route guarding system using Expo Router, ensuring that internal application states are protected from unauthorized access.",
        },
        {
          title: "Uniwind Styling Engine:",
          description:
            "Utilizes Uniwind (Tailwind CSS for React Native) to provide a highly flexible, utility-first styling system that supports both light and dark modes natively.",
        },
        {
          title: "Performance-First Architecture:",
          description:
            "Built on the New Architecture with React Native 0.83+, utilizing MMKV for ultra-fast local storage and Redux Toolkit for predictable global state management.",
        },
      ],
      whyIBuiltTitle:
        "I created Minimal to solve the recurring overhead of setting up production-ready foundations for mobile applications, focusing on best practices in architecture and DX.",
      whyIBuilt: [
        {
          description:
            "To provide a standard boilerplate that bridges the gap between basic 'Hello World' templates and complex production requirements.",
        },
        {
          description:
            "To master the integration of Uniwind and React Native Reusables for creating high-end, responsive mobile interfaces.",
        },
        {
          description:
            "To implement a scalable authentication and data layer using Supabase that works seamlessly across iOS, Android, and Web.",
        },
        {
          description:
            "To explore advanced state management patterns combining Redux Toolkit for global data and MMKV for high-speed persistence.",
        },
        {
          description:
            "To create a modular foundation that can be easily extended into a CLI-driven project generator in the future.",
        },
      ],
      futurePlans: [
        {
          description:
            "Develop a custom CLI tool to allow users to interactively choose between multiple authentication providers (Clerk, Supabase, Firebase) during setup.",
        },
        {
          description:
            "Implement an automated testing suite using Jest and React Native Testing Library to ensure long-term stability of the template.",
        },
        {
          description:
            "Expand the library of pre-built UI components and sections specifically optimized for high-performance dashboard layouts.",
        },
        {
          description:
            "Add integrated support for real-time features and analytics to provide a truly 'all-in-one' starter experience.",
        },
      ],
      images: [
        "/projects/minimal/minimal-one.jpeg",
        "/projects/minimal/minimal-two.jpeg",
        "/projects/minimal/minimal-three.jpeg",
        "/projects/minimal/minimal-four.jpeg",
      ],
    },
  },
  {
    id: "6f9444080d0e5c23e485a98e9a3ca3b4",
    slug: "axokaze",
    image: "/projects/axokaze-final.png",
    alt: "AxoKaze Image",
    status: "Developed",
    title: "AxoKaze",
    description:
      "Built a web application integrating Pokédex data, F1 race tracking, real-time weather forecasts and user profile management in a unified interface.",
    website: "https://axokaze.vercel.app",
    github: "https://github.com/harxxhilgg/axokaze-a",
    technologies: [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "React Router",
      "Axios",
      "React Hook Form",
      "Zod",
      "Recharts",
      "Vitest",
      "Supabase",
      "Vercel",
    ],
    details: {
      description:
        "A web application featuring secure authentication with email/password (OTP verification) and Google OAuth 2.0 integration, featuring JWT-based auto-refresh tokens. It integrates multiple external APIs with optimized data fetching and caching strategies using Zustand for state management.",
      timeline: "3 Months",
      role: "Full Stack",
      team: "Solo",
      tag: "Unified Dashboard",
      note: "Social login and Session storage may not work since I am transferring manual authentication to Supabase authentication. For the meantime, you can sign in using your email & password.",
      overview:
        "A unified dashboard application integrating diverse data sources like Pokédex data, F1 race tracking, and real-time weather forecasts.",
      feature: [
        {
          title: "Unified Data Integration:",
          description:
            "Built a web application integrating Pokédex data, F1 race tracking, real-time weather forecasts and user profile management in a unified interface.",
        },
        {
          title: "Secure Authentication:",
          description:
            "Implemented secure authentication with email/password (OTP verification) and Google OAuth 2.0 integration, featuring JWT-based auto-refresh tokens.",
        },
        {
          title: "Optimized API Integration:",
          description:
            "Integrated multiple external APIs (PokéAPI, Ergast F1 API and WeatherAPI) with optimized data fetching and caching strategies using Zustand for state management.",
        },
      ],
      whyIBuiltTitle:
        "I created AxoKaze to demonstrate my ability to build a complex, data-intensive web application that seamlessly integrates multiple disparate data sources into a cohesive, performant, and secure user experience.",
      whyIBuilt: [
        {
          description:
            "To master modern web development with React, TypeScript, and Vite, focusing on performance and scalability.",
        },
        {
          description:
            "To implement a robust and secure authentication flow, including social login and JWT token management.",
        },
        {
          description:
            "To gain experience in state management with Zustand, particularly for handling cached data from multiple API calls.",
        },
        {
          description:
            "To practice advanced UI/UX design using Tailwind CSS, ensuring a responsive and visually appealing dashboard.",
        },
        {
          description:
            "To learn how to efficiently integrate and harmonize data from diverse external APIs (PokéAPI, F1 API, WeatherAPI).",
        },
        {
          description:
            "To develop strong testing practices using Vitest to ensure the reliability of all integrated features and components.",
        },
      ],
      futurePlans: [
        {
          description:
            "Allow users to customize their dashboard layout and select which data modules (Pokédex, F1, Weather) they want to display.",
        },
        {
          description:
            "Implement a notification system for F1 race updates and personalized weather alerts.",
        },
        {
          description:
            "Expand the Pokédex section with advanced search filters and detailed battle statistics.",
        },
        {
          description:
            "Introduce a paid subscription tier offering premium features like historical data for F1 and extended weather forecasts.",
        },
      ],
    },
  },
  {
    id: "571a43274d71fb5eb11c6e05aae9babb",
    slug: "pickndeliver",
    image: "/projects/pickndeliver-final.png",
    alt: "PicknDeliver Image",
    status: "Live",
    title: "PicknDeliver",
    description:
      "Delivery portal mobile application enhanced with real-time communication using sockets and integrated map-based functionality for location tracking.",
    website:
      "https://play.google.com/store/apps/details?id=app.itfuturz.pickndeliver&pcampaignid=web_share",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "Nativewind",
      "MongoDB",
      "Firebase",
      "Google Play Console",
      "Zod",
      "Git",
      "GitHub",
    ],
    details: {
      description:
        "A mobile application for a delivery portal where users can add & track locations using map-based functionality, receive real-time communication.",
      timeline: "2 Months",
      role: "Frontend",
      team: "2",
      tag: "Your Smart Pickup & Delivery Partner",
      overview:
        "Experience a faster, simpler, and more reliable way to send or receive items. With PicknDeliver, you can easily choose your pickup and drop-off locations, select a vehicle that fits your needs, and place your order in just a few taps.",
      feature: [
        {
          title: "Live Location Tracking:",
          description:
            "Track your deliveries in real-time with integrated map functionality.",
        },
        {
          title: "Delivery Management:",
          description:
            "Efficiently manage and monitor all your delivery operations.",
        },
        {
          title: "Smart Notifications:",
          description: "Get instant updates on delivery status and milestones.",
        },
        {
          title: "Optimized Routes:",
          description: "Navigate efficiently with built-in map integration.",
        },
        {
          title: "Fast & Reliable:",
          description:
            "Built with Expo framework which is fast, reliable and future proof which provides smooth performance with less bugs.",
        },
      ],
    },
  },
  {
    id: "5ec402a44db0732b3595c9bf5cefab69",
    slug: "univent",
    image: "/projects/univent-final.png",
    alt: "Univent Image",
    status: "Live",
    title: "Univent",
    description:
      "Engineered a real-time event discovery and registration platform that reduced search time by 20% and streamlined the user's registration flow.",
    website:
      "https://expo.dev/accounts/harshil0/projects/univent/builds/79d3ccc8-3a45-46cf-9460-b3208b19aa5b",
    github: "https://github.com/harxxhilgg/univent",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL (Supabase)",
      "Vercel",
      "React Testing Library",
      "React Hook Form",
      "ImgBB",
      "NodeMailer",
    ],
    details: {
      description:
        "An event discovery and registration platform with a responsive user interface with haptics, delivering a seamless and intuitive navigation experience on mobile devices. It includes a user authentication system with push notifications for event reminders.",
      timeline: "4 Months",
      role: "Full Stack",
      team: "Solo",
      tag: "Create & Manage Events",
      overview:
        "A platform for real-time event discovery and registration. Users can find events and have a streamlined registration flow.",
      feature: [
        {
          title: "Real-time Event Discovery & Registration:",
          description:
            "Engineered a real-time event discovery and registration platform that reduced search time by 20% and streamlined the user's registration flow.",
        },
        {
          title: "User Authentication & Push Notifications:",
          description:
            "Implemented a user authentication system with push notifications for event reminders, which led to a slight increase in user engagement.",
        },
        {
          title: "Responsive User Interface:",
          description:
            "Developed a responsive user interface with haptics, delivering a seamless and intuitive navigation experience on mobile devices.",
        },
      ],
      whyIBuiltTitle:
        "My motivation to build Univent was driven by the desire to streamline the event discovery and registration process for users, leveraging modern mobile development practices and real-time communication.",
      whyIBuilt: [
        {
          description:
            "To gain hands-on experience with the full mobile development lifecycle, from frontend UI/UX to backend infrastructure and database management.",
        },
        {
          description:
            "To implement and optimize a real-time system using technologies like Expo and PostgreSQL for immediate data updates.",
        },
        {
          description:
            "To solve the common problem of fragmented event platforms by creating a unified, efficient, and user-friendly solution.",
        },
        {
          description:
            "To deepen my knowledge in full-stack development, utilizing TypeScript for type safety across the entire application.",
        },
        {
          description:
            "To practice developing high-quality, responsive mobile applications that incorporate modern features like haptics and push notifications.",
        },
        {
          description:
            "To integrate robust authentication and state management systems (using tools like Jest for testing) to ensure application reliability and security.",
        },
      ],
      futurePlans: [
        {
          description:
            "Integrate a payment gateway (e.g., Stripe) to support paid event registrations and ticket sales directly within the app.",
        },
        {
          description:
            "Implement an event recommendation engine based on user activity, location, and past registrations to enhance discovery.",
        },
        {
          description:
            "Develop a dedicated organizer dashboard with tools for event analytics, attendee management, and communication features.",
        },
        {
          description:
            "Expand the platform with social features, allowing users to share events and invite friends directly.",
        },
      ],
    },
  },
];

export type aboutMeTechItem = {
  tech: string[];
};

export const aboutMeTech = [
  "TypeScript",
  "React",
  "React Native",
  "Expo",
  "Next.js",
  "Vite",
  "Node.js",
  "PostgreSQL",
];

export type DetailedTechStackItem = string;

export const languagesTechStack: DetailedTechStackItem[] = [
  "JavaScript",
  "TypeScript",
  "SQL",
  "HTML",
  "CSS",
];

export const frontendTechStack: DetailedTechStackItem[] = [
  "React",
  "Next.js",
  "Vite",
  "WXT",
  "Tailwind CSS",
  "shadcn/ui",
  "Base UI",
  "Radix UI",
  "Zustand",
  "Redux Toolkit",
  "React Router",
  "React Hook Form",
  "Zod",
  "Axios",
  "Framer Motion",
  "GSAP",
  "Three.js",
  "@dnd-kit",
  "nuqs",
  "Recharts",
  "CodeMirror",
];

export const mobileTechStack: DetailedTechStackItem[] = [
  "React Native",
  "Expo",
  "Nativewind",
  "Uniwind",
  "MMKV",
];

export const backendTechStack: DetailedTechStackItem[] = [
  "Node.js",
  "Express.js",
  "Next.js Server Actions",
  "Socket.IO",
  "REST APIs",
  "Node.js crypto (AES-256-GCM)",
  "@noble/ciphers",
  "Web Crypto API",
  "Nodemailer",
];

export const dbORMTechStack: DetailedTechStackItem[] = [
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Upstash Redis",
  "Prisma",
  "Supabase",
  "Firebase",
];

export const testingTechStack: DetailedTechStackItem[] = [
  "Vitest",
  "Jest",
  "React Testing Library",
  "Happy DOM",
  "Postman",
];

export const devOpsTechStack: DetailedTechStackItem[] = [
  "Vercel",
  "Cloudflare Turnstile",
  "Docker",
  "Google Cloud Console",
  "Google Play Console",
  "Expo Application Services (EAS)",
  "Bun",
];

export const versionControlTechStack: DetailedTechStackItem[] = [
  "Git",
  "GitHub",
];

export const designContentTechStack: DetailedTechStackItem[] = [
  "Figma",
  "MDX",
  "Lucide React",
];

export const developmentEnvironemnt: DetailedTechStackItem[] = [
  "VS Code",
  "Cursor",
  "Linux",
];
