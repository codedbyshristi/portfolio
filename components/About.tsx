import React from 'react'

const About = () => {
    return (
        <section id="about" className="bg-black py-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Title */}
                <h2 className="text-3xl md:text-4xl font-bold mb-10">
                    <span className="text-emerald-400">About</span>{" "}
                    <span className="text-white">Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

                    {/* Left Text */}
                    <div className="space-y-6 text-gray-300 leading-relaxed">
                        <p>
                            Hello! I’m{" "}
                            <span className="text-emerald-400 font-medium">
                                Shristi Bajracharya
                            </span>
                            , a passionate full-stack developer who enjoys turning complex
                            problems into clean, user-friendly solutions.
                        </p>

                        <p>
                            I have experience building modern web applications using
                            technologies like React, Next.js, and Tailwind CSS, with backend
                            systems powered by Node.js, Django, and MongoDB.
                        </p>

                        <p>
                            Currently, I’m exploring advanced areas such as Web3, blockchain,
                            and AI-powered systems while continuously improving my UI/UX
                            design skills.
                        </p>
                    </div>

                    {/* Right Highlight Box */}
                    <div className="border border-emerald-500 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-emerald-400 mb-4">
                            What I Focus On
                        </h3>

                        <ul className="space-y-3 text-gray-300">
                            <li>⚡ Building scalable full-stack applications</li>
                            <li>🎨 Designing clean & intuitive UI</li>
                            <li>🔗 Exploring blockchain & Web3</li>
                            <li>🤖 Learning AI & data-driven systems</li>
                        </ul>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default About