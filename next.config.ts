import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['picsum.photos'],

    
    loader: 'custom',
    loaderFile: './loader.ts', 
  },
  
};

export default nextConfig;
