import { FaDownload } from "react-icons/fa";

const Resume = () => {
  return (
    <section id="resume" className="bg-black py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-emerald-400">My</span>{" "}
            <span className="text-white">Resume</span>
          </h2>

          <a
            href="/resume.pdf"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 px-6 py-3 border border-emerald-500 text-emerald-400 rounded-lg hover:bg-emerald-500 hover:text-black transition"
          >
            <FaDownload /> Download Resume
          </a>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Experience */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6">
              Experience
            </h3>

            <div className="space-y-6 border-l border-emerald-600/40 pl-6">
              <div>
                <h4 className="text-white font-medium">
                  Frontend Developer Intern
                </h4>
                <p className="text-sm text-gray-400">
                  Company Name · 2024
                </p>
                <p className="mt-2 text-gray-300 text-sm">
                  Built responsive UI components using React and Tailwind CSS,
                  improved performance, and collaborated with backend teams.
                </p>
              </div>

              <div>
                <h4 className="text-white font-medium">
                  Full-Stack Developer (Projects)
                </h4>
                <p className="text-sm text-gray-400">
                  Personal & Academic · 2024 – Present
                </p>
                <p className="mt-2 text-gray-300 text-sm">
                  Developed full-stack applications including food delivery,
                  blockchain payment systems, and admin dashboards.
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-semibold text-emerald-400 mb-6">
              Education
            </h3>

            <div className="space-y-6 border-l border-emerald-600/40 pl-6">
              <div>
                <h4 className="text-white font-medium">
                  Bachelor’s Degree (Computer Science)
                </h4>
                <p className="text-sm text-gray-400">
                  University Name · 2021 – Present
                </p>
                <p className="mt-2 text-gray-300 text-sm">
                  Focused on software engineering, web technologies, and
                  distributed systems.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Skills */}
        <div className="mt-16">
          <h3 className="text-xl font-semibold text-emerald-400 mb-6">
            Skills
          </h3>

          <div className="flex flex-wrap gap-3">
            {[
              "React",
              "Next.js",
              "Tailwind CSS",
              "JavaScript",
              "TypeScript",
              "Node.js",
              "Django",
              "MongoDB",
              "Solidity",
              "Git",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 text-sm border border-emerald-500 text-emerald-400 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Resume;
