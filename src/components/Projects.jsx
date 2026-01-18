import { motion } from "framer-motion";
import { Sparkles, ExternalLink, Github } from "lucide-react";
import { portfolioData } from "../data/personalData";
import ProjectStats from "../ProjectStats";

const Projects = () => {
    const { projects } = portfolioData;

    return (
        <section id="projects" className="py-28 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER – SAME */}
                <div className="text-center mb-20">
                    <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        AI-Powered Projects
                    </h2>

                    <p className="mt-3 font-bold text-base text-gray-600 max-w-9xl mx-auto text-center">
                        Showcasing real-world projects built using modern full-stack technologies and practical AI integration.
                    </p>

                </div>
                
                {/* CARDS – SAME */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -6 }}
                            className="bg-white rounded-2xl border shadow-sm hover:shadow-lg transition flex flex-col"
                        >
                            {/* TOP */}
                            <div className="p-6 border-b">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {project.title}
                                    </h3>

                                    {project.isAI && (
                                        <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-medium">
                                            AI Project
                                        </span>
                                    )}
                                </div>

                                <p className="text-gray-600 text-sm">
                                    {project.description}
                                </p>

                                <div className="mt-4 inline-flex items-center text-sm text-green-700 bg-green-50 px-3 py-1 rounded-full">
                                    {project.impact}
                                </div>
                            </div>

                            {/* AI INTEGRATION – SAME */}
                            {project.isAI && (
                                <div className="p-6 border-b">
                                    <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        AI Integration
                                    </p>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {project.aiIntegration}
                                    </p>
                                </div>
                            )}

                            {/* TECH */}
                            <div className="p-6">
                                <p className="text-xs font-semibold text-gray-500 mb-3">
                                    TECHNOLOGIES USED
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700"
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
                <ProjectStats />
            </div>
            
        </section>
    );
};

export default Projects;
