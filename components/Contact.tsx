import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-black py-20">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          <span className="text-emerald-400">Get In</span>{" "}
          <span className="text-white">Touch</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Left */}
          <div className="space-y-6 text-gray-300">
            <p>
              I&apos;m open to internships, freelance work, and collaboration on
              exciting projects. Feel free to reach out!
            </p>

            <div className="space-y-3">
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-emerald-400" />
                youremail@gmail.com
              </p>
              <p className="flex items-center gap-3">
                <FaLinkedin className="text-emerald-400" />
                linkedin.com/in/yourprofile
              </p>
              <p className="flex items-center gap-3">
                <FaGithub className="text-emerald-400" />
                github.com/yourusername
              </p>
            </div>
          </div>

          {/* Right Form */}
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-transparent border border-emerald-600/40 rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-emerald-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-transparent border border-emerald-600/40 rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-emerald-400"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full bg-transparent border border-emerald-600/40 rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-emerald-400 resize-none"
            />

            <button
              type="submit"
              className="px-6 py-3 bg-emerald-500 text-black font-semibold rounded-lg hover:bg-emerald-400 transition"
            >
              Send Message
            </button>
          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
