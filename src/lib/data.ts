import type {
  EducationEntry,
  Experience,
  NavLink,
  Project,
  SkillGroup,
  SocialLink,
} from "@/types";

export const PERSONAL = {
  name: "Priyanshu Ranjan",
  handle: "priyanshu-ranjan",
  role: "Software Engineer",
  roleLong: "Software Engineer · Full Stack Developer · AI Enthusiast",
  tagline:
    "I build fast, reliable software — from role-based systems that cut processing time in half, to AI tools that turn messy input into something useful.",
  location: "India",
  email: "priyanshu022r@gmail.com",
  resumeUrl: "/resume.pdf",
  availability: "Open to full-time SWE roles",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/P20-coder",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/priyanshu-ranjan-4627a4279/",
    icon: "linkedin",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Priyanshu-R_20/",
    icon: "leetcode",
  },
  {
    label: "Email",
    href: `mailto:${PERSONAL.email}`,
    icon: "mail",
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: "ccl",
    role: "Web Development Intern",
    org: "Central Coalfields Limited",
    period: "2025",
    summary:
      "Designed and shipped a role-based record management system used to replace a manual, paper-heavy workflow.",
    points: [
      "Built role-based access control so clerks, officers, and admins each see only what they need",
      "Reduced record processing time by 30% by digitizing a previously manual workflow",
      "Worked directly with end users to shape the UI around how they actually process records",
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: "kiit",
    degree: "B.Tech, Computer Science & Engineering",
    institution: "KIIT",
    period: "2022 — 2026",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Express", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "Postman", "Linux"],
  },
  {
    id: "ai",
    label: "AI / ML",
    items: ["Prompt Engineering", "Speech-to-Text APIs", "NLP basics"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "voice-translator",
    title: "AI Voice Translator",
    slug: "ai-voice-translator",
    tag: "AI",
    description:
      "A real-time voice translation tool that captures spoken input, transcribes it, and translates it across languages.",
    problem:
      "Cross-language conversation tools are often clunky or text-first — I wanted something that felt closer to a live conversation.",
    impact:
      "Built an end-to-end pipeline from audio capture to transcription to translated output.",
    stack: ["Python", "Speech-to-Text API", "Translation API"],
    repoUrl: "https://github.com/P20-coder/AI_Voice_Translator",
    status: "shipped",
    featured: true,
  },
  {
    id: "resume-analyzer",
    title: "Resume Analyzer",
    slug: "resume-analyzer",
    tag: "AI",
    description:
      "Parses uploaded resumes and scores them against a target role, surfacing gaps and improvement suggestions.",
    problem:
      "Most candidates don't get structured feedback on their resume before it reaches a recruiter's desk.",
    impact:
      "Automated resume parsing and keyword/skill-gap analysis to give candidates actionable feedback.",
    stack: ["Python", "NLP", "Flask"],
    repoUrl: "https://github.com/P20-coder/Resume-Analyzer",
    status: "shipped",
    featured: true,
  },
  {
    id: "task-management",
    title: "Task Management System",
    slug: "task-management-system",
    tag: "Full Stack",
    description:
      "A full CRUD task manager with authentication, task states, and a clean multi-user workflow.",
    problem:
      "Wanted a complete, production-style CRUD app covering auth, persistence, and real state management — not a toy demo.",
    impact:
      "Implemented full authentication, task lifecycle states, and persistent storage end to end.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    repoUrl: "https://github.com/P20-coder/Task-Management-Syste-",
    status: "shipped",
    featured: true,
  },
  {
    id: "cricket-dream-team",
    title: "Cricket Dream Team Analyzer",
    slug: "cricket-dream-team-analyzer",
    tag: "Data",
    description:
      "Analyzes player stats to help assemble an optimal fantasy cricket lineup based on recent form.",
    problem:
      "Fantasy team selection is usually gut-feel; this pulls it toward data.",
    impact:
      "Built scoring logic that ranks players by recent performance to guide lineup decisions.",
    stack: ["Python", "Pandas", "Data Analysis"],
    repoUrl: "https://github.com/P20-coder/Cricket-Dream-Team-Analyzer",
    status: "shipped",
    featured: true,
  },
  {
    id: "tweet-sentiment-stock",
    title: "Tweet Sentiment & Stock Prediction",
    slug: "tweet-x-sentiment-analysis-and-stock-prediction",
    tag: "AI",
    description:
      "A machine learning model that analyzes tweet sentiment to help predict stock price movement for a company.",
    problem:
      "Market sentiment shows up on social media before it shows up in price data — wanted to test whether that signal was usable.",
    impact:
      "Used SentimentIntensityAnalyzer with NLTK and scikit-learn to score tweet sentiment, then aggregated and visualized results with Pandas and Matplotlib to correlate sentiment with stock movement.",
    stack: ["Python", "Scikit-Learn", "NLTK", "Pandas", "Matplotlib"],
    repoUrl:
      "https://github.com/P20-coder/Tweet_X-Sentiment-Analysis-and-Stock-Prediction",
    status: "shipped",
    featured: false,
  },
  {
    id: "pizza-sales-sql",
    title: "Pizza Sales SQL Analysis",
    slug: "pizza-sales-sql",
    tag: "SQL",
    description:
      "A SQL-driven analysis of pizza sales data — revenue trends, best sellers, and order patterns.",
    problem:
      "Wanted to demonstrate real query design: joins, aggregation, and window functions on a realistic dataset.",
    impact:
      "Wrote analytical SQL queries surfacing revenue trends and top-performing products.",
    stack: ["SQL", "MySQL"],
    repoUrl: "https://github.com/P20-coder/Pizza_sales-SQL",
    status: "shipped",
    featured: false,
  },
];
