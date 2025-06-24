import type { NextConfig } from "next";

if (!process.env.IMAGE_URL) {
    throw new Error("IMAGE_URL is not defined");
}

const nextConfig: NextConfig = {
    images: {
        domains: [process.env.IMAGE_URL],
    },
    reactStrictMode: false,
};

export default nextConfig;
