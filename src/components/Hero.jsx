import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, Terminal } from "lucide-react";

import { portfolioData } from "../data/personalData";

const Hero = () => {
    const { personal } = portfolioData;
    return (
        <section
            id="home"
            className="min-h-screen flex items-center bg-gradient-to-b from-gray-50 to-white"
        >
            <div className="w-full  px-4 sm:px-6 md:px-8 h-16 flex items-center justify-between">
                <div className="grid grid-cols-1 lg:grid-cols-2 ml-8 gap-12 items-center">

                    {/* Left Column - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <div className="flex items-center space-x-2 mb-4 sm:mb-6 justify-center lg:justify-start">
                            <Terminal className="text-primary-500 w-5 h-5 sm:w-6 sm:h-6" />
                            <span className="text-sm sm:text-base font-mono text-primary-600 dark:text-primary-400">
                                Full Stack & AI Developer
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
                            Hi, I’m{" "}
                            <span className="text-blue-600">{personal.name}</span>
                        </h1>

                        <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 mt-2 ml-6">
                            {personal.title}
                        </h2>

                        <p className="mt-6 text-lg text-gray-600 max-w-xl">
                            {personal.tagline}
                        </p>


                        {/* Social Links */}
                        <div className="flex justify-center lg:justify-start space-x-4 sm:space-x-8 mb-3 sm:mb-6 mt-6">
                            <a
                                href={personal.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 sm:p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                                aria-label="GitHub"
                            >
                                <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>

                            <a
                                href={personal.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 sm:p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>

                            <a
                                href={`mailto:${personal.email}`}
                                className="p-2.5 sm:p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                                aria-label="Email"
                            >
                                <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                            </a>
                        </div>



                        <div className="mt-4 flex gap-4">
                            <a
                                href={personal.resume}
                                className="flex items-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition"
                            >
                                <Download className="w-4 h-4" />
                                Download Resume
                            </a>

                            <a
                                href="#contact"
                                className="px-6 py-3 border border-gray-300 rounded-md hover:border-pink-600 hover:text-pink-600 transition"
                            >
                                Get in Touch
                            </a>
                        </div>

                    </motion.div>

                    {/* RIGHT */}

                    {/* Right Column - Full Stack Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                        className="relative mt-10 lg:mt-0"
                    >
                        <div className="bg-gradient-to-br ml-[100px] from-blue-500/10 via-indigo-500/50 to-purple-500/50 rounded-2xl p-4 sm:p-6 md:p-8 backdrop-blur-sm border border-white/10 shadow-lg">

                            {/* Status Header */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2">
                                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
                                    <span className="font-mono text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                                        Full-Stack Environment Ready
                                    </span>
                                </div>
                                <span className="font-mono text-xs text-gray-500">
                                    PROD
                                </span>
                            </div>

                            {/* Terminal */}
                            <div className="bg-gray-900 rounded-xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-gray-200 shadow-inner">

                                <div className="text-blue-400">
                                    $ run developer_profile --stack=full
                                </div>

                                <div className="text-gray-300 mt-3 leading-relaxed">
                                    › Frontend: React · Tailwind · UI/UX
                                    <br />
                                    › Backend: Node.js · Express · REST APIs
                                    <br />
                                    › Database: MongoDB · MySQL
                                    <br />
                                    › Auth: JWT · Secure APIs
                                    <br />
                                    › Deployment: Vercel · GitHub
                                    <br />
                                    › Status: <span className="text-green-400">Build Successful</span>
                                </div>
                            </div>

                            {/* Footer Hint */}
                            <div className="mt-4 flex items-center justify-between text-xs font-mono text-gray-500">
                                <span>⚡ Optimized for performance</span>
                                <span>✔ Clean Architecture</span>
                            </div>
                        </div>
                    </motion.div>


                </div>
            </div>
        </section>
    );
};

export default Hero;
