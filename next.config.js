/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "cdn.coverr.co",
      },
      {
        protocol: "https",
        hostname: "localhost",
      },
    ],
  },
  // Agar video background use kar raha hai toh ye bhi add kar de (optional)
  // webpack: (config) => {
  //   config.module.rules.push({
  //     test: /\.(mp4|webm)$/,
  //     use: {
  //       loader: 'file-loader',
  //       options: {
  //         publicPath: '/_next',
  //         name: 'static/media/[name].[hash].[ext]',
  //       },
  //     },
  //   });
  //   return config;
  // },
};

module.exports = nextConfig;