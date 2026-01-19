import { TrendingUp, Users, Clock, Percent } from "lucide-react";

const Analytics = () => {
    return (
        <section
            className="
                pt-32 pb-24 min-h-screen
                bg-gradient-to-b
                from-gray-50 to-white
                dark:from-gray-900 dark:to-gray-950
                transition-colors duration-300
            "
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                {/* ================= HEADER ================= */}
                <div className="mb-14">
                    <span
                        className="
                            inline-flex items-center gap-2 mb-4
                            px-4 py-1.5 text-xs font-semibold
                            text-blue-700 bg-blue-100
                            dark:text-blue-400 dark:bg-blue-500/10
                            rounded-full
                        "
                    >
                        📊 Demo Dashboard
                    </span>

                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                        Portfolio Analytics
                    </h1>

                    <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-2xl">
                        A demo analytics dashboard showcasing UI architecture,
                        data visualization, and component-driven frontend design skills.
                    </p>
                </div>

                {/* ================= METRICS ================= */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                    {[
                        { label: "Total Visitors", value: "1,247", icon: Users },
                        { label: "Page Views", value: "5,432", icon: TrendingUp },
                        { label: "Avg. Session", value: "3m 02s", icon: Clock },
                        { label: "Bounce Rate", value: "32%", icon: Percent },
                    ].map(({ label, value, icon: Icon }) => (
                        <div
                            key={label}
                            className="
                                bg-white dark:bg-gray-900
                                rounded-2xl p-6
                                border border-gray-100 dark:border-gray-800
                                shadow-sm hover:shadow-md
                                transition
                            "
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {label}
                                </p>
                                <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>

                            <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mt-4">
                                {value}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* ================= CHART SECTIONS ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">

                    {/* Top Sections */}
                    <div
                        className="
                            bg-white dark:bg-gray-900
                            rounded-2xl p-6
                            border border-gray-100 dark:border-gray-800
                            shadow-sm
                        "
                    >
                        <h2 className="font-semibold text-lg mb-6 text-gray-900 dark:text-white">
                            Top Sections Visited
                        </h2>

                        {[
                            { name: "Home", value: 1247 },
                            { name: "Projects", value: 892 },
                            { name: "Analytics (Demo)", value: 654 },
                            { name: "Contact", value: 543 },
                        ].map((item) => (
                            <div key={item.name} className="mb-5">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-gray-700 dark:text-gray-300">
                                        {item.name}
                                    </span>
                                    <span className="text-gray-500">
                                        {item.value}
                                    </span>
                                </div>

                                <div className="h-2.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-2.5 bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-700"
                                        style={{ width: `${item.value / 13}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Device Distribution */}
                    <div
                        className="
                            bg-white dark:bg-gray-900
                            rounded-2xl p-6
                            border border-gray-100 dark:border-gray-800
                            shadow-sm
                        "
                    >
                        <h2 className="font-semibold text-lg mb-6 text-gray-900 dark:text-white">
                            Device Distribution
                        </h2>

                        {[
                            { name: "Desktop", value: 58, color: "bg-blue-600 dark:bg-blue-500" },
                            { name: "Mobile", value: 35, color: "bg-green-500" },
                            { name: "Tablet", value: 7, color: "bg-purple-500" },
                        ].map((item) => (
                            <div key={item.name} className="mb-5">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-gray-700 dark:text-gray-300">
                                        {item.name}
                                    </span>
                                    <span className="text-gray-500">
                                        {item.value}%
                                    </span>
                                </div>

                                <div className="h-2.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-2.5 rounded-full ${item.color} transition-all duration-700`}
                                        style={{ width: `${item.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ================= RECENT ACTIVITY ================= */}
                <div
                    className="
                        bg-white dark:bg-gray-900
                        rounded-2xl p-6
                        border border-gray-100 dark:border-gray-800
                        shadow-sm
                    "
                >
                    <h2 className="font-semibold text-lg mb-6 text-gray-900 dark:text-white">
                        Recent Activity
                    </h2>

                    <ul className="space-y-5 text-sm">
                        {[
                            ["Viewed project – Job Application Tracker", "2 mins ago"],
                            ["Scrolled to Analytics section", "6 mins ago"],
                            ["Clicked Contact button", "12 mins ago"],
                        ].map(([text, time], i) => (
                            <li key={i} className="flex items-center justify-between">
                                <span className="text-gray-700 dark:text-gray-300">
                                    {text}
                                </span>
                                <span className="text-gray-500">
                                    {time}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default Analytics;

