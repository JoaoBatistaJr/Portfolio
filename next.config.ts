import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/user-attachments/assets/**",
      },
      {
        protocol: "https",
        hostname: "user-images.githubusercontent.com",
        pathname: "/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/projetos", destination: "/#projects", permanent: true },
      {
        source: "/projetos.html",
        destination: "/#projects",
        permanent: true,
      },
      {
        source: "/en/projects",
        destination: "/en#projects",
        permanent: true,
      },
      { source: "/sobre", destination: "/", permanent: true },
      { source: "/sobre.html", destination: "/", permanent: true },
      { source: "/en/about", destination: "/en", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
