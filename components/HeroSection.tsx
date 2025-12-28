import Image from "next/image";

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center bg-black pt-20">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <div>
                    <p className="text-emerald-400 font-medium mb-3">
                        Hi, I&apos;m
                    </p>

                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                        <span className="block text-white">SHRISTI</span>
                        <span className="block bg-linear-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                            BAJRACHARYA
                        </span>
                    </h1>

                    <h2 className="mt-4 text-xl md:text-2xl text-gray-300">
                        Full-Stack Developer · UI/UX · Web3
                    </h2>

                    <p className="mt-6 text-gray-400 max-w-xl leading-relaxed">
                        I build scalable web applications with modern technologies.
                        Passionate about clean UI, backend systems, and emerging tech like
                        blockchain and AI.
                    </p>

                    {/* CTA */}
                    <div className="mt-8 flex gap-4">
                        <a
                            href="#projects"
                            className="px-6 py-3 bg-emerald-500 text-black font-semibold rounded-lg hover:bg-emerald-400 transition"
                        >
                            View Projects
                        </a>

                        <a
                            href="/resume.pdf"
                            className="px-6 py-3 border border-emerald-500 text-emerald-400 rounded-lg hover:bg-emerald-500 hover:text-black transition"
                        >
                            Download Resume
                        </a>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative flex justify-center">
                    <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-linear-to-r from-emerald-400 to-emerald-600 p-1">
                        <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                            <Image
                                src="/doremon.jpg"
                                alt="Shristi Bajracharya"
                                width={500}
                                height={500}
                                className="rounded-full object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
