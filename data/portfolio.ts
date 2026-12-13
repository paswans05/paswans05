export type ProjectStatus = "Not specified";

export type Project = {
  slug: string;
  name: string;
  description: string;
  category: string;
  status: ProjectStatus;
  stack: string[];
  github?: string;
  featured?: boolean;
  preview: string;
};

export const projects: Project[] = [
  {
    slug: "commix",
    name: "CommiX",
    description:
      "An AI-powered VS Code extension for generating, editing, and reviewing Git commits.",
    category: "Developer tools",
    status: "Not specified",
    stack: ["TypeScript", "VS Code", "AI"],
    github: "https://github.com/paswans05/commix",
    featured: true,
    preview: "commit",
  },
  {
    slug: "askbharatai",
    name: "AskBharatAI",
    description: "An AI-powered Android application.",
    category: "Mobile · AI",
    status: "Not specified",
    stack: ["Android", "AI"],
    preview: "bharat",
  },
  {
    slug: "kingsfall",
    name: "Kingsfall",
    description: "An online multiplayer chess game with 2D and 3D gameplay.",
    category: "Games",
    status: "Not specified",
    stack: ["Multiplayer", "2D / 3D"],
    preview: "kingsfall",
  },
  {
    slug: "currency-in-word",
    name: "Currency in Word",
    description: "An npm package that converts currency numbers into words.",
    category: "Developer tools",
    status: "Not specified",
    stack: ["npm", "JavaScript"],
    preview: "currency",
  },
  {
    slug: "dropdrinx",
    name: "DropDrinx",
    description:
      "A multi-vendor delivery marketplace with inventory synchronization.",
    category: "Commerce",
    status: "Not specified",
    stack: ["Marketplace", "Inventory"],
    preview: "dropdrinx",
  },
  {
    slug: "cabwala",
    name: "CabWala",
    description:
      "A school transportation and child commute tracking platform.",
    category: "Transport",
    status: "Not specified",
    stack: ["School transport", "Tracking"],
    preview: "cabwala",
  },
  {
    slug: "agentpulse",
    name: "AgentPulse",
    description:
      "An open-source notification system for developer task completion.",
    category: "Developer tools",
    status: "Not specified",
    stack: ["Open source", "Notifications"],
    preview: "agentpulse",
  },
];

export const experience = {
  company: "MiClient Pvt. Ltd.",
  title: "Software Developer",
  start: "March 2021",
  end: "September 2026",
  duration: "5½ years",
  description:
    "Built and maintained frontend applications with React.js and JavaScript. Worked on UI development, API integrations, application maintenance, and collaborative delivery with the product team.",
};

export const skillGroups = [
  {
    name: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Redux",
      "HTML5",
      "CSS3",
    ],
  },
  {
    name: "Backend",
    skills: ["PHP", "Laravel", "MySQL", "MongoDB", "REST APIs"],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Firebase", "Postman"],
  },
  {
    name: "AI development",
    skills: ["OpenAI API", "Gemini API", "AI-powered developer tools"],
  },
];

export type Article = {
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  category: string;
  description: string;
  markdown: string;
};

export const articles: Article[] = [];

export const links = {
  site: "https://sanjay-paswan.vercel.app",
  github: "https://github.com/paswans05",
  linkedin: "https://www.linkedin.com/in/unofficialsanju/",
  email: "paswans05@gmail.com",
};
