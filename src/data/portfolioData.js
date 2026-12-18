export const personalInfo = {
  name: "Sunandan Ghosh",
  title: "Full Stack Developer (MEAN / MERN)",
  experienceYears: "1.5+",
  tagline: "Building scalable production web apps & AI-integrated platforms",
  location: "Kolkata, West Bengal, India",
  email: "sunandan.ghosh16@gmail.com",
  phone: "+91 9564714174",
  cgpa: "9.0 / 10",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    leetcode: "https://leetcode.com",
    email: "mailto:sunandan.ghosh16@gmail.com"
  },
  bio: `Full Stack Developer with 1.5 years of professional experience building production web applications using Angular, React, Node.js, Express, and MongoDB. Specialized in delivering AI-powered features with the ChatGPT API, engineering robust RESTful APIs, and developing modular UI component libraries. Seeking a full stack role to deepen backend architecture and cloud-native systems expertise.`
};

export const stats = [
  { label: "Years Experience", value: "1.5+" },
  { label: "Production Projects", value: "3+" },
  { label: "B.Tech CGPA", value: "9.0 / 10" },
  { label: "Tech Stack", value: "MEAN / MERN" },
];

export const skillCategories = [
  {
    category: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "React.js", level: "Advanced" },
      { name: "Angular", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "HTML5 / CSS3", level: "Expert" },
      { name: "SCSS / SASS", level: "Intermediate" },
      { name: "Bootstrap & Tailwind", level: "Advanced" },
    ]
  },
  {
    category: "Backend & APIs",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "RESTful API Architecture", level: "Advanced" },
      { name: "Swagger / OpenAPI", level: "Intermediate" },
      { name: "Java", level: "Intermediate" },
      { name: "Python", level: "Intermediate" },
    ]
  },
  {
    category: "Databases & Storage",
    icon: "Database",
    skills: [
      { name: "MongoDB & Mongoose", level: "Advanced" },
      { name: "Schema Design & Indexing", level: "Advanced" },
      { name: "SQL", level: "Intermediate" },
    ]
  },
  {
    category: "AI & Modern Tools",
    icon: "Cpu",
    skills: [
      { name: "ChatGPT API Integration", level: "Advanced" },
      { name: "GitHub Copilot", level: "Advanced" },
      { name: "Google Gemini", level: "Intermediate" },
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Postman", level: "Advanced" },
      { name: "Jira & Agile", level: "Intermediate" },
      { name: "VS Code", level: "Expert" },
    ]
  }
];

export const experience = [
  {
    role: "Software Developer",
    company: "Selegic India Private Limited",
    location: "Kolkata, WB",
    period: "05/2025 – Present",
    type: "Full-time",
    summary: "Driving frontend and backend engineering for ENCYE, a unified social learning, collaboration, and professional community platform.",
    highlights: [
      "Built responsive, component-based interfaces in Angular, TypeScript, HTML5, SCSS, and Bootstrap for the ENCYE flagship platform.",
      "Developed robust RESTful APIs in Node.js and Express.js, with optimized MongoDB schema design supporting articles, short videos, training modules, and discussions.",
      "Engineered 10+ reusable Angular UI components (article listing, details view, training and module management), cutting code duplication across teams.",
      "Diagnosed and resolved cross-browser compatibility, responsive layout, and web accessibility issues, achieving unified UI performance across Chrome, Firefox, Safari, and Edge."
    ],
    tech: ["Angular", "TypeScript", "Node.js", "Express.js", "MongoDB", "SCSS", "Bootstrap"]
  }
];

export const projects = [
  {
    id: "encye",
    title: "ENCYE — Social Learning Platform",
    subtitle: "Enterprise Learning & Community Ecosystem",
    period: "05/2025 – Present",
    company: "Selegic India Private Limited",
    category: "Enterprise / EdTech",
    liveUrl: "https://app.encye.com",
    featured: true,
    description: "A full-stack MEAN platform unifying structured learning, content publishing, and professional networking into a single collaborative ecosystem for organizations and professionals.",
    points: [
      "Personalized Home Feed: Engineered an intelligent feed algorithm aggregating posts, articles, videos, and community updates for real-time engagement.",
      "Bite-Sized & Long-Form Learning: Built micro-video modules and collaborative articles with category-flow navigation.",
      "Interactive Training Suite: Developed multi-chapter course player, MCQ assessments, enrollment management, and progress tracking.",
      "Moderated Communities: Designed topic-based communities with role-based admin permissions, review workflows before publishing, and an interactive lexicon feature."
    ],
    tech: ["MongoDB", "Express.js", "Angular", "Node.js", "SCSS", "REST APIs"],
    gradient: "from-zinc-800 to-zinc-950"
  },
  {
    id: "agentic-article",
    title: "Agentic Article — AI Content Generation",
    subtitle: "Domain-Aware LLM Publishing Platform",
    period: "12/2025 – 07/2026",
    company: "Selegic India Private Limited",
    category: "AI & Full Stack",
    liveUrl: "https://agentic-article.selegic.com/",
    featured: true,
    description: "An AI-powered publishing platform generating authoritative domain-specific articles using the ChatGPT API by blending multiple Subject Matter Expert (SME) personas.",
    points: [
      "Multi-Domain SME Synthesis: Engineered prompt pipeline combining diverse domain contexts into coherent, accurate technical articles.",
      "Dynamic Editor Persona: Designed an Editor style controller with default aesthetic fallbacks for effortless tone customisation.",
      "Contextual Title Generation: Automated smart headline suggestions for every article draft.",
      "Full Management Console: Built complete CRUD with active/deactivate toggle states for SME profiles and editorial presets.",
      "Full Stack Integration: Bridged React frontend with Node/Python micro-services orchestrating OpenAI ChatGPT API calls."
    ],
    tech: ["React.js", "Node.js", "ChatGPT API", "MongoDB", "Python", "REST APIs"],
    gradient: "from-zinc-900 to-black"
  },
  {
    id: "yelow-pages",
    title: "YELOW PAGES — Book Donation & Exchange",
    subtitle: "Community Book Sharing Platform",
    period: "12/2023 – 02/2024",
    company: "Independent Project",
    category: "MERN Stack",
    liveUrl: "https://yelow-pages.netlify.app/",
    featured: true,
    description: "A community-focused MERN stack web application enabling people to donate gently used books and request necessary educational materials freely.",
    points: [
      "Book Donation & Collection: Streamlined end-to-end workflow for book listings, availability verification, and recipient collection.",
      "Real-Time Communication: Integrated instant notifications for pickup status, donor approvals, and donation history tracking.",
      "Secure Data Architecture: Designed relational MongoDB schemas for user profiles, inventory tracking, and transaction history."
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    gradient: "from-neutral-800 to-neutral-950"
  }
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Techno International Batanagar",
    location: "Kolkata, WB",
    period: "2020 – 2024",
    score: "9.0 / 10 CGPA",
    badge: "First Class with Distinction",
    details: "Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and Object-Oriented Software Engineering."
  },
  {
    degree: "Higher Secondary (12th Grade) - PCM",
    institution: "Goghat High School (WBCHSE)",
    location: "West Bengal",
    period: "2019 – 2020",
    score: "84.2%",
    badge: "Distinction in Science",
    details: "Majored in Physics, Chemistry, Mathematics, and Computer Science."
  },
  {
    degree: "Secondary Examination (10th Grade)",
    institution: "Goghat High School (WBBSE)",
    location: "West Bengal",
    period: "2017 – 2018",
    score: "82.0%",
    badge: "First Division",
    details: "Comprehensive foundation in Mathematics, Science, and Languages."
  }
];

