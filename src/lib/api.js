const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

// Helper to handle fetch errors
async function safeFetch(url, options = {}) {
    try {
        const res = await fetch(url, options);
        if (!res.ok) {
            console.error(`API Error: ${res.status} ${res.statusText} at ${url}`);
            return null;
        }
        return await res.json();
    } catch (error) {
        console.error(`Fetch Failure: ${error.message} at ${url}`);
        return null;
    }
}

/* ===============================
   Categories
================================ */
export async function fetchCategories() {
    return safeFetch(`${API_BASE}/categories`, { cache: "no-store" });
}

/* ===============================
   Products by category
================================ */
export async function fetchProductsByCategory(slug) {
    return safeFetch(`${API_BASE}/products/${slug}`, { cache: "no-store" });
}

/* ===============================
   Single product (FULL DATA)
================================ */
export async function fetchProduct(id) {
    const data = await safeFetch(`${API_BASE}/product/${id}`, { cache: "no-store" });
    if (!data) throw new Error(`Failed to fetch product ${id}`); // Keep throw for critical page data
    return data;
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
    const urlArgs = new URLSearchParams({
        rest_route: '/wp/v2/posts',
        _embed: 'true',
        ...params
    }).toString();

    return safeFetch(`https://blogs.vignanelectronics.com/wp/?${urlArgs}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        next: { revalidate: 60 },
    });
}

export async function fetchBlog(slug) {
    const data = await safeFetch(`https://blogs.vignanelectronics.com/wp/?rest_route=/wp/v2/posts&slug=${slug}&_embed`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        next: { revalidate: 60 },
    });
    return data && data.length > 0 ? data[0] : null;
}

/* ===============================
   Video Tutorials
================================ */
export async function fetchVideoTutorials() {
    return safeFetch(`${API_BASE}/video-tutorials`, { cache: "no-store" });
}

/* ===============================
   Downloads
================================ */
export async function fetchDownloads() {
    return safeFetch(`${API_BASE}/downloads`, { cache: "no-store" });
}

/* ===============================
   Events
================================ */
export async function fetchEvents() {
    return safeFetch(`${API_BASE}/events`, { cache: "no-store" });
}

export async function fetchEvent(id) {
    const data = await safeFetch(`${API_BASE}/events/${id}`, { cache: "no-store" });
    if (!data) throw new Error(`Failed to fetch event ${id}`);
    return data;
}

/* ===============================
   Careers
================================ */
export async function fetchCareers() {
    return safeFetch(`${API_BASE}/careers`, { cache: "no-store" });
}

export async function fetchCareer(id) {
    const data = await safeFetch(`${API_BASE}/careers/${id}`, { cache: "no-store" });
    if (!data) throw new Error(`Failed to fetch career ${id}`);
    return data;
}

/* ===============================
   Form Submissions
================================ */

export async function submitAppointment(data) {
    const res = await fetch(`${API_BASE}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to submit appointment request");
    return res.json();
}

export async function submitCareerApplication(formData) {
    // Note: formData should be a FormData object for file uploads
    const res = await fetch(`${API_BASE}/career-apply`, {
        method: "POST",
        body: formData, // Browser sets Content-Type to multipart/form-data automatically
    });
    if (!res.ok) throw new Error("Failed to submit career application");
    return res.json();
}

export async function submitProductAssistance(data) {
    const res = await fetch(`${API_BASE}/product-assistance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to submit product assistance request");
    return res.json();
}

export async function trackDownload(data) {
    const res = await fetch(`${API_BASE}/track-download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to track download");
    return res.json();
}

export async function subscribeNewsletter(data) {
    const res = await fetch(`${API_BASE}/newsletter-subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to subscribe to newsletter");
    return res.json();
}
