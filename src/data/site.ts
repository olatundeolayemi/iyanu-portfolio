export const profile = {
  name: "Iyanu Olayemi",
  fullName: "Olatunde Olayemi",
  role: "Full-Stack Developer & Educator",
  headline: "Frontend Engineer • AI-Assisted Product Builder • Full Stack Exposure",
  location: "Lagos, Nigeria",
  phone: "+234 811 814 7015",
  whatsapp: "+234 704 866 9680",
  email: "olayemiiyanu006@gmail.com",
  portfolio: "https://v0-olatundeiyanu.vercel.app",
  github: "https://github.com/olatundeolayemi",
  linkedin: "http://linkedin.com/in/olatunde-olayemi",
  summary:
    "Product-minded Frontend Engineer with 4 years of experience building responsive web applications, dashboards, workflow-driven products, and user-facing interfaces across entertainment, education, and business operations. Strong in React, Next.js, TypeScript, and modern frontend architecture, with backend exposure across Node.js, NestJS, REST APIs, authentication, and database-backed features. Experienced in leveraging an AI-assisted engineering workflow (Claude, ChatGPT) for implementation planning, component scaffolding, debugging, refactoring, and code understanding, while maintaining total ownership of architecture, code quality, and final product decisions.",
  shortBio:
    "I turn messy early ideas into products people can actually use. Four years shipping dashboards, workflow tools, and interfaces across entertainment, education, and business operations.",
  portrait: "/images/iyanu.png",
};

export const navigation = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Impact", href: "/impact" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export const stats = [
  { value: "4+", label: "Years building" },
  { value: "100+", label: "Students mentored" },
  { value: "30+", label: "University admissions" },
  { value: "1,000+", label: "Tutorial hours" },
];

export const coreValues = [
  { icon: "💡", title: "Simplicity", desc: "Clear, focused solutions that users love" },
  { icon: "🤝", title: "Collaboration", desc: "Team-first mindset, building together" },
  { icon: "📈", title: "Growth", desc: "Continuous learning and improvement" },
  { icon: "🔐", title: "Responsibility", desc: "Secure code, data protection, quality" },
];

export const skills = {
  Frontend: ["React.js", "Next.js", "TypeScript", "JavaScript ES6+", "HTML5", "CSS3", "Tailwind CSS", "Responsive design", "Dashboard interfaces"],
  "State & UI": ["React Query", "Redux", "Context API", "Reusable component systems", "Form handling", "Loading & error states"],
  "Backend & APIs": ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT authentication", "Role-based access control"],
  "Data & Tools": ["PostgreSQL", "MongoDB", "Git", "GitHub", "Docker", "Figma", "Vercel"],
  "AI-Assisted Engineering": ["Claude", "ChatGPT", "AI coding agents", "Prompt-guided scaffolding", "Implementation planning", "Bug investigation", "Code review", "Refactoring", "Rapid prototyping"],
};

export const experience = [
  {
    role: "Freelance Frontend / Full Stack Developer",
    org: "Remote",
    period: "Jan 2025 – Present",
    points: [
      "Build client-facing web apps, internal dashboards, and frontend deliverables across multiple business use cases using React, Next.js, TypeScript, and API integrations.",
      "Translate business requirements and design references into reusable component systems, responsive layouts, clear user flows, and maintainable frontend architecture, improving delivery consistency by an estimated 35%.",
      "Apply AI-assisted workflows during planning, debugging, implementation support, and code refinement to accelerate feature delivery by an estimated 40% while maintaining absolute ownership of the final shipped codebase.",
    ],
  },
  {
    role: "QEOHS Analyst (Contract)",
    org: "Leitung Gate Ltd — Lagos, Nigeria",
    period: "Nov 2024 – Apr 2025",
    points: [
      "Supported the digitization of internal reporting and process documentation workflows, improving accessibility and organization of operational records and reducing manual process friction by an estimated 25%.",
    ],
  },
  {
    role: "Frontend Developer (Contract)",
    org: "HBB.Chat — Remote",
    period: "Jan 2023 – Jan 2025",
    points: [
      "Contributed to an entertainment-focused product centered on streamer and fan engagement, gifting-style interactions, and participation flows for a community-driven app experience.",
      "Built responsive user-facing and dashboard interfaces in React, focusing on usability, authenticated flows, state-driven interactions, and product consistency across screens for engagement workflows designed around 100+ active user scenarios.",
      "Integrated backend-connected features and role-aware UI behavior to support engagement workflows and monetization-oriented product interactions, using AI-assisted review and debugging to speed up UI iteration by an estimated 30%.",
    ],
  },
  {
    role: "Frontend / Product Development Contributions",
    org: "Hiofu — Remote (Project-Based)",
    period: "2022 – 2023",
    points: [
      "Supported frontend product delivery and implementation across web application features, contributing to interface development, product workflows, and overall user experience execution.",
      "Worked within product requirements to translate ideas into functional UI flows, reusable components, and API-connected frontend experiences, helping move concepts into working interfaces faster through AI-assisted implementation support.",
    ],
  },
];

