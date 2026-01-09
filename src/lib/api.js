const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

/* ===============================
   Categories
================================ */
export async function fetchCategories() {
    const res = await fetch(`${API_BASE}/categories`, {
        cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
}

/* ===============================
   Products by category
================================ */
export async function fetchProductsByCategory(slug) {
    const res = await fetch(`${API_BASE}/products/${slug}`, {
        cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
}

/* ===============================
   Single product (FULL DATA)
================================ */
export async function fetchProduct(id) {
    const res = await fetch(`${API_BASE}/product/${id}`, {
        cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
}

/* ===============================
   Contact form
================================ */
export async function sendEnquiry(data) {
    const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Failed to send enquiry");
    return res.json();
}

/* ===============================
   Blogs
================================ */
export async function fetchBlogs(params = {}) {
    try {
        const urlArgs = new URLSearchParams({
            rest_route: '/wp/v2/posts',
            _embed: 'true',
            ...params
        }).toString();

        const res = await fetch(`https://blogs.vignanelectronics.com/wp/?${urlArgs}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
        });

        if (!res.ok) {
            throw new Error('Failed to fetch blogs');
        }

        const data = await res.json();
        return data;
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return [];
    }
}

export async function fetchBlog(slug) {
    try {
        const res = await fetch(`https://blogs.vignanelectronics.com/wp/?rest_route=/wp/v2/posts&slug=${slug}&_embed`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 60 },
        });

        if (!res.ok) {
            throw new Error('Failed to fetch blog');
        }

        const data = await res.json();
        // WordPress returns an array when searching by slug
        return data.length > 0 ? data[0] : null;
    } catch (error) {
        console.error('Error fetching blog:', error);
        return null;
    }
}
