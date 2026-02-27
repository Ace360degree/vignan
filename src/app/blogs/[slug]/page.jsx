import React from "react";
import Link from "next/link";
import { fetchBlog } from "@/lib/api";
import BlogTopicRequest from "@/app/components/BlogTopicRequest";
import RelatedBlogs from "@/app/components/RelatedBlogs";

export default async function BlogInnerPage({ params }) {
    const { slug } = await params;
    let blog = null;

    try {
        blog = await fetchBlog(slug);
    } catch (error) {
        console.error("Error fetching blog:", error);
    }

    if (!blog) {
        return (
            <div className="min-h-screen bg-[#02101c] flex items-center justify-center text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Blog Not Found</h1>
                    <Link href="/blogs-main" className="text-[#8ed3e3] hover:underline">
                        Back to All Blogs
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="bg-[#02101c] min-h-screen text-slate-300 font-sans selection:bg-[#8ed3e3] selection:text-[#02101c]">
            {/* Header / Nav Area (Assuming global nav exists, just adding top padding) */}
            <div className="pt-24 lg:pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

                {/* Back Button */}
                <div className="mb-8">
                    <Link href="/blogs-main" className="inline-flex items-center text-xs font-bold tracking-widest text-slate-400 hover:text-white border border-slate-700 hover:border-white px-6 py-3 rounded-full uppercase transition-all">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to All Blogs
                    </Link>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Content Area */}
                    <article className="w-full lg:w-2/3">
                        {/* Meta */}
                        <div className="flex items-center gap-4 mb-6 text-xs font-bold tracking-widest text-[#f59e0b] uppercase">
                            <span>{blog.acf?.category || 'Industry Guide'}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-400">{new Date(blog.date).toLocaleDateString()}</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-5xl font-bold text-white mb-8 leading-tight">
                            {(blog.acf?.title || blog.title.rendered).split(/(\[.*?\])/).map((part, index) => {
                                if (part.startsWith('[') && part.endsWith(']')) {
                                    return <span key={index} className="text-[#8ed3e3]">{part.slice(1, -1)}</span>;
                                }
                                return <span key={index} dangerouslySetInnerHTML={{ __html: part }} />;
                            })}
                        </h1>

                        {/* Excerpt/Intro */}
                        {blog.acf?.short_description && (
                            <div className="text-lg lg:text-xl text-slate-200 leading-relaxed mb-10 border-l-4 border-[#8ed3e3] pl-6 font-medium">
                                {blog.acf.short_description}
                            </div>
                        )}

                        {/* Content Body - Render Blocks Dynamically */}
                        <div className="prose prose-invert prose-lg max-w-none text-slate-300
                            prose-headings:text-white prose-headings:font-bold 
                            prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:border-b prose-h2:border-slate-800 prose-h2:pb-4
                            prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6
                            prose-p:leading-relaxed prose-p:mb-6
                            prose-strong:text-white prose-strong:font-bold
                            prose-ul:list-disc prose-ul:pl-6 prose-li:mb-2 prose-li:marker:text-[#8ed3e3]
                            prose-img:rounded-xl prose-img:shadow-2xl prose-img:my-12 prose-img:border prose-img:border-slate-800">

                            {[1, 2, 3, 4, 5].map((index) => {
                                const blockText = blog.acf?.[`block${index}`];
                                const blockImage = blog.acf?.[`image${index}`];

                                if (!blockText && !blockImage) return null;

                                return (
                                    <React.Fragment key={index}>
                                        {blockText && (
                                            <div
                                                className="mb-16 space-y-6 [&>p]:mb-8 [&>ul]:mb-8 [&>ul]:list-disc [&>ul]:pl-6 [&>ul>li]:mb-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol>li]:mb-4 [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:mt-16 [&>h2]:mb-8 [&>h3]:text-2xl [&>h3]:font-bold [&>h3]:mt-12 [&>h3]:mb-6"
                                                dangerouslySetInnerHTML={{ __html: blockText }}
                                            />
                                        )}
                                        {blockImage && blockImage.url && (
                                            <figure className="mb-20">
                                                <img
                                                    src={blockImage.url}
                                                    alt={blockImage.alt || `Image for section ${index}`}
                                                    className="w-full h-auto rounded-xl shadow-2xl border border-slate-800"
                                                />
                                                {blockImage.caption && (
                                                    <figcaption className="text-center text-sm text-slate-500 mt-4 italic tracking-wide">
                                                        {blockImage.caption}
                                                    </figcaption>
                                                )}
                                            </figure>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>

                    </article>

                    {/* Sidebar */}
                    <aside className="w-full lg:w-1/3 lg:pl-12 space-y-8 lg:sticky lg:top-32 self-start">

                        {/* CTA Card */}
                        <div className="bg-gradient-to-br from-[#1e40af] to-[#172554] p-8 rounded-2xl text-white shadow-xl relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-4">Grow Your Business With VIGNAN</h3>
                                <p className="text-blue-100 mb-6 text-sm leading-relaxed">
                                    Discover How Our Automation Solutions Can Transform Your Manufacturing Operations.
                                </p>
                                <Link href="/contact" className="inline-block theme-btn text-xs font-bold tracking-wider hover:scale-105 active:scale-95 transition-all text-center">
                                    Contact Us
                                </Link>
                            </div>
                            {/* Abstract Decorative Circle */}
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                        </div>

                        {/* In This Article / TOC */}
                        {blog.acf?.in_this_article && (
                            <div className="bg-[#0a1926] border border-slate-800 p-6 rounded-2xl">
                                <h3 className="text-white font-bold mb-4 text-lg">In This Article</h3>
                                <ul className="space-y-3 text-sm text-slate-400">
                                    {blog.acf.in_this_article.split(',').map((item, i) => {
                                        const label = item.trim();
                                        const sectionId = label.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
                                        return (
                                            <li key={i} className="flex items-start">
                                                <span className="mr-2 text-[#8ed3e3] flex-shrink-0">•</span>
                                                <a
                                                    href={`#${sectionId}`}
                                                    className="hover:text-[#8ed3e3] transition-colors"
                                                >
                                                    {label}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}

                        {/* Quick Links */}
                        <div className="bg-[#0a1926] border border-slate-800 p-6 rounded-2xl">
                            <h3 className="text-white font-bold mb-4 text-lg">Quick Links</h3>
                            <ul className="space-y-3 text-sm text-slate-400">
                                <li><Link href="/solutions" className="hover:text-[#8ed3e3] transition-colors">Our Solutions</Link></li>
                                <li><Link href="/industries" className="hover:text-[#8ed3e3] transition-colors">Industries We Serve</Link></li>
                                <li><Link href="/contact" className="hover:text-[#8ed3e3] transition-colors">Request Demo</Link></li>
                            </ul>
                        </div>

                    </aside>
                </div>

                {/* Full Width Section */}
                <BlogTopicRequest />

                {/* Related Blogs Section */}
                <RelatedBlogs currentSlug={slug} />

            </div>
        </main>
    );
}
