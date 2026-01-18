const Analytics = () => {
    return (
        <section className="pt-32 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">

                {/* Header */}
                <div className="mb-10">
                    <span className="inline-block mb-3 px-3 py-1 text-xs font-medium text-blue-600 bg-blue-100 rounded-full">
                        Demo Dashboard
                    </span>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Portfolio Analytics
                    </h1>
                    <p className="text-gray-600 mt-2 max-w-2xl">
                        This page demonstrates a sample analytics dashboard UI built to showcase
                        frontend layout, component design, and data presentation skills.
                    </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: "Total Visitors", value: "1,247" },
                        { label: "Page Views", value: "5,432" },
                        { label: "Avg. Session", value: "3m 02s" },
                        { label: "Bounce Rate", value: "32%" },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="bg-white rounded-xl p-6 border border-gray-100"
                        >
                            <p className="text-sm text-gray-500">{item.label}</p>
                            <h3 className="text-2xl font-semibold text-gray-900 mt-2">
                                {item.value}
                            </h3>
                        </div>
                    ))}
                </div>

                {/* Engagement + Devices */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

                    {/* Top Sections */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100">
                        <h2 className="font-semibold text-lg mb-4">
                            Top Sections Visited
                        </h2>

                        {[
                            { name: "Home", value: 1247 },
                            { name: "Projects", value: 892 },
                            { name: "Analytics (Demo)", value: 654 },
                            { name: "Contact", value: 543 },
                        ].map((item) => (
                            <div key={item.name} className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span>{item.name}</span>
                                    <span className="text-gray-500">{item.value}</span>
                                </div>
                                <div className="h-2 bg-gray-200 rounded">
                                    <div
                                        className="h-2 bg-blue-600 rounded"
                                        style={{ width: `${item.value / 13}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Device Distribution */}
                    <div className="bg-white rounded-xl p-6 border border-gray-100">
                        <h2 className="font-semibold text-lg mb-4">
                            Device Distribution
                        </h2>

                        {[
                            { name: "Desktop", value: 58, color: "bg-blue-600" },
                            { name: "Mobile", value: 35, color: "bg-green-500" },
                            { name: "Tablet", value: 7, color: "bg-purple-500" },
                        ].map((item) => (
                            <div key={item.name} className="mb-4">
                                <div className="flex justify-between text-sm mb-1">
                                    <span>{item.name}</span>
                                    <span className="text-gray-500">{item.value}%</span>
                                </div>
                                <div className="h-2 bg-gray-200 rounded">
                                    <div
                                        className={`h-2 rounded ${item.color}`}
                                        style={{ width: `${item.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-xl p-6 border border-gray-100">
                    <h2 className="font-semibold text-lg mb-4">
                        Recent Activity
                    </h2>

                    <ul className="space-y-4 text-sm">
                        <li className="flex justify-between">
                            <span>Project viewed – Job Application Tracker</span>
                            <span className="text-gray-500">2 mins ago</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Scrolled to Analytics section</span>
                            <span className="text-gray-500">6 mins ago</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Clicked Contact button</span>
                            <span className="text-gray-500">12 mins ago</span>
                        </li>
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default Analytics;

