import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.bsctelemarketing.com";

  const routes = [
    "",
    "/about",
    "/services",
    "/live-chat/human-ai",
    "/pricing",
    "/industries",
    "/how-it-works",
    "/free-trial",
    "/contact",
    "/partners",
    "/faq",
    "/terms-of-service",
    "/da",
    "/da/about",
    "/da/services",
    "/da/pricing",
    "/da/industries",
    "/da/how-it-works",
    "/da/free-trial",
    "/da/contact",
    "/da/partners",
    "/da/faq",
    "/da/privacy-policy",
    "/da/terms-of-service",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
  }));
}
