import {
    SiJavascript,
    SiTypescript,
    SiPython,
    SiReact,
    SiNextdotjs,
    SiTailwindcss,
    SiHtml5,
    SiCss3,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiGit,
    SiGithub,
    SiDocker,
    SiVercel,
    SiNetlify,
    SiPostman,
    SiOpenai,
    SiN8N,
} from "react-icons/si";

import {
    FileSpreadsheet,
    FileText,
    Presentation,
    Server,
    Webhook,
    ShieldCheck,
    Workflow,
} from "lucide-react";

export const skillIconMap = {
    // Programming
    "JavaScript": SiJavascript,
    "TypeScript": SiTypescript,
    "Python": SiPython,

    // Frontend
    "React.js": SiReact,
    "Next.js": SiNextdotjs,
    "Tailwind CSS": SiTailwindcss,
    "HTML5": SiHtml5,
    "CSS3": SiCss3,

    // Backend
    "Node.js": SiNodedotjs,
    "Express.js": SiExpress,
    "REST APIs": Webhook,
    "JWT Authentication": ShieldCheck,

    // Database
    "MongoDB": SiMongodb,
    "MySQL (Basic)": SiMysql,

    // DevOps / Tools
    "Git": SiGit,
    "GitHub": SiGithub,
    "Docker (Basics)": SiDocker,
    "Vercel": SiVercel,
    "Netlify": SiNetlify,
    "Render": Server,
    "Postman": SiPostman,

    // AI
    "OpenAI API (Basics)": SiOpenai,
    "Prompt Engineering": SiOpenai,
    "n8n Workflow Automation": SiN8N,
    "Workflow Automation (Intro)": Workflow,

    // Microsoft Tools (CORRECT WAY)
    "Microsoft Excel": FileSpreadsheet,
    "Microsoft Word": FileText,
    "Microsoft PowerPoint": Presentation,
};




export const skillColorMap = {
    "JavaScript": "#F7DF1E",
    "TypeScript": "#3178C6",
    "Python": "#3776AB",
    "React.js": "#61DAFB",
    "Next.js": "#000000",
    "Tailwind CSS": "#06B6D4",
    "Node.js": "#339933",
    "MongoDB": "#47A248",
    "MySQL (Basic)": "#4479A1",
    "Git": "#F05032",
    "GitHub": "#181717",
    "Docker (Basics)": "#2496ED",
    "Vercel": "#000000",
    "Netlify": "#00C7B7",
    "OpenAI API (Basics)": "#10A37F",
    "n8n Workflow Automation": "#EA4B71",
    "Postman": "#FF6C37",
    "HTML5": "#E34F26",
    "CSS3": "#1572B6",
    "Express.js": "#000000",
    "REST APIs": "#6366F1", // Indigo (API vibe)
    "JWT Authentication": "#16A34A",
    "Render": "#46E3B7", // Render-like teal
    "Netlify": "#00C7B7",
    "Vercel": "#000000",
};