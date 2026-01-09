import React from 'react';
import Link from 'next/link';
import { fetchBlogs } from '@/lib/api';

const RelatedBlogs = async ({ currentSlug }) => {
    // Fetch 4 posts to ensure we have enough even after filtering out the current one
    const blogs = await fetchBlogs({ per_page: 4 });

    // Filter out the current blog and limit to 3
    const relatedBlogs = blogs
        .filter(blog => blog.slug !== currentSlug)
        .slice(0, 3);

    if (relatedBlogs.length === 0) return null;

    return (
        <div className="mt-24 pt-16 border-t border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {relatedBlogs.map((blog) => (
                    <Link
                        key={blog.id}
                        href={`/blogs/${blog.slug}`}
                        className="group bg-[#02101c] border border-slate-800 rounded-2xl overflow-hidden hover:border-[#8ed3e3] transition-all duration-300 flex flex-col h-full"
                    >
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden">
                            <img
                                src={blog.acf?.cover_image?.url || '/images/blog-placeholder.jpg'}
                                alt={blog.title.rendered}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="text-[#f59e0b] text-[10px] font-bold tracking-widest uppercase mb-3">
                                {blog.acf?.category || 'INDUSTRY GUIDE'}
                            </div>
                            <h3 className="text-white text-lg font-bold mb-3 leading-tight group-hover:text-[#8ed3e3] transition-colors line-clamp-2">
                                {blog.acf?.title || blog.title.rendered}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                {blog.acf?.short_description}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="text-center">
                <Link
                    href="/blogs-main"
                    className="inline-block border border-slate-600 text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-[#02101c] transition-all"
                >
                    View All Blogs
                </Link>
            </div>
        </div>
    );
};

export default RelatedBlogs;
