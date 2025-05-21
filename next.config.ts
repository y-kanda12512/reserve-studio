import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        domains: [process.env.S3_BASE_URL!],
    },
    env: {
        NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
        API_URL: process.env.API_URL,
        NEXT_PUBLIC_APIKEY: process.env.NEXT_PUBLIC_APIKEY,
        NEXT_PUBLIC_AUTHDOMAIN: process.env.NEXT_PUBLIC_AUTHDOMAIN,
        NEXT_PUBLIC_PROJECTID: process.env.NEXT_PUBLIC_PROJECTID,
        NEXT_PUBLIC_STORAGEBUCKET: process.env.NEXT_PUBLIC_STORAGEBUCKET,
        NEXT_PUBLIC_MESSAGINGSENDERID: process.env.NEXT_PUBLIC_MESSAGINGSENDERID,
        NEXT_PUBLIC_APPID: process.env.NEXT_PUBLIC_APPID,
        S3_BASE_URL: process.env.S3_BASE_URL,
    },
    reactStrictMode: false,
};

export default nextConfig;
