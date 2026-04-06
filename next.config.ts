/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'static.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig