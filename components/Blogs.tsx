const blogs = [
  {
    title: "Building Scalable React Applications",
    date: "July 2025",
    excerpt:
      "Key patterns and best practices I follow when building large React and Next.js applications.",
    link: "#",
  },
  {
    title: "Understanding Web3 & Smart Contracts",
    date: "June 2025",
    excerpt:
      "A beginner-friendly guide to blockchain, smart contracts, and real-world Web3 use cases.",
    link: "#",
  },
  {
    title: "Clean UI with Tailwind CSS",
    date: "May 2025",
    excerpt:
      "How I design clean, responsive, and accessible user interfaces using Tailwind CSS.",
    link: "#",
  },
];

const Blogs = () => {
  return (
    <section id="blogs" className="bg-black py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          <span className="text-emerald-400">Latest</span>{" "}
          <span className="text-white">Blogs</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="border border-emerald-600/40 rounded-xl p-6 hover:border-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] transition"
            >
              <p className="text-sm text-gray-400">{blog.date}</p>

              <h3 className="text-lg font-semibold text-white mt-2">
                {blog.title}
              </h3>

              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                {blog.excerpt}
              </p>

              <a
                href={blog.link}
                className="inline-block mt-4 text-emerald-400 text-sm hover:underline"
              >
                Read more →
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blogs;
