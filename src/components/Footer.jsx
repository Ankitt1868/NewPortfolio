import { Github, Linkedin, Mail, ArrowUpRight, MapPin, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const Footer = () => {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowTop(window.scrollY > 300);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative bg-gray-900 text-gray-300">

            {/* Scroll To Top */}
            {showTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition"
                >
                    <ArrowUp className="w-5 h-5" />
                </button>
            )}

            <div className="max-w-7xl mx-auto px-6 py-14">

                {/* TOP GRID */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* BRAND */}
                    <div>
                        <h3 className="text-xl font-semibold text-white">
                            Ankit Tiwari
                        </h3>
                        <p className="text-sm mt-2 text-gray-400">
                            Full Stack & AI Automation Developer
                        </p>

                        {/* Location + Availability */}
                        <div className="flex items-center gap-2 mt-4 text-sm">
                            <MapPin className="w-4 h-4 text-blue-400" />
                            Pan India
                        </div>

                        <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                            Open to Opportunities
                        </span>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                            Connect
                        </h4>

                        <div className="flex note gap-4">
                            <a
                                href="https://www.linkedin.com/in/ankit-tiwari0123/"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg bg-gray-800 hover:bg-blue-600 transition"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>

                            <a
                                href="https://github.com/Ankitt1868"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
                            >
                                <Github className="w-5 h-5" />
                            </a>

                            <a
                                href="mailto:ankittiwari1868@gmail.com"
                                className="p-2 rounded-lg bg-gray-800 hover:bg-red-600 transition"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-2xl p-6">
                        <h4 className="text-white font-semibold text-lg">
                            Let’s Work Together 🚀
                        </h4>

                        <p className="text-sm text-gray-400 mt-2">
                            Looking for a Full Stack Developer with AI experience?
                            I’m open to internships & entry-level roles.
                        </p>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-blue-400 hover:text-blue-300"
                        >
                            Contact Me
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* DIVIDER */}
                <div className="border-t border-gray-800 my-10" />

                {/* BOTTOM */}
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-3">
                    <p>
                        © {new Date().getFullYear()} Ankit Tiwari. All rights reserved.
                    </p>
                    <p>
                        Built with React, Tailwind CSS & AI 🤖
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
