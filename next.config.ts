import type { NextConfig } from "next";

// Static export for the GitHub Pages project site:
// https://habeebc84-create.github.io/INTERACT/
// basePath is applied only for production builds so `npm run dev`
// keeps serving at http://localhost:3000/ without the prefix.
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/INTERACT" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  // Note: custom security headers (CSP, X-Frame-Options, Permissions-Policy)
  // cannot be set on GitHub Pages static hosting, so they were removed with
  // the move to static export. The site needs no server, auth, DB or API
  // keys, and microphone access is gated by the browser permission prompt
  // on HTTPS (GitHub Pages is HTTPS, so the Speaker Booth mic works).
};

export default nextConfig;
