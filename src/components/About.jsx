import { motion } from "framer-motion";
import {
    Brain,
    Code2,
    Rocket,
    Cpu,
    CheckCircle2,
} from "lucide-react";

const About = () => {
    return (
        <section id="about" className="py-28 bg-gray-50">
            <div className="max-w-8xl mx-auto px-6">

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10"
                >
                    About Me
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

                    {/* LEFT SIDE – GIF + INTRO */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        {/* AI / Coding GIF */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm border">
                            <div className="rounded-2xl overflow-hidden">
                                <iframe className="w-full h-64 md:h-90 mb-120 mt-0 lg:h-96 border-0"
                                    src="https://lottie.host/embed/b4049a8b-a933-4bb5-a344-c181d6f348ab/E1powEiKVU.lottie"
                                    alt="AI Software Development"

                                />
                            </div>

                            {/* Intro Card */}

                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Code2 className="w-5 h-5 text-blue-600" />
                                Software Developer
                            </h3>

                            <p className="text-gray-700 leading-relaxed">
                                I am a Computer Science graduate and a Full Stack Developer (MERN)
                                with internship experience in building responsive and scalable
                                web applications. I focus on clean code, performance, and real-world
                                problem solving.
                            </p>
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE – INFO + AI */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        {/* My Mission */}
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="bg-white rounded-2xl p-8 border shadow-sm"
                        >
                            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                <Rocket className="w-5 h-5 text-pink-600" />
                                My Mission
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                To build reliable, scalable, and user-focused software products
                                while continuously improving my engineering and AI skills.
                            </p>
                        </motion.div>

                        {/* What I Do */}
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="bg-white rounded-2xl p-8 border shadow-sm"
                        >
                            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                <Cpu className="w-5 h-5 text-indigo-600" />
                                What I Do
                            </h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Build frontend with React & Tailwind
                                </li>
                                <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Develop REST APIs using Node & Express
                                </li>
                                <li className="flex gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    Work with MongoDB & authentication
                                </li>
                            </ul>
                        </motion.div>

                        {/* AI Basic Understanding */}
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border shadow-sm"
                        >
                            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                <Brain className="w-5 h-5 text-purple-600" />
                                AI – Basic Understanding
                            </h3>

                            <ul className="space-y-2 text-gray-700">
                                <li>• Understanding of AI-powered workflows</li>
                                <li>• Experience using OpenAI APIs</li>
                                <li>• Prompt design & response handling</li>
                                <li>• Using AI to enhance productivity & UX</li>
                            </ul>
                        </motion.div>
                    </motion.div>


                    {/* STATS / COUNTERS */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 gap-6"
                    >
                        {[
                            {
                                label: "Projects Completed",
                                value: "12+",
                                icon: Code2,
                                color: "text-blue-600",
                            },
                            {
                                label: "AI Tools Used",
                                value: "4+",
                                icon: Brain,
                                color: "text-purple-600",
                            },
                            {
                                label: "Internship Experience",
                                value: "1+",
                                icon: Rocket,
                                color: "text-pink-600",
                            },
                            {
                                label: "Skills Mastered",
                                value: "15+",
                                icon: Cpu,
                                color: "text-indigo-600",
                            },
                        ].map((stat, index) => {
                            const Icon = stat.icon;

                            return (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -6 }}
                                    className="bg-white rounded-2xl p-6 border shadow-sm text-center"
                                >
                                    <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                                    <div className={`text-2xl font-bold ${stat.color}`}>
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-gray-600 mt-1">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>




                </div>
            </div>
        </section>
    );
};

export default About;

