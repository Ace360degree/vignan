import React from "react";
import CommonHero from "@/app/components/CommonHero";
import Link from "next/link";
import { fetchBlogs } from "@/lib/api";

export default async function BlogsMainPage() {
    let blogs = [];
    try {
        const fetchedBlogs = await fetchBlogs();
        if (Array.isArray(fetchedBlogs)) {
            blogs = fetchedBlogs;
        }
    } catch (error) {
        console.error("Error fetching blogs:", error);
    }

    const featuredBlog = blogs.length > 0 ? blogs[0] : null;
    const otherBlogs = blogs.length > 1 ? blogs.slice(1) : [];

    return (
        <main className="bg-[#02101c]">
            <CommonHero
                backgroundImage="/images/blogsmain/image.png"
                badge="PUBLICATIONS"
                title={<>Blogs & Insights - <br /><span className="text-[#8ed3e3]">Ideas. Innovation. Industrial Excellence.</span></>}
                description={[
                    "At Vignan Electronics, we decode what's next in motion control, industrial automation, smart manufacturing, and Industry 4.0. Our blogs & insights section is built to empower machine builders, OEMs, and factory leaders with meaningful, actionable knowledge.",
                    "Each article blends engineering clarity with real-world use cases, helping you understand how automation—from advanced HMIs to servo-driven controls—can shift operational efficiency, reduce downtime, and unlock new production performance benchmarks."
                ]}
                primaryBtn={{
                    text: "EXPLORE BLOGS",
                    link: "#blogs"
                }}
                secondaryBtn={{
                    text: "CONNECT WITH US",
                    link: "/Contact"
                }}
                showStats={false}
            />

            <div id="blogs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-white">
                {/* Featured Blog */}
                {featuredBlog && (
                    <div className="mb-16 border border-[#1e293b] rounded-2xl p-8 bg-[#0a1926] relative overflow-hidden group">
                        <div className="flex flex-col lg:flex-row gap-8 items-center">
                            <div className="w-full lg:w-1/2 relative h-64 lg:h-80 rounded-xl overflow-hidden">
                                {/* Placeholder for image if not real */}
                                <img
                                    src={featuredBlog.acf?.cover_image?.url || "/images/placeholder.jpg"}
                                    alt={featuredBlog.acf?.title || featuredBlog.title.rendered}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-[#8ed3e3] text-[#02101c] text-xs font-bold px-3 py-1 rounded-full uppercase">
                                    Featured
                                </div>
                            </div>
                            <div className="w-full lg:w-1/2">
                                <span className="text-[#f59e0b] font-bold text-sm tracking-wider uppercase mb-2 block">
                                    {featuredBlog.acf?.category || 'Uncategorized'}
                                </span>
                                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                                    {featuredBlog.acf?.title || featuredBlog.title.rendered}
                                </h2>
                                <p className="text-gray-400 mb-6 line-clamp-3">
                                    {featuredBlog.acf?.short_description}
                                </p>
                                <div className="flex items-center justify-between mt-auto">
                                    <span className="text-sm text-gray-500 uppercase tracking-wide">
                                        {new Date(featuredBlog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </span>
                                    <Link href={`/blogs/${featuredBlog.slug}`} className="inline-flex items-center px-6 py-2 border border-white/20 rounded-full text-sm font-medium hover:bg-white hover:text-[#02101c] transition-colors duration-300">
                                        READ MORE
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {otherBlogs.map((blog) => (
                        <div key={blog.id} className="bg-[#0a1926] border border-[#1e293b] rounded-xl overflow-hidden hover:border-[#8ed3e3]/50 transition-colors duration-300 flex flex-col">
                            <div className="relative h-48 overflow-hidden group">
                                <img
                                    src={blog.acf?.cover_image?.url || "/images/placeholder.jpg"}
                                    alt={blog.acf?.title || blog.title.rendered}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <span className="text-[#f59e0b] text-xs font-bold tracking-wider uppercase mb-2">
                                    {blog.acf?.category || 'Uncategorized'}
                                </span>
                                <h3 className="text-lg font-bold mb-3 leading-snug line-clamp-2 min-h-[3.5rem]">
                                    {blog.acf?.title || blog.title.rendered}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
                                    {blog.acf?.short_description}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-[#1e293b]">
                                    <span className="text-xs text-gray-500 uppercase">
                                        {new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </span>
                                    <Link href={`/blogs/${blog.slug}`} className="text-xs font-bold border border-white/20 px-4 py-1.5 rounded-full hover:bg-white hover:text-[#02101c] transition-colors">
                                        READ MORE
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
