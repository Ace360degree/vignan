import Image from "next/image";

export default function BlogsInsights() {
  const blogs = [
    {
      image: "/images/blog1.png",
      title: "The Role of IoT in Machine Automation",
      link: "#",
    },
    {
      image: "/images/blog2.png",
      title: "Choosing the Right Controller for Injection Molding",
      link: "#",
    },
    {
      image: "/images/blog3.png",
      title: "How Automation Increases Factory Efficiency",
      link: "#",
    },
  ];

  return (
    <section className="relative bg-[#071424] text-white py-20 overflow-hidden">
      <div className="max-w-7xl fade-in-up mx-auto px-6 md:px-12 lg:px-20 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-semibold mb-3">
          Blogs & Insights
        </h2>
        <p className="text-gray-300 mb-12 max-w-2xl mx-auto">
          Stay updated on automation trends, product innovations, and industry
          insights.
        </p>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className={`bg-[#0b1e31] hover:scale-104 rounded-lg overflow-hidden shadow-lg hover:shadow-blue-900/40 transition duration-300 flex flex-col ${index > 0 ? "hidden md:flex" : "flex"}`}
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg md:text-xl text-center font-semibold mb-6 leading-snug min-h-[64px]">
                  {blog.title}
                </h3>

                {/* Right-aligned Read More */}
                <div className="mt-auto flex justify-end">
                  <a
                    href={blog.link}
                    className="text-[#8ed3e3]  hover:text-teal-500 text-m font-bold uppercase tracking-wider transition-colors"
                  >
                    READ MORE –
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button className="theme-btn tracking-widest">
          READ OUR BLOGS
        </button>
      </div>
    </section>
  );
}
