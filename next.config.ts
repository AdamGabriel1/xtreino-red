import type { NextConfig } from "next";

// Vazio local; no deploy o workflow passa o caminho do GitHub Pages (ex.: /xtreino-red).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