export const impactHighlights = [
  "Delivered 3+ portfolio-backed product experiences spanning dashboard, learning, and workflow-focused interfaces for business and user-facing use cases.",
  "Used AI-assisted delivery workflows to speed up planning, scaffolding, debugging, and iteration by an estimated 40% to 60% across frontend implementation tasks.",
  "Built interfaces and frontend systems designed around authenticated flows, reusable components, API-driven screens, and admin-style dashboards.",
  "Developed products and designs structured for 100+ to 500+ user scale scenarios including dashboards, content workflows, learning flows, and business operations interfaces.",
];

export const projects = [
  {
    title: "Lendsqr Dashboard Replica",
    blurb:
      "Built a structured admin dashboard replica with user management views, reusable UI sections, filtering patterns, and state-aware data presentation, simulating workflows suitable for 500+ user records and dashboard-heavy product use cases.",
    tags: ["React", "TypeScript", "Dashboard"],
    href: "https://olatunde-iyanuoluwa-olayemi-lendsqr-fe-test.vercel.app/",
    image: "/images/lendsqr.JPG",
    problem:
      "Admin dashboards for fintech products drown under 500+ user records with no way to filter, sort, or trust what you're seeing. I wanted to rebuild the exact friction of Lendsqr's user-management flow so I could practice the parts that are hard — pagination that doesn't break state, filter chips that compose, and detail views that load without flicker.",
    approach:
      "I structured the app around a URL-driven filter state so filters survive refresh and share, and used a small reducer to keep pagination, search, and chip state in sync. Every table row was memoised per row id so re-filters don't re-render unrelated rows. Reusable UI primitives (StatCard, UserRow, FilterChip) were extracted before the second screen was built — not after.",
    hardPart:
      "The hardest bug was state drift between the URL and the table when the user paginated while a filter was mid-debounce. The fix was to move filter changes to a single reducer action that resets pagination atomically, then re-derive the URL with replaceState instead of pushState so back-button navigation wasn't polluted.",
    result:
      "Live at https://olatunde-iyanuoluwa-olayemi-lendsqr-fe-test.vercel.app/ — the dashboard renders 500 mock users with per-row state, URL-shareable filters, and no layout shift during filter changes.",
    different:
      "If I rebuilt it today, I'd colocate the URL sync in a single custom hook (useFilterState) instead of a reducer plus effect, and add optimistic row expansion so detail panels feel instant instead of waiting on the mock fetch.",
    relatedPost: "react-query",
  },
  {
    title: "TrueMinds Frontend Deliverable",
    blurb:
      "Developed a polished frontend deliverable with reusable modules, responsive layouts, and a maintainable component structure for a workflow-driven product experience, using AI-assisted planning and iteration to reduce development friction.",
    tags: ["Next.js", "Tailwind", "UI Systems"],
    href: "https://trueminds-frontend-deliverable-olatunde-olayemi.vercel.app/",
    image: "/images/truemind.png",
    problem:
      "The client needed a marketing-grade frontend that still felt like a product, not a brochure. Their existing pages were copy-heavy with no clear visual hierarchy, and the team had no shared component vocabulary — every screen was bespoke.",
    approach:
      "I started by extracting the component primitives the design would need (Button, Section, Card, Headline, Badge, FormField) and only then built the screens. Layouts were built with a strict 12-column mental model, and every heading was sized from one scale so the page had vertical rhythm without me eyeballing line heights.",
    hardPart:
      "The difficult part was resisting the urge to over-engineer. I kept the data layer trivial — no state management library, no fetching abstraction — because the page didn't need them. The discipline was saying no to patterns that looked impressive but added weight.",
    result:
      "Live at https://trueminds-frontend-deliverable-olatunde-olayemi.vercel.app/ — a fully responsive marketing-and-product hybrid deliverable that ships as pure static HTML/CSS with no client-side JavaScript beyond a couple of micro-interactions.",
    different:
      "I'd add a tokens file (spacing, type scale, color) so the client's team could extend the system after handoff. Right now the design lives in Tailwind classes spread across components — good for me, harder for whoever inherits it.",
    relatedPost: "tailwind-tips",
  },
  {
    title: "Team Papa LMS Style Platform",
    blurb:
      "Implemented a learning platform style interface combining dashboard structure, content organization, and stateful user interactions, with frontend patterns applicable to products serving 100+ learners or internal users.",
    tags: ["React", "LMS", "State"],
    href: "https://team-papa-frontend-march-1.vercel.app",
    image: "/images/Team.png",
    problem:
      "Learning platforms break when they try to be everything: course catalog, dashboard, content player, and progress tracker at once. I wanted to build a lean LMS frontend that made the primary action — 'keep learning' — obvious on every screen.",
    approach:
      "I organised the app around three durable entities (course, lesson, progress) and let every screen derive from those, rather than building per-screen state. Content was rendered through a single card component with a variant prop, and progress was stored via a lightweight context so any screen could read it without prop-drilling.",
    hardPart:
      "The tricky part was the lesson player — keeping the sidebar in sync with the current lesson while the user navigated with browser back/forward. I fixed it by making the active lesson a URL segment rather than local state, so history navigation and player state stayed aligned.",
    result:
      "Live at https://team-papa-frontend-march-1.vercel.app — a stateful LMS style interface that holds its layout at 100+ learner scenarios without state desync between the sidebar and player.",
    different:
      "I'd add a real progress persistence layer (localStorage or a thin API) so learners don't lose position on refresh — the current build resets progress per session, which is fine for a portfolio but not for production.",
    relatedPost: "nextjs-16",
  },
];

