import { motion } from "framer-motion";
import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Github,
    Linkedin,
} from "lucide-react";

const Contact = () => {
    const quickTemplates = [
        {
            title: "Job Opportunity",
            message:
                "Hi Ankit, I came across your portfolio and I’m impressed with your full-stack and AI-related projects. We currently have an opening for a Full Stack Developer role and would love to discuss this opportunity with you. Are you available for a quick chat?",
        },
        {
            title: "Project Collaboration",
            message:
                "Hello Ankit, I’m working on a web/AI-based project and was exploring potential collaborators. Your experience with React, Node.js, and AI automation looks like a great fit. Would you be interested in collaborating?",
        },
        {
            title: "Technical Question",
            message:
                "Hi Ankit, I reviewed one of your projects and had a technical question regarding your implementation approach. I’d really appreciate it if you could share some insights. Looking forward to your response.",
        },
    ];

    const [message, setMessage] = useState("");

    return (
        <section
            id="contact"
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
                    className="text-center mb-16"
                >
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-600/10 flex items-center justify-center">
                        <Send className="w-6 h-6 text-blue-600" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-main)]">
                        Get In Touch
                    </h2>

                    <p className="mt-3 font-medium text-[var(--text-muted)] max-w-2xl mx-auto">
                        Interested in working together or have a question about my projects?
                        Feel free to reach out — I usually respond within 24 hours.
                    </p>
                </motion.div>

                {/* ================= GRID ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* ================= LEFT ================= */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="
                            rounded-2xl p-8 shadow-sm
                            bg-[var(--bg-card)]
                            border
                        "
                    >
                        <h3 className="text-xl font-semibold mb-6 text-[var(--text-main)]">
                            Contact Information
                        </h3>

                        <div className="space-y-4">
                            {[
                                { icon: Mail, text: "ankittiwari1868@gmail.com" },
                                { icon: Phone, text: "+91-6386228417" },
                                { icon: MapPin, text: "Prayagraj, India" },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="
                                        flex items-center gap-4
                                        bg-[var(--bg-main)]
                                        p-4 rounded-xl
                                        border
                                    "
                                >
                                    <item.icon className="w-5 h-5 text-blue-600" />
                                    <span className="text-[var(--text-main)]">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* SOCIAL */}
                        <div className="mt-8">
                            <h4 className="font-medium mb-3 text-[var(--text-main)]">
                                Connect with me
                            </h4>

                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/Ankitt1868"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="
                                        w-11 h-11 rounded-lg
                                        bg-[var(--bg-main)]
                                        flex items-center justify-center
                                        hover:scale-105 transition
                                        border
                                    "
                                >
                                    <Github className="w-5 h-5" />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/ankit-tiwari0123/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="
                                        w-11 h-11 rounded-lg
                                        bg-[var(--bg-main)]
                                        flex items-center justify-center
                                        hover:scale-105 transition
                                        border
                                    "
                                >
                                    <Linkedin className="w-5 h-5 text-blue-600" />
                                </a>
                            </div>
                        </div>

                        {/* TIPS */}
                        <div className="mt-10 bg-[var(--bg-main)] rounded-xl p-5 border">
                            <h4 className="font-semibold mb-2 text-[var(--text-main)]">
                                Quick Tips
                            </h4>
                            <ul className="text-sm text-[var(--text-muted)] space-y-1">
                                <li>• I usually respond within 24 hours</li>
                                <li>• Mention project details for faster response</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* ================= RIGHT ================= */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="
                            bg-[var(--bg-card)]
                            rounded-2xl p-8 shadow-sm
                            border
                        "
                    >
                        <h3 className="text-xl font-semibold text-[var(--text-main)] mb-2">
                            Send a Message
                        </h3>

                        <p className="text-[var(--text-muted)] mb-6">
                            Fill out the form below and I’ll get back to you as soon as possible.
                        </p>

                        <form className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="input-field"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="input-field"
                                />
                            </div>

                            <input
                                type="text"
                                placeholder="Subject (Optional)"
                                className="input-field"
                            />

                            <textarea
                                rows="5"
                                placeholder="Your Message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="input-field resize-none"
                            />

                            <button
                                type="submit"
                                className="
                                    w-full flex items-center justify-center gap-2
                                    bg-blue-600 text-white py-3 rounded-lg
                                    hover:bg-blue-700 transition
                                "
                            >
                                <Send className="w-4 h-4" />
                                Send Message
                            </button>

                            {/* QUICK TEMPLATES */}
                            <div className="mt-8">
                                <h4 className="font-semibold mb-4 text-[var(--text-main)]">
                                    💬 Quick Templates
                                </h4>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {quickTemplates.map((template, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => setMessage(template.message)}
                                            className="
                                                text-left p-4 rounded-xl
                                                bg-[var(--bg-main)]
                                                hover:bg-blue-600/10
                                                border transition
                                            "
                                        >
                                            <h5 className="font-medium text-[var(--text-main)]">
                                                {template.title}
                                            </h5>
                                            <p className="text-sm text-[var(--text-muted)] mt-1 line-clamp-2">
                                                {template.message}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
