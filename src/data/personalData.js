// lucide icons
import {
    CodeIcon,
    CpuIcon,
    DatabaseIcon,
    CloudIcon,
    BrainIcon,
    FileSpreadsheet,
} from "lucide-react";


export const portfolioData = {
    /* =========================
        PERSONAL INFORMATION
    ========================== */
    personal: {
        name: "Ankit Tiwari",
        title: "Full Stack & AI Automation Developer",
        email: "ankittiwari1868@gmail.com",
        phone: "+91-XXXXXXXXXX",
        location: "India",
        github: "https://github.com/Ankitt1868",
        linkedin: "https://www.linkedin.com/in/ankit-tiwari0123/",
        resume: "https://drive.google.com/drive/folders/1IaMp0Xagxje2cGqsz-w6ZESeysLmqLpC?usp=drive_link",

        tagline: "Building modern full-stack applications with intelligent AI automation",

        summary: "Full Stack Developer (MERN) with hands-on internship experience in building responsive web applications, REST APIs, and dashboards. Skilled in React, Node.js, MongoDB, and exploring AI automation workflows for productivity-driven solutions.",
    },

    /* =========================
        SKILLS
    ========================== */
    skills_ui: [{
            title: "Programming",
            icon: CodeIcon,
            items: ["JavaScript", "TypeScript", "Python"],
        },
        {
            title: "Frontend",
            icon: CodeIcon,
            items: [
                "React.js",
                "Next.js",
                "Tailwind CSS",
                "HTML5",
                "CSS3",
            ],
        },
        {
            title: "Backend",
            icon: CpuIcon,
            items: [
                "Node.js",
                "Express.js",
                "REST APIs",
                "JWT Authentication",
            ],
        },
        {
            title: "Database",
            icon: DatabaseIcon,
            items: ["MongoDB", "MySQL (Basic)"],
        },
        {
            title: "DevOps & Tools",
            icon: CloudIcon,
            items: [
                "Git",
                "GitHub",
                "Docker (Basics)",
                "Vercel",
                "Netlify",
                "Render",
                "Postman",
            ],
        },
        {
            title: "AI & Automation",
            icon: BrainIcon,
            items: [
                "OpenAI API (Basics)",
                "Prompt Engineering",
                "n8n Workflow Automation",
                "Workflow Automation (Intro)",
            ],
        },

        // 🔹 NEW MICROSOFT TOOLS BOX
        {
            title: "Microsoft Tools",
            icon: FileSpreadsheet,
            items: [
                "Microsoft Excel",
                "Microsoft Word",
                "Microsoft PowerPoint",
            ],
        },
    ],


    /* =========================
        EXPERIENCE
    ========================== */
    experience: [{
            company: "Bluestock Fintech",
            role: "Software Development Engineer Intern",
            location: "Remote",
            period: "Jul 2025 – Aug 2025",
            achievements: [
                "Developed reusable frontend components using React",
                "Integrated REST APIs and improved UI performance",
                "Worked in agile environment using Git-based workflows",
            ],
            technologies: ["React", "JavaScript", "REST APIs", "Git"],
        },
        {
            company: "Brainwave Matrix Solutions",
            role: "Web Development Intern",
            location: "Remote",
            period: "Jun 2025 – Jul 2025",
            achievements: [
                "Built a responsive day planner web application",
                "Implemented task persistence using localStorage",
                "Improved UI/UX using component-based structure",
            ],
            technologies: ["HTML", "CSS", "JavaScript"],
        },
    ],

    /* =========================
        EDUCATION
    ========================== */
    education: {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "Shambhunath Institute of Engineering and Technology, Prayagraj",
        year: "2025",
        coursework: [
            "Data Structures & Algorithms",
            "Database Management Systems",
            "Operating Systems",
            "Computer Networks",
            "Object Oriented Programming",
        ],
    },

    /* =========================
    PROJECTS
    ========================== */
    projects: [{
            title: "Job Application Tracking System (ATS)",
            description: "A full-stack web application to manage and track job applications with authentication and status workflows.",
            impact: "Improved application tracking workflow",
            isAI: false,
            aiIntegration: null,
            technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas"],
            live: "https://ats-frontend-seven-sable.vercel.app/",
            github: "https://github.com/Ankitt1868/ats-frontend",
        },
        {
            title: "AI Weather Mood Dashboard",
            description: "AI-powered weather dashboard with real-time updates and mood-based suggestions.",
            impact: "Reduced user search effort by 40%",
            isAI: true,
            aiIntegration: "Integrates OpenWeatherMap API with custom AI logic to suggest activities based on weather and mood.",
            technologies: ["React", "Tailwind CSS", "OpenWeatherMap API"],
            live: "https://ankitt1868.github.io/OPTIFY_01_Weather-Web-Application-using-API/",
            github: "https://github.com/Ankitt1868/OPTIFY_01_Weather-Web-Application-using-API",
        },
        {
            title: "Day Planner Website",
            description: "A daily task planner with time-based UI highlights and local storage support.",
            impact: "Improved daily task organization",
            isAI: false,
            aiIntegration: null,
            technologies: ["HTML", "CSS", "JavaScript"],
            live: "https://ankitt1868.github.io/Brainwave_Matrix_Intern/",
            github: "https://github.com/Ankitt1868/Brainwave_Matrix_Intern",
        },
    ],



    certifications: [{
            title: "Oracle Cloud Infrastructure (OCI) – AI Foundations Associate",
            provider: "Oracle",
            year: "2025",
            verifyLink: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=4EE55136FBC54623FE1C8B554AB3876FCADEF4B7B9E93DE560FF0EDB84EA0E6E",
        },
        {
            title: "Docker Foundations Professional Certificate",
            provider: "Docker / LinkedIn Learning",
            year: "2025",
            verifyLink: "https://www.linkedin.com/learning/certificates/414dae6bafa7a19e6a8384c7e6505725911638ae87e61f81f0bf999bd3562039?trk=share_certificate",
        },
        {
            title: "Microsoft Azure AI Essentials",
            provider: "Microsoft / LinkedIn Learning",
            year: "2025",
            verifyLink: "https://www.linkedin.com/learning/certificates/a229be6fb21162d814cdc98f9368c540a098dd929804f910c3859449f1dca28e?trk=share_certificate",
        },
        {
            title: "Full Stack Web Developer (105+ Hours)",
            provider: "LinkedIn Learning",
            year: "",
            verifyLink: "https://www.linkedin.com/learning/certificates/9757a6ad1192c870761e9800c502fa2b6af07e9bba3508e42ad272a126624a87?trk=share_certificate",
        },
        {
            title: "SQL and Relational Databases 101",
            provider: "IBM Cognitive Class",
            year: "",
            verifyLink: "https://courses.cognitiveclass.ai/certificates/d5dcc95049e54ee9b17e3ca45feba752",
        },
        {
            title: "Python for Beginners – Mastering the Essentials",
            provider: "Scaler",
            year: "",
            verifyLink: "https://moonshot.scaler.com/s/sl/XJ4vIT04n1?_gl=1*1bmj9rg*_gcl_au*NzUyNjc5ODA4LjE3NTAwNzcwMzQ.*FPAU*NzUyNjc5ODA4LjE3NTAwNzcwMzQ.*_ga*OTI3MjczNzk2LjE3NTAwNzcwMzM.*_ga_53S71ZZG1X*czE3NTA0MTA0NDIkbzQkZzEkdDE3NTA0MjA0NjEkajI4JGwwJGgyMzA0Njg3Nzc",
        },
    ],


    /* =========================
    STRENGTHS
    ========================== */
    strengths: [
        "Strong fundamentals in full-stack web development",
        "Clean and maintainable component-based coding style",
        "Quick learner with problem-solving mindset",
        "Comfortable working with APIs, state management, and UI optimization",
    ],
};