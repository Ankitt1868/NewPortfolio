import { motion } from "framer-motion";
import { portfolioData } from "../data/personalData";
import { skillIconMap } from "../utils/skillIcons";
import { skillColorMap } from "../utils/skillIcons";

const Skills = () => {
    const { skills_ui } = portfolioData;

    return (
        <section
            id="skills"
            className="
                py-28 scroll-mt-24
                bg-[var(--bg-main)]
                transition-colors duration-300
            "
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* ================= HEADING ================= */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="
                        text-3xl md:text-4xl font-bold text-center mb-6
                        text-[var(--text-main)]
                    "
                >
                    Technical Skills
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="
                        text-base text-center mb-16 max-w-2xl mx-auto
                        text-[var(--text-muted)]
                    "
                >
                    A comprehensive skill set enabling me to build scalable,
                    AI-powered web applications end to end.
                </motion.p>

                {/* ================= SKILLS GRID ================= */}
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
                                className="
                                    rounded-2xl p-8 border shadow-sm
                                    bg-[var(--bg-card)]
                                    hover:shadow-lg
                                    transition-all
                                "
                            >
                                {/* Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div
                                        className="
                                            w-12 h-12 rounded-xl
                                            bg-blue-500/10
                                            flex items-center justify-center
                                        "
                                    >
                                        <CategoryIcon className="w-6 h-6 text-blue-600" />
                                    </div>

                                    <h3 className="font-semibold text-lg text-[var(--text-main)]">
                                        {skill.title}
                                    </h3>
                                </div>

                                {/* Skill Items */}
                                <ul className="space-y-3 text-sm text-[var(--text-muted)]">
                                    {skill.items.map((item) => {
                                        const ItemIcon = skillIconMap[item];

                                        return (
                                            <li key={item} className="flex items-center gap-3">
                                                {ItemIcon && (
                                                    <ItemIcon
                                                        className="w-4 h-4 shrink-0 transition-all duration-300"
                                                        style={{
                                                            color: skillColorMap[item] || "#6B7280",
                                                            filter:
                                                                "drop-shadow(0 0 6px rgba(0,0,0,0.15))",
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
