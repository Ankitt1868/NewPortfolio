import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, Terminal } from "lucide-react";
import { portfolioData } from "../data/personalData";

const Hero = () => {
    const { personal } = portfolioData;

    return (
        <section
            id="home"
            className="
                relative pt-28
                bg-[var(--bg-main)]
                transition-colors duration-300
            "
        >
            <div
                className="
                    max-w-7xl mx-auto px-6
                    grid grid-cols-1 lg:grid-cols-2
                    gap-14 items-center
                    min-h-[calc(100vh-4rem)]
                "
            >
                {/* ================= LEFT CONTENT ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-center lg:text-left"
                >
                    <div className="flex items-center gap-2 justify-center lg:justify-start mb-6">
                        <Terminal className="w-5 h-5 text-blue-600" />
                        <span className="font-mono text-sm text-blue-600">
                            Full Stack & AI Developer
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-main)]">
                        Hi, I’m{" "}
                        <span className="text-blue-600">
                            {personal.name}
                        </span>
                    </h1>

                    <h2 className="mt-3 text-xl sm:text-2xl lg:text-3xl text-[var(--text-muted)]">
                        {personal.title}
                    </h2>

                    <p className="mt-6 text-lg text-[var(--text-muted)] max-w-xl mx-auto lg:mx-0">
                        {personal.tagline}
                    </p>

                    {/* SOCIAL ICONS */}
                    <div className="flex justify-center lg:justify-start gap-5 mt-8">
                        <a href={personal.github} target="_blank" rel="noreferrer" className="icon-btn">
                            <Github />
                        </a>
                        <a href={personal.linkedin} target="_blank" rel="noreferrer" className="icon-btn">
                            <Linkedin />
                        </a>
                        <a href={`mailto:${personal.email}`} className="icon-btn">
                            <Mail />
                        </a>
                    </div>

                    {/* CTA */}
                    <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
                        <a
                            href={personal.resume}
                            className="flex items-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition"
                        >
                            <Download className="w-4 h-4" />
                            Download Resume
                        </a>

                        <a
                            href="#contact"
                            className="
                                px-6 py-3 rounded-md transition
                                border border-[var(--border)]
                                text-[var(--text-main)]
                                hover:border-pink-600 hover:text-pink-600
                            "
                        >
                            Get in Touch
                        </a>
                    </div>
                </motion.div>

                {/* ================= RIGHT CARD ================= */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="flex justify-center lg:justify-end"
                >
                    <div
                        className="
                            w-full max-w-md rounded-2xl p-6
                            bg-gradient-to-br
                            from-blue-500/10 via-indigo-500/40 to-purple-500/40
                            backdrop-blur-sm shadow-xl
                        "
                    >
                        <div className="flex justify-between items-center mb-4 text-xs font-mono text-[var(--text-muted)]">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                Environment Ready
                            </span>
                            <span>PROD</span>
                        </div>

                        <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-gray-200">
                            <div className="text-blue-400">
                                $ run developer_profile --stack=full
                            </div>

                            <div className="mt-3 text-gray-300 leading-relaxed">
                                › Frontend: React · Tailwind · UI/UX <br />
                                › Backend: Node.js · Express · REST APIs <br />
                                › Database: MongoDB · MySQL <br />
                                › Auth: JWT · Secure APIs <br />
                                › Deployment: Vercel · GitHub <br />
                                › Status:{" "}
                                <span className="text-green-400">
                                    Build Successful
                                </span>
                            </div>
                        </div>

                        <div className="mt-4 flex justify-between text-xs font-mono text-[var(--text-muted)]">
                            <span>⚡ Optimized</span>
                            <span>✔ Clean Architecture</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

