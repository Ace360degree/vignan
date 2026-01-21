/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'img.youtube.com',
                pathname: '/vi/**',
            },
            {
                protocol: 'https',
                hostname: 'blogs.vignanelectronics.com',
            },
        ],
    },
};

export default nextConfig;
