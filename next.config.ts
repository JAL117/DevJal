import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // Animación entre páginas con <ViewTransition> de React (experimental en Next.js 16).
    viewTransition: true,
  },
};

export default nextConfig;
