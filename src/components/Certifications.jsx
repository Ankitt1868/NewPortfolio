const Certifications = () => {
    return (
        <section id="certifications" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Title */}
                <h2 className="text-3xl font-bold text-gray-900 mb-12">
                    Certifications
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Certificate Card */}
                    <div className="border rounded-lg p-6 hover:shadow-md transition">
                        <h3 className="font-semibold text-lg text-gray-800">
                            Oracle Cloud Infrastructure (OCI) – AI Foundations Associate
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Oracle • 2025
                        </p>
                    </div>

                    <div className="border rounded-lg p-6 hover:shadow-md transition">
                        <h3 className="font-semibold text-lg text-gray-800">
                            Docker Foundations Professional Certificate
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Docker / LinkedIn Learning • 2025
                        </p>
                    </div>

                    <div className="border rounded-lg p-6 hover:shadow-md transition">
                        <h3 className="font-semibold text-lg text-gray-800">
                            Microsoft Azure AI Essentials
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Microsoft / LinkedIn Learning • 2025
                        </p>
                    </div>

                    <div className="border rounded-lg p-6 hover:shadow-md transition">
                        <h3 className="font-semibold text-lg text-gray-800">
                            Full Stack Web Developer (105+ Hours)
                        </h3>
                        <p className="text-gray-600 mt-2">
                            LinkedIn Learning
                        </p>
                    </div>

                    <div className="border rounded-lg p-6 hover:shadow-md transition">
                        <h3 className="font-semibold text-lg text-gray-800">
                            SQL and Relational Databases 101
                        </h3>
                        <p className="text-gray-600 mt-2">
                            IBM Cognitive Class
                        </p>
                    </div>

                    <div className="border rounded-lg p-6 hover:shadow-md transition">
                        <h3 className="font-semibold text-lg text-gray-800">
                            Python for Beginners – Mastering the Essentials
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Online Certification
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Certifications;
