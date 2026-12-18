export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  image: string;
  tagline: string;
  bio: string;
  quote: string;
  portfolio: { home: string; work: string; impact: string; blog: string };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  role: string;
  organization: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  featured: boolean;
  role?: string;
  problem?: string;
  features?: string[];
  image?: string;
  liveUrl?: string;
  codeUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Education {
  qualification: string;
  institution: string;
  start: string;
  end: string;
  details?: string[];
}

export interface Certification {
  title: string;
  year: string;
}

export interface Impact {
  title: string;
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  focusAreas: string[];
  quote: string;
  outcome: string;
  image?: string;
  videoUrl?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO 8601 date (YYYY-MM-DD). */
  date: string;
  tags: string[];
  url: string;
}

export type ContactPlatform =
  | "whatsapp"
  | "linkedin"
  | "github"
  | "email"
  | "youtube";

export interface ContactLink {
  platform: ContactPlatform;
  label: string;
  href: string;
}

const PORTFOLIO_URL = "https://v0-olatundeiyanu.vercel.app";
const GITHUB_URL = "https://github.com/olatundeolayemi";
const LINKEDIN_URL = "http://linkedin.com/in/olatunde-olayemi";
const YOUTUBE_URL = "https://youtu.be/pZRK0jCDuDM?si=EmIzoraw2p4ZWhS2";

export const profile: Profile = {
  name: "Iyanu Olayemi",
  role: "Full-Stack Developer & Educator",
  location: "Lagos, Nigeria",
  email: "olayemiiyanu006@gmail.com",
  image: "/images/iyanu.png",
  tagline:
    "A full-stack software developer who enjoys turning complex challenges into simple, intuitive, and scalable software solutions.",
  bio: "With a background in Chemistry and a strong foundation in JavaScript/TypeScript, I bridge logic and creativity to build seamless digital experiences. I specialize in developing full-featured web applications using React, Next.js, Node.js, and PostgreSQL, focusing on clean code, responsive UIs, and maintainable backend systems.",
  quote:
    "Technology should empower, not overwhelm. My goal is to build solutions that do exactly that.",
  portfolio: {
    home: PORTFOLIO_URL,
    work: `${PORTFOLIO_URL}/work`,
    impact: `${PORTFOLIO_URL}/impact`,
    blog: `${PORTFOLIO_URL}/blog`,
  },
};

export const navigation: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Impact", href: "/impact" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const stats: Stat[] = [
  { value: "100+", label: "Students Mentored" },
  { value: "30+", label: "University Admissions" },
  { value: "1,000+", label: "Tutorial Hours" },
  { value: "6+", label: "Years Teaching" },
];

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    organization: "Self-Directed Projects",
    start: "July 2023",
    end: "January 2025",
    highlights: [
      "Built a scalable backend API using Node.js and NestJS, reducing inefficiencies by 30%",
      "Designed a responsive dashboard with React.js, enhancing user engagement by 25%",
      "Developed a secured multi-user authentication system with role-based access",
    ],
  },
  {
    role: "Intern Analytical Chemist",
    organization: "Central Research and Reference Laboratory",
    start: "April 2021",
    end: "November 2022",
    highlights: [
      "Conducted chemical analysis on 60+ raw materials monthly, achieving 100% ISO compliance",
      "Operated advanced equipment: UV-Vis Spectrophotometer, Atomic Absorption Spectrophotometer",
      "Prepared 25+ detailed reports, streamlining compliance audits by 20%",
    ],
  },
  {
    role: "Education Tutor",
    organization: "Educationist Nigeria",
    start: "November 2019",
    end: "August 2024",
    highlights: [
      "Coached UTME prospective students with 89% success rate in JAMB exams",
      "Delivered tutoring for A-levels and IGCSE with 92% placement rate in top universities",
      "Provided Direct Entry coaching with 86% success rate",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "LOSODE",
    role: "Full-Stack Developer",
    problem:
      "Underrepresented African fashion entrepreneurs lack tools and global market access",
    description:
      "A tech-enabled marketplace empowering local designers with tools for global reach while promoting sustainable practices and African heritage. Dismantles industry barriers by connecting traditional African styles with contemporary global trends.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    featured: true,
    liveUrl: "https://losode-home-homepage.vercel.app/",
    codeUrl: `${GITHUB_URL}/losode-home-homepage`,
  },
  {
    title: "Saint Community Reporting App",
    role: "Full-Stack Developer",
    problem: "Manual reporting was time-consuming and disorganized",
    description:
      "A robust reporting system for church activities (daily, weekly, monthly), study groups, and attendance—admin can monitor metrics in real-time",
    features: [
      "Role-based access control",
      "PDF report generation",
      "Offline support",
      "Secure authentication (JWT)",
      "Backup & restore system",
    ],
    stack: ["React", "NestJS", "PostgreSQL", "Tailwind"],
    featured: true,
    liveUrl: "https://pako-obadiah-report.vercel.app/",
    codeUrl: `${GITHUB_URL}/saint-community-app`,
  },
  {
    title: "HBB.Chat",
    role: "Full-Stack Developer",
    problem: "Need for seamless real-time communication",
    description:
      "A fully functional messaging app with live group chat, typing indicators, and file sharing",
    features: [
      "Live group chat",
      "Typing indicators",
      "File sharing support",
      "Express + Socket.io server",
    ],
    stack: ["React", "Node.js", "Express", "WebSocket", "Socket.io"],
    featured: true,
    image: "/images/hbb.png",
  },
  {
    title: "E-Commerce Backend System",
    description:
      "Developed backend architecture with Node.js and PostgreSQL supporting 200+ users",
    stack: ["Node.js", "PostgreSQL"],
    featured: false,
  },
  {
    title: "Inventory Management App",
    description:
      "Built web app using React.js and NestJS, improving inventory accuracy by 40%",
    stack: ["React", "NestJS"],
    featured: false,
  },
  {
    title: "Laboratory Quality Analysis",
    description:
      "Developed novel chemical analysis methodology reducing analysis time by 15% and improving accuracy by 10%",
    stack: [],
    featured: false,
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Python", "JavaScript", "Java", "TypeScript"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "TypeScript"],
  },
  {
    category: "Databases & DevOps",
    items: ["PostgreSQL", "MongoDB", "Docker", "Kubernetes", "Git"],
  },
  {
    category: "Chemical Analysis",
    items: [
      "UV-Vis Spectroscopy",
      "Atomic Absorption Spectroscopy",
      "Chromatography",
      "Solid Phase Extraction",
    ],
  },
  {
    category: "Quality Assurance",
    items: [
      "ISO Compliance",
      "Quality Control Processes",
      "Environmental Waste Reduction",
      "Laboratory Safety",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Technical Documentation",
      "Cross-functional Collaboration",
      "Agile/Scrum Practices",
      "Mentorship & Knowledge Sharing",
    ],
  },
];

