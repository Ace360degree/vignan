import Image from "next/image";
import Link from "next/link";
import { fetchBlogs } from "@/lib/api";

export default async function BlogsInsights() {
  let blogs = [];
  try {
    const allBlogs = await fetchBlogs({ per_page: 3 });
    blogs = allBlogs || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
  }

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
              key={blog.id || index}
              className={`bg-[#0b1e31] hover:scale-104 rounded-lg overflow-hidden shadow-lg hover:shadow-blue-900/40 transition duration-300 flex flex-col ${index > 0 ? "hidden md:flex" : "flex"}`}
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src={blog.acf?.cover_image?.url || "/images/placeholder.jpg"}
                  alt={blog.acf?.title || blog.title?.rendered || "Blog post"}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg md:text-xl text-center font-semibold mb-6 leading-snug min-h-[64px]">
                  {blog.acf?.title || blog.title?.rendered}
                </h3>

                {/* Right-aligned Read More */}
                <div className="mt-auto flex justify-end">
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="text-[#8ed3e3]  hover:text-teal-500 text-m font-bold uppercase tracking-wider transition-colors"
                  >
                    READ MORE –
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link href="/blogs-main">
          <button className="theme-btn tracking-widest cursor-pointer">
            READ OUR BLOGS
          </button>
        </Link>
      </div>
    </section>
  );
}
