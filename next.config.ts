import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co.com", // Replace with your hostname
        port: "", // Leave empty if default port
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com", // Replace with your hostname
        port: "", // Leave empty if default port
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com", // Replace with your hostname
        port: "", // Leave empty if default port
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Replace with your hostname
        port: "", // Leave empty if default port
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
