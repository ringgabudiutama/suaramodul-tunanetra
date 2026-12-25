import type { NextConfig } from "next";

const config: NextConfig = {
  // Paket ini berjalan langsung di Node, jangan ikut dibungkus Next.
  serverExternalPackages: ["pdfjs-dist", "@napi-rs/canvas", "tesseract.js", "sharp"],
  poweredByHeader: false,
  devIndicators: false,
};

export default config;
