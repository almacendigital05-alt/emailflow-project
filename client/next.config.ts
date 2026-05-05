import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Permite generar una versión estática para Firebase Hosting
  images: {
    unoptimized: true, // Necesario para hosting estático
  },
};

export default nextConfig;