export const education = [
  { title: "B.Sc. Pure & Applied Chemistry", org: "University of Lagos, Lagos, Nigeria", period: "2020 – 2024", note: "CGPA: 4.25/5.0" },
  { title: "Diploma in Pharmacy", org: "University of Lagos, Lagos, Nigeria", period: "2018 – 2019" },
  { title: "Secondary School Education (WASSCE)", org: "St. Thomas’ Secondary, Kano, Nigeria", period: "Sep 2012 – Jun 2018" },
  { title: "Primary School Education", org: "Benin International School, Kano, Nigeria", period: "Sep 2006 – Aug 2012" },
];

export const certifications = [
  "Responsive Web Design — freeCodeCamp",
  "Winner, Prof. Alo Organic Chemistry Competition (2021)",
];

export const impact = [
  {
    org: "Y-Squared Tutorials",
    role: "Founder & Lead Tutor",
    location: "Lagos, Nigeria",
    period: "2019 – Present",
    logo: "/images/y-squared.png",
    heroImage: "/images/tutorial.png",
    description:
      "Y-Squared Tutorials is an academic initiative I founded to help secondary school students master Mathematics, Chemistry, and Biology. Although not tech-based, this work sharpened my ability to teach, mentor, and communicate complex ideas clearly.",
    highlights: [
      "🎓 100+ students mentored",
      "✅ 30+ students gained admission into Nigerian universities (Medicine, Engineering, and Science)",
      "👨‍🏫 Conducted 1-on-1 and group tutorials weekly for 6+ years",
      "✍️ Created custom revision notes, WAEC/UTME strategies, and exam prep drills",
    ],
    focus: ["Mathematics", "Chemistry", "Biology", "WAEC Prep", "UTME Prep"],
    quote: "Y-Squared wasn't just about academics — it was about helping young people believe in their potential.",
    outcome: "Transforming academic performance and building confidence in STEM subjects",
  },
  {
    org: "Street Kids Matter",
    role: "Academic Tutor",
    location: "Nigeria (Non-Governmental Organization)",
    period: "Present",
    logo: "/images/skm.png",
    description:
      "Street Kids Matter (SKM) is a highly respected NGO dedicated to educating street-involved children. I work as an academic tutor, focusing on rebuilding academic confidence through storytelling and visual aids in basic sciences. My focus is on helping these children become academically ready for school, ensuring they don't fall behind even with their challenging circumstances. This work is under the guidance and leadership of Mrs. Ajibola Malakiu.",
    highlights: [
      "🧬 Simplified science concepts for underprivileged youth",
      "🎥 Used sketches, charts, and analogies to overcome educational gaps",
      "💬 Built trust and engagement in safe learning environments",
      "🌟 Helped children transition from fear to curiosity in learning",
    ],
    focus: ["Mathematics", "English", "History", "Languages", "National Development", "Basic Sciences"],
    quote: "Teaching here reminded me that education is not a privilege — it's a lifeline.",
    outcome: "Providing hope and educational opportunities to street-involved children, under the guidance of Mrs. Ajibola Malakiu",
    video: "https://youtu.be/pZRK0jCDuDM?si=EmIzoraw2p4ZWhS2",
  },
];

