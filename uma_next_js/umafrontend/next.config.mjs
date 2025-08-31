/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["http://localhost:3035/files/", "umaapi.theofficeapps.com"],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3035",
      },
    ],
  },
};

export default nextConfig;