export const education: Education[] = [
  {
    qualification: "B.Sc. Pure and Applied Chemistry",
    institution: "University of Lagos, Nigeria",
    start: "January 2020",
    end: "July 2024",
    details: [
      "CGPA: 4.24/5.00",
      "Participated in Prof. Alo Organic Chemistry Competition (2021)",
    ],
  },
  {
    qualification: "Diploma in Pharmacy",
    institution: "University of Lagos, Nigeria",
    start: "September 2018",
    end: "June 2019",
  },
];

export const certifications: Certification[] = [
  { title: "Prof. Alo Organic Chemistry Competition", year: "2021" },
];

export const impact: Impact[] = [
  {
    title: "Y-Squared Tutorials",
    role: "Founder & Lead Tutor",
    location: "Lagos, Nigeria",
    period: "2019 – Present",
    description:
      "Y-Squared Tutorials is an academic initiative I founded to help secondary school students master Mathematics, Chemistry, and Biology. Although not tech-based, this work sharpened my ability to teach, mentor, and communicate complex ideas clearly.",
    highlights: [
      "100+ students mentored",
      "30+ students gained admission into Nigerian universities (Medicine, Engineering, and Science)",
      "Conducted 1-on-1 and group tutorials weekly for 6+ years",
      "Created custom revision notes, WAEC/UTME strategies, and exam prep drills",
    ],
    focusAreas: [
      "Mathematics",
      "Chemistry",
      "Biology",
      "WAEC Prep",
      "UTME Prep",
    ],
    quote:
      "Y-Squared wasn't just about academics — it was about helping young people believe in their potential.",
    outcome:
      "Transforming academic performance and building confidence in STEM subjects",
  },
  {
    title: "Street Kids Matter",
    role: "Academic Tutor",
    location: "Nigeria (Non-Governmental Organization)",
    period: "Present",
    description:
      "Street Kids Matter (SKM) is a highly respected NGO dedicated to educating street-involved children. I work as an academic tutor, focusing on rebuilding academic confidence through storytelling and visual aids in basic sciences. My focus is on helping these children become academically ready for school, ensuring they don't fall behind even with their challenging circumstances. This work is under the guidance and leadership of Mrs. Ajibola Malakiu.",
    highlights: [
      "Simplified science concepts for underprivileged youth",
      "Used sketches, charts, and analogies to overcome educational gaps",
      "Built trust and engagement in safe learning environments",
      "Helped children transition from fear to curiosity in learning",
    ],
    focusAreas: [
      "Mathematics",
      "English",
      "History",
      "Languages",
      "National Development",
      "Basic Sciences",
    ],
    quote:
      "Teaching here reminded me that education is not a privilege — it's a lifeline.",
    outcome:
      "Providing hope and educational opportunities to street-involved children, under the guidance of Mrs. Ajibola Malakiu",
    image: "/images/skm.png",
    videoUrl: YOUTUBE_URL,
  },
];