export const impactStats = [
  { value: "100+", label: "Students Mentored" },
  { value: "30+", label: "University Admissions" },
  { value: "1,000+", label: "Tutorial Hours" },
  { value: "6+", label: "Years Teaching" },
];

export const blogPosts = [
  { title: "Best Practices for React Performance", date: "January 10, 2026", excerpt: "Learn how to optimize your React applications for better speed and user experience.", tags: ["React", "Performance", "JavaScript"], slug: "react-performance" },
  { title: "Building Accessible Web Applications", date: "January 2, 2026", excerpt: "A comprehensive guide to creating inclusive and accessible web experiences for all users.", tags: ["Accessibility", "Web Development", "Best Practices"], slug: "accessible-web" },
  { title: "Getting Started with Next.js 16", date: "January 1, 2026", excerpt: "Explore the latest features and improvements in Next.js 16 for modern web development.", tags: ["Next.js", "React", "Web Development"], slug: "nextjs-16" },
  { title: "From Chemical Reactions to Code: How Night Practice Changed My Life", date: "June 15, 2025", excerpt: "How my background in Chemistry shaped my discipline as a developer, and why late-night coding sessions became my path to growth.", tags: ["Personal Journey", "Career Transition", "Learning"], slug: "chemical-reactions-to-code" },
  { title: "Solving Real Problems in Nigeria with Code — One App at a Time", date: "June 14, 2025", excerpt: "How software development is quietly transforming lives across Nigeria, from healthcare and education to transportation.", tags: ["Social Impact", "Nigeria", "Tech for Good"], slug: "solving-real-problems" },
  { title: "Beyond Code — Teaching, Mentoring, and Nurturing Young Minds in Science", date: "June 13, 2025", excerpt: "How teaching science shaped my approach to development and why mentorship remains a core part of my journey.", tags: ["Education", "Mentorship", "Teaching"], slug: "beyond-code" },
  { title: "Why I Still Teach: Building Young Scientists and Empowering the Streets", date: "June 5, 2025", excerpt: "My journey through Y-Squared Tutorials and Street Kids Matter, and why teaching remains central to who I am.", tags: ["Mentorship", "Education", "Impact"], slug: "why-i-still-teach" },
  { title: "Understanding React Query in 10 Minutes", date: "May 20, 2025", excerpt: "A beginner-friendly breakdown of React Query and how it simplifies data fetching in modern React applications.", tags: ["Frontend", "React", "Data Fetching"], slug: "react-query" },
  { title: "Deploying a Node.js App on Render", date: "May 15, 2025", excerpt: "Step-by-step guide to deploying your Node.js application on Render from local development to production.", tags: ["Deployment", "Node.js", "DevOps"], slug: "nodejs-render" },
  { title: "Tailwind CSS Tips You Might Not Know", date: "May 10, 2025", excerpt: "Practical tricks and lesser-known features to level up your Tailwind CSS usage and write cleaner, faster styles.", tags: ["UI/UX", "CSS", "Productivity"], slug: "tailwind-tips" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/olatundeolayemi" },
  { label: "LinkedIn", href: "http://linkedin.com/in/olatunde-olayemi" },
  { label: "Email", href: "mailto:olayemiiyanu193@gmail.com" },
];

export const contactLinks = [
  { label: "WhatsApp", href: "https://wa.me/2347048669680", desc: "Chat on WhatsApp" },
  { label: "LinkedIn", href: "http://linkedin.com/in/olatunde-olayemi", desc: "Connect professionally" },
  { label: "GitHub", href: "https://github.com/olatundeolayemi", desc: "See the code" },
  { label: "Gmail", href: "mailto:olayemiiyanu193@gmail.com", desc: "Send an email" },
];

export const now = {
  heading: "Now",
  items: [
    { label: "Building", value: "A Next.js dashboard with streaming AI responses and per-row optimistic updates." },
    { label: "Learning", value: "Server Actions boundaries and the trade-offs between RSC payload size and client interactivity." },
    { label: "Reading", value: "Designing Data-Intensive Applications — slowly, with a notebook." },
    { label: "Open to", value: "Frontend or full-stack roles where the problems are still a bit fuzzy." },
  ],
};
