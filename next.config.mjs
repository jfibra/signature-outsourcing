/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/favicon.ico",
        destination:
          "https://aatnogirkheaivvtheva.supabase.co/storage/v1/object/public/mydaily/mydailykit/favicons/a642a623-528e-4dd7-9b26-885dc8a8a7a0/a5b730740439cde0ae6d49002f1149ca.png",
        permanent: false,
      },
      {
        source: "/apple-touch-icon.png",
        destination:
          "https://aatnogirkheaivvtheva.supabase.co/storage/v1/object/public/mydaily/mydailykit/favicons/a642a623-528e-4dd7-9b26-885dc8a8a7a0/54836e1c684112ebccd8fad7ba0deac3.png",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
