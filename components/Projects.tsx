import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Ghasa – Food Delivery App",
    description:
      "A full-stack food delivery platform with real-time ordering, admin dashboard, and modern UI.",
    tech: ["Next.js", "Tailwind", "Node.js", "MongoDB"],
    github: "https://github.com/",
    live: "#",
  },
  {
    title: "Decentralized Payment Gateway",
    description:
      "Blockchain-based payment gateway with NFT-powered receipts using smart contracts.",
    tech: ["Solidity", "Web3.js", "Next.js"],
    github: "https://github.com/",
    live: "#",
  },
  {
    title: "Shipping Rate Management System",
    description:
      "Admin dashboard for parsing multi-vendor Excel rate cards and calculating dynamic shipping costs.",
    tech: ["Next.js", "MongoDB", "XLSX", "MinIO"],
    github: "https://github.com/",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          <span className="text-emerald-400">Projects</span>{" "}
          <span className="text-white">I’ve Built</span>
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-emerald-600/40 rounded-xl p-6 hover:border-emerald-400 transition hover:shadow-[0_0_40px_rgba(16,185,129,0.25)]"
            >
              <h3 className="text-xl font-semibold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 border border-emerald-500 text-emerald-400 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-emerald-400"
                >
                  <FaGithub /> Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-emerald-400"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
