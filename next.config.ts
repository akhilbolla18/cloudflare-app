/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optional: If using images, Cloudflare has its own image optimization
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
