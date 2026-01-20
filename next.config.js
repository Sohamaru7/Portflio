/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable React Strict Mode for better development experience
    reactStrictMode: true,

    // Configure image domains if you use external images
    images: {
        unoptimized: true, // For static export compatibility
    },
}

module.exports = nextConfig
