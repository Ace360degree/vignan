'use client';

export default function InThisArticle({ items }) {
    if (!items) return null;

    const sections = items.split(',').map((s) => s.trim()).filter(Boolean);

    function scrollToSection(label) {
        // Decode HTML entities for display/matching
        const decoded = label
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#039;/g, "'");

        // 1. Try matching by ID (hyphenated, no special chars)
        const idFromLabel = label
            .replace(/&amp;/g, '')
            .replace(/&[a-z]+;/g, '')
            .replace(/[^a-zA-Z0-9\s-]/g, '')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');

        let target = document.getElementById(idFromLabel);

        // 2. Fallback: find h2/h3 whose text content matches
        if (!target) {
            const headings = document.querySelectorAll('h2, h3');
            for (const h of headings) {
                if (h.textContent.trim().toLowerCase() === decoded.toLowerCase()) {
                    target = h;
                    break;
                }
            }
        }

        // 3. Fallback: partial text match
        if (!target) {
            const headings = document.querySelectorAll('h2, h3');
            for (const h of headings) {
                if (h.textContent.trim().toLowerCase().includes(decoded.toLowerCase().slice(0, 10))) {
                    target = h;
                    break;
                }
            }
        }

        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    return (
        <div className="bg-[#0a1926] border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-white font-bold mb-4 text-lg">In This Article</h3>
            <ul className="space-y-3 text-sm text-slate-400">
                {sections.map((item, i) => {
                    const label = item
                        .replace(/&amp;/g, '&')
                        .replace(/&lt;/g, '<')
                        .replace(/&gt;/g, '>')
                        .replace(/&quot;/g, '"');
                    return (
                        <li key={i} className="flex items-start">
                            <span className="mr-2 text-[#8ed3e3] flex-shrink-0">•</span>
                            <button
                                onClick={() => scrollToSection(item)}
                                className="text-left hover:text-[#8ed3e3] transition-colors cursor-pointer"
                                dangerouslySetInnerHTML={{ __html: label }}
                            />
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
