/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,DELETE,PATCH,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
          },
        ],
      },
    ];
  },
  webpack: (config) => {
    config.optimization.splitChunks = config.optimization.splitChunks || {};
    if (typeof config.optimization.splitChunks === "object") {
      config.optimization.splitChunks.minSize = 100_000;
    }
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "imagedelivery.net",
        // Allow all Cloudflare Image Delivery paths
      },
      {
        protocol:"https",
        hostname:"res.cloudinary.com"
      }
    ],
  },
  compiler: {
    styledComponents: true,
  },
  trailingSlash: true,
  env: {
    WHOIS_API: process.env.WHOIS_API,
    MAIL_TO: process.env.MAIL_TO,
    NODEMAILER_EMAIL: process.env.NODEMAILER_EMAIL,
    NODEMAILER_PW: process.env.NODEMAILER_PW,
    NODEMAILER_HOST: process.env.NODEMAILER_HOST,
    RECAPTCHA_SECRET_KEY: process.env.RECAPTCHA_SECRET_KEY,
    DEALS_AUTH_TOKEN: process.env.DEALS_AUTH_TOKEN,
    // Optional: Add Cloudflare credentials here if needed for server-side operations
    // CLOUDFLARE_ACCOUNT_ID: process.env.CLOUDFLARE_ACCOUNT_ID,
    // CLOUDFLARE_API_TOKEN: process.env.CLOUDFLARE_API_TOKEN,
  },
};

export default nextConfig;
