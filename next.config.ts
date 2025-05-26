import type { NextConfig } from "next";

if (!process.env.S3_BASE_URL) {
    throw new Error("S3_BASE_URL is not defined");
}

const nextConfig: NextConfig = {
    images: {
        domains: [process.env.S3_BASE_URL],
    },
    reactStrictMode: false,
};

export default nextConfig;
