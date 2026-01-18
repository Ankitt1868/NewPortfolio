import { motion } from "framer-motion";
import { portfolioData } from "../data/personalData";
import { skillIconMap } from "../utils/skillIcons";
import { skillColorMap } from "../utils/skillIcons";

const Skills = () => {
    const { skills_ui } = portfolioData;

    return (
        <section id="skills" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900"
                >
                    Technical Skills
                    <h3 className="mt-3 text-base text-gray-600 max-w-2xl mx-auto text-center">
                        A comprehensive skill set enabling me to build scalable, AI-powered web applications end to end.
                    </h3>

                </motion.h2>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {skills_ui.map((skill, index) => {
                        const CategoryIcon = skill.icon;

                        return (
                            <motion.div
                                key={skill.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                whileHover={{ y: -6 }}
                                viewport={{ once: true }}
                                className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-lg transition"
                            >
                                {/* Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                                        <CategoryIcon className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <h3 className="font-semibold text-lg text-gray-900">
                                        {skill.title}
                                    </h3>
                                </div>

                                {/* Items with LEFT ICON */}
                                <ul className="space-y-3 text-sm text-gray-700">
                                    {skill.items.map((item) => {
                                        const ItemIcon = skillIconMap[item];

                                        return (
                                            <li key={item} className="flex items-center gap-3">
                                                {ItemIcon && (
                                                    <ItemIcon
                                                        className="
                                                                w-4 h-4
                                                                shrink-0
                                                                transition-all
                                                                duration-300
                                                                group-hover:scale-110
                                                                "
                                                        style={{
                                                            color: skillColorMap[item] || "#6B7280",
                                                            filter: "drop-shadow(0 0 6px rgba(0,0,0,0.15))",
                                                        }}
                                                    />
                                                )}
                                                <span>{item}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;

