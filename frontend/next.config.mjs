const isPages = process.env.GITHUB_PAGES === "true";
const repoName = "Proyecto-CODIM";

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isPages ? `/${repoName}` : "",
  assetPrefix: isPages ? `/${repoName}/` : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? `/${repoName}` : "",
  },
};

export default nextConfig;
