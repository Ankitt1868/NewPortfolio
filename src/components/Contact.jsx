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
        <section id="contact" className="py-28 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                        <Send className="w-6 h-6 text-blue-600" />
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Get In Touch
                    </h2>

                    <p className="mt-3 font-bold text-gray-600 max-w-2xl mx-auto">
                        Interested in working together or have a question about my projects?
                        Feel free to reach out — I usually respond within 24 hours.
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* LEFT – CONTACT INFO */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-sm"
                    >
                        <h3 className="text-xl font-semibold mb-6">
                            Contact Information
                        </h3>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 bg-white p-4 rounded-xl">
                                <Mail className="w-5 h-5 text-blue-600" />
                                <span className="text-gray-800">
                                    ankittiwari1868@gmail.com
                                </span>
                            </div>

                            <div className="flex items-center gap-4 bg-white p-4 rounded-xl">
                                <Phone className="w-5 h-5 text-blue-600" />
                                <span className="text-gray-800">
                                    +91-6386228417
                                </span>
                            </div>

                            <div className="flex items-center gap-4 bg-white p-4 rounded-xl">
                                <MapPin className="w-5 h-5 text-blue-600" />
                                <span className="text-gray-800">
                                    Prayagraj, India
                                </span>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="mt-8">
                            <h4 className="font-medium mb-3">Connect with me</h4>
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/Ankitt1868"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-11 h-11 rounded-lg bg-white flex items-center justify-center hover:scale-105 transition"
                                >
                                    <Github className="w-5 h-5" />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/ankit-tiwari0123/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-11 h-11 rounded-lg bg-white flex items-center justify-center hover:scale-105 transition"
                                >
                                    <Linkedin className="w-5 h-5 text-blue-600" />
                                </a>
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="mt-10 bg-white rounded-xl p-5">
                            <h4 className="font-semibold mb-2">Quick Tips</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                                <li>• I usually respond within 24 hours</li>
                                <li>• Mention project details for faster response</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* RIGHT – FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-8 shadow-sm"
                    >
                        <h3 className="text-xl font-semibold mb-2">
                            Send a Message
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Fill out the form below and I’ll get back to you as soon as possible.
                        </p>

                        <form className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <input
                                type="text"
                                placeholder="Subject (Optional)"
                                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <textarea
                                rows="5"
                                placeholder="Your Message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />


                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                            >
                                <Send className="w-4 h-4" />
                                Send Message
                            </button>

                            {/* Quick Templates */}
                            <div className="mt-8">
                                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    💬 Quick Templates
                                </h4>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {quickTemplates.map((template, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => setMessage(template.message)}
                                            className="text-left p-4 rounded-xl bg-gray-50 hover:bg-blue-50 border transition"
                                        >
                                            <h5 className="font-medium text-gray-900">
                                                {template.title}
                                            </h5>
                                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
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
