import { motion } from "framer-motion";
import { Bot, PlugZap, Code2, TrendingUp } from "lucide-react";

const ProjectStats = () => {
    const stats = [
        {
            label: "AI Projects",
            value: "2+",
            icon: Bot,
            color: "from-blue-500 to-cyan-500",
        },
        {
            label: "APIs Integrated",
            value: "4+",
            icon: PlugZap,
            color: "from-purple-500 to-pink-500",
        },
        {
            label: "Lines of Code",
            value: "10K+",
            icon: Code2,
            color: "from-emerald-500 to-teal-500",
        },
        {
            label: "User Impact",
            value: "40%+",
            icon: TrendingUp,
            color: "from-orange-500 to-red-500",
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-24"
        >
            <div className="relative rounded-3xl bg-gradient-to-br from-blue-50 via-white to-purple-50 border shadow-sm px-6 py-12 -mt-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.06, y: -6 }}
                                transition={{ type: "spring", stiffness: 200 }}
                                className="flex flex-col items-center"
                            >
                                <div
                                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md`}
                                >
                                    <Icon className="w-7 h-7 text-white" />
                                </div>

                                <div className="mt-4 text-3xl font-bold text-gray-900">
                                    {stat.value}
                                </div>

                                <div className="mt-1 text-sm text-gray-600">
                                    {stat.label}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectStats;