/** Newest first. */
export const blogPosts: BlogPost[] = [
  {
    slug: "react-performance-tips",
    title: "Best Practices for React Performance",
    excerpt:
      "Learn how to optimize your React applications for better speed and user experience.",
    date: "2026-01-10",
    tags: ["React", "Performance", "JavaScript"],
  },
  {
    slug: "web-accessibility-guide",
    title: "Building Accessible Web Applications",
    excerpt:
      "A comprehensive guide to creating inclusive and accessible web experiences for all users.",
    date: "2026-01-02",
    tags: ["Accessibility", "Web Development", "Best Practices"],
  },
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    excerpt:
      "Explore the latest features and improvements in Next.js 16 for modern web development.",
    date: "2026-01-01",
    tags: ["Next.js", "React", "Web Development"],
  },
  {
    slug: "from-chemical-reactions-to-code",
    title:
      "From Chemical Reactions to Code: How Night Practice Changed My Life",
    excerpt:
      "How my background in Chemistry shaped my discipline as a developer, and why late-night coding sessions became my path to growth.",
    date: "2025-06-15",
    tags: ["Personal Journey", "Career Transition", "Learning"],
  },
  {
    slug: "solving-real-problems-in-nigeria",
    title: "Solving Real Problems in Nigeria with Code — One App at a Time",
    excerpt:
      "How software development is quietly transforming lives across Nigeria, from healthcare and education to transportation.",
    date: "2025-06-14",
    tags: ["Social Impact", "Nigeria", "Tech for Good"],
  },
  {
    slug: "beyond-code-teaching-mentoring",
    title:
      "Beyond Code — Teaching, Mentoring, and Nurturing Young Minds in Science",
    excerpt:
      "How teaching science shaped my approach to development and why mentorship remains a core part of my journey.",
    date: "2025-06-13",
    tags: ["Education", "Mentorship", "Teaching"],
  },
  {
    slug: "why-i-still-teach",
    title:
      "Why I Still Teach: Building Young Scientists and Empowering the Streets",
    excerpt:
      "My journey through Y-Squared Tutorials and Street Kids Matter, and why teaching remains central to who I am.",
    date: "2025-06-05",
    tags: ["Mentorship", "Education", "Impact"],
  },
  {
    slug: "understanding-react-query",
    title: "Understanding React Query in 10 Minutes",
    excerpt:
      "A beginner-friendly breakdown of React Query and how it simplifies data fetching in modern React applications.",
    date: "2025-05-20",
    tags: ["Frontend", "React", "Data Fetching"],
  },
  {
    slug: "deploying-nodejs-on-render",
    title: "Deploying a Node.js App on Render",
    excerpt:
      "Step-by-step guide to deploying your Node.js application on Render from local development to production.",
    date: "2025-05-15",
    tags: ["Deployment", "Node.js", "DevOps"],
  },
  {
    slug: "tailwind-css-tips",
    title: "Tailwind CSS Tips You Might Not Know",
    excerpt:
      "Practical tricks and lesser-known features to level up your Tailwind CSS usage and write cleaner, faster styles.",
    date: "2025-05-10",
    tags: ["UI/UX", "CSS", "Productivity"],
  },
].map((post) => ({ ...post, url: `${PORTFOLIO_URL}/blog/${post.slug}` }));

export const socials: ContactLink[] = [
  { platform: "github", label: "GitHub", href: GITHUB_URL },
  { platform: "linkedin", label: "LinkedIn", href: LINKEDIN_URL },
  { platform: "youtube", label: "YouTube", href: YOUTUBE_URL },
];

export const contactLinks: ContactLink[] = [
  {
    platform: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/2347048669680",
  },
  { platform: "linkedin", label: "LinkedIn", href: LINKEDIN_URL },
  { platform: "github", label: "GitHub", href: GITHUB_URL },
  {
    platform: "email",
    label: "Email",
    href: "mailto:olayemiiyanu193@gmail.com",
  },
  { platform: "youtube", label: "YouTube", href: YOUTUBE_URL },
];

export const coreValues: { icon: string; title: string; desc: string }[] = [
  { icon: "💡", title: "Simplicity", desc: "Clear, focused solutions that users love" },
  { icon: "🤝", title: "Collaboration", desc: "Team-first mindset, building together" },
  { icon: "📈", title: "Growth", desc: "Continuous learning and improvement" },
  { icon: "🔐", title: "Responsibility", desc: "Secure code, data protection, quality" },
];

export const impactHighlights: string[] = [
  "Delivered 3+ portfolio-backed product experiences spanning dashboard, learning, and workflow-focused interfaces for business and user-facing use cases.",
  "Used AI-assisted delivery workflows to speed up planning, scaffolding, debugging, and iteration by an estimated 40% to 60% across frontend implementation tasks.",
  "Built interfaces and frontend systems designed around authenticated flows, reusable components, API-driven screens, and admin-style dashboards.",
  "Developed products and designs structured for 100+ to 500+ user scale scenarios including dashboards, content workflows, learning flows, and business operations interfaces.",
];

export const impactStats: Stat[] = [
  { value: "100+", label: "Students Mentored" },
  { value: "30+", label: "University Admissions" },
  { value: "1,000+", label: "Tutorial Hours" },
  { value: "6+", label: "Years Teaching" },
];
