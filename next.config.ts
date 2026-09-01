import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            // Cloudinary — admin blog cover images & in-block images
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            // randomuser.me — avatar portraits
            {
                protocol: 'https',
                hostname: 'randomuser.me',
                pathname: '/api/portraits/**',
            },
        ],
    },
};

export default nextConfig;
