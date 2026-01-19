import { motion } from "framer-motion";
import {
    Cpu,
    Gauge,
    Layers,
    Workflow,
    Briefcase,
    MapPin,
    Calendar,
    GraduationCap,
    CheckCircle2,
    Languages,
} from "lucide-react";
import { portfolioData } from "../data/personalData";

const Experience = () => {
    const { experience, education } = portfolioData;

    return (
        <section
            id="experience"
            className="
                py-24 scroll-mt-24
                bg-[var(--bg-main)]
                transition-colors duration-300
            "
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* ================= HEADER ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <div className="w-14 h-14 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-main)]">
                        Experience
                    </h2>

                    <p className="mt-4 font-medium max-w-2xl mx-auto text-[var(--text-muted)]">
                        My professional experience gained through internships and hands-on
                        development work
                    </p>
                </motion.div>

                {/* ================= CONTENT ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

                    {/* ================= EXPERIENCE COLUMN ================= */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        {experience.map((exp, index) => (
                            <div
                                key={index}
                                className="
                                    rounded-2xl p-8 border shadow-sm
                                    bg-[var(--bg-card)]
                                    hover:shadow-lg transition
                                "
                            >
                                {/* Header */}
                                <div className="flex flex-wrap justify-between gap-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-[var(--text-main)]">
                                            {exp.company}
                                        </h3>

                                        <span className="inline-block mt-2 text-sm px-3 py-1 rounded-full bg-blue-500/10 text-blue-600">
                                            {exp.role}
                                        </span>
                                    </div>

                                    <div className="text-sm space-y-1 text-[var(--text-muted)]">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {exp.period}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {exp.location}
                                        </div>
                                    </div>
                                </div>

                                {/* Achievements */}
                                <ul className="mt-6 space-y-3 text-[var(--text-muted)]">
                                    {exp.achievements.map((point, i) => (
                                        <li key={i} className="flex gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-1" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>

                                {/* Technologies */}
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="
                                                text-xs px-3 py-1 rounded-full
                                                bg-gray-100 text-gray-700
                                                dark:bg-gray-800 dark:text-gray-300
                                            "
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    {/* ================= EDUCATION + STRENGTHS ================= */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="
                            rounded-2xl p-8 border shadow-sm
                            bg-[var(--bg-card)]
                            hover:shadow-lg transition
                        "
                    >
                        <h3 className="text-xl font-semibold flex items-center gap-2 mb-4 text-[var(--text-main)]">
                            <GraduationCap className="w-5 h-5 text-purple-600" />
                            Education
                        </h3>

                        <p className="font-medium text-[var(--text-main)]">
                            {education.degree}
                        </p>
                        <p className="text-sm text-[var(--text-muted)]">
                            {education.institution}
                        </p>

                        <p className="mt-2 text-sm text-blue-600 font-medium">
                            Graduated: {education.year}
                        </p>

                        {/* Coursework */}
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2 text-[var(--text-main)]">
                                Relevant Coursework
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {education.coursework.map((course) => (
                                    <span
                                        key={course}
                                        className="text-xs px-3 py-1 rounded-full bg-purple-500/10 text-purple-600"
                                    >
                                        {course}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Engineering Strengths */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="mt-10"
                        >
                            <h4 className="text-lg font-semibold flex items-center gap-2 mb-4 text-[var(--text-main)]">
                                <Cpu className="w-5 h-5 text-green-600" />
                                Engineering Strengths
                            </h4>

                            <ul className="space-y-3 text-[var(--text-muted)]">
                                <li className="flex gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-1" />
                                    Strong debugging and backend architectural skills
                                </li>

                                <li className="flex gap-3">
                                    <Gauge className="w-4 h-4 text-blue-500 mt-1" />
                                    API performance optimization
                                </li>

                                <li className="flex gap-3">
                                    <Layers className="w-4 h-4 text-purple-500 mt-1" />
                                    Clean, modular coding practices
                                </li>

                                <li className="flex gap-3">
                                    <Cpu className="w-4 h-4 text-indigo-500 mt-1" />
                                    Scalable system design
                                </li>

                                <li className="flex gap-3">
                                    <Workflow className="w-4 h-4 text-pink-500 mt-1" />
                                    Workflow automation
                                </li>
                            </ul>
                        </motion.div>
                    </motion.div>
                </div>

                {/* ================= LANGUAGES ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="mt-16 max-w-3xl mx-auto"
                >
                    <h4 className="text-lg font-semibold flex items-center gap-2 mb-6 text-[var(--text-main)]">
                        <Languages className="w-5 h-5 text-blue-600" />
                        Languages
                    </h4>

                    {/* English */}
                    <div className="mb-5">
                        <div className="flex justify-between text-sm font-medium mb-1">
                            <span className="text-[var(--text-main)]">English</span>
                            <span className="text-blue-600">Fluent</span>
                        </div>

                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "80%" }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="h-full bg-blue-500 rounded-full"
                            />
                        </div>
                    </div>

                    {/* Hindi */}
                    <div>
                        <div className="flex justify-between text-sm font-medium mb-1">
                            <span className="text-[var(--text-main)]">Hindi</span>
                            <span className="text-green-600">Native / Fluent</span>
                        </div>

                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                viewport={{ once: true }}
                                className="h-full bg-green-500 rounded-full"
                            />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Experience;
