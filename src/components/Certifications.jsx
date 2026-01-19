import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/personalData";

const Certifications = () => {
    const { certifications } = portfolioData;

    return (
        <section
            id="certifications"
            className="
                py-24 scroll-mt-24
                bg-[var(--bg-main)]
                transition-colors duration-300
            "
        >
            <div className="max-w-6xl mx-auto px-6">

                {/* ================= HEADING ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3 text-[var(--text-main)]">
                        <Award className="text-pink-600" />
                        Certifications
                    </h2>

                    <p className="mt-3 max-w-xl text-[var(--text-muted)]">
                        Industry-recognized certifications validating my expertise in
                        full-stack development, AI, cloud, and backend technologies.
                    </p>
                </motion.div>

                {/* ================= GRID ================= */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            className="
                                relative rounded-2xl p-6 border
                                bg-[var(--bg-card)]
                                hover:shadow-xl hover:-translate-y-1
                                transition-all duration-300
                            "
                        >
                            {/* VERIFIED BADGE */}
                            <span
                                className="
                                    absolute -top-3 right-4
                                    text-[10px] font-semibold
                                    bg-green-500/10 text-green-600
                                    px-3 py-1 rounded-full
                                "
                            >
                                Verified
                            </span>

                            {/* TITLE */}
                            <h3 className="text-lg font-semibold leading-snug text-[var(--text-main)]">
                                {cert.title}
                            </h3>

                            {/* PROVIDER */}
                            <p className="mt-2 text-sm text-[var(--text-muted)]">
                                {cert.provider}
                                {cert.year && ` • ${cert.year}`}
                            </p>

                            {/* VERIFY LINK */}
                            {cert.verifyLink && (
                                <a
                                    href={cert.verifyLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        inline-flex items-center gap-2 mt-5
                                        text-sm font-medium text-pink-600
                                        hover:text-pink-700 transition
                                    "
                                >
                                    Verify Certificate
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
