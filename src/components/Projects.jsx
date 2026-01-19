import { motion } from "framer-motion";
import { Sparkles, ExternalLink, Github } from "lucide-react";
import { portfolioData } from "../data/personalData";
import ProjectStats from "../ProjectStats";

const Projects = () => {
    const { projects } = portfolioData;

    return (
        <section
            id="projects"
            className="
                py-24 scroll-mt-24
                bg-[var(--bg-main)]
                transition-colors duration-300
            "
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* ================= HEADER ================= */}
                <div className="text-center mb-20">
                    <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-main)]">
                        AI-Powered Projects
                    </h2>

                    <p className="mt-3 text-base font-medium max-w-3xl mx-auto text-[var(--text-muted)]">
                        Showcasing real-world projects built using modern full-stack
                        technologies and practical AI integration.
                    </p>
                </div>

                {/* ================= PROJECT CARDS ================= */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -6 }}
                            className="
                                rounded-2xl border shadow-sm
                                bg-[var(--bg-card)]
                                hover:shadow-lg
                                transition-all
                                flex flex-col
                            "
                        >
                            {/* TOP */}
                            <div className="p-6 border-b border-[var(--border-color)]">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-[var(--text-main)]">
                                        {project.title}
                                    </h3>

                                    {project.isAI && (
                                        <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 font-medium">
                                            AI Project
                                        </span>
                                    )}
                                </div>

                                <p className="text-sm text-[var(--text-muted)]">
                                    {project.description}
                                </p>

                                {project.impact && (
                                    <div className="mt-4 inline-flex items-center text-sm text-green-600 bg-green-500/10 px-3 py-1 rounded-full">
                                        {project.impact}
                                    </div>
                                )}
                            </div>

                            {/* AI INTEGRATION */}
                            {project.isAI && (
                                <div className="p-6 border-b border-[var(--border-color)]">
                                    <p className="text-sm font-semibold text-[var(--text-main)] mb-2 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        AI Integration
                                    </p>
                                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                                        {project.aiIntegration}
                                    </p>
                                </div>
                            )}

                            {/* TECH + LINKS */}
                            <div className="p-6 mt-auto">
                                <p className="text-xs font-semibold mb-3 tracking-wide text-[var(--text-muted)]">
                                    TECHNOLOGIES USED
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech, i) => (
                                        <span
                                            key={i}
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

                                {/* LINKS */}
                                <div className="mt-6 flex items-center gap-5">
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Live Demo
                                    </a>

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
                                    >
                                        <Github className="w-4 h-4" />
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ================= PROJECT STATS ================= */}
                <ProjectStats />
            </div>
        </section>
    );
};

export default Projects;
