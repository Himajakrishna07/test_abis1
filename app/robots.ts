import { MetadataRoute } from "next";

// PREVIEW SAFETY: Disallow all crawlers until ABIS owner approves go-live.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
