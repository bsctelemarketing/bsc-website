import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.bsctelemarketing.com";

  const routes = [
    "",
    "/about",
    "/services",
    "/live-chat/human-ai",
    "/live-chat/hvac",
    "/live-chat/plumbers",
    "/live-chat/law-firms",
    "/live-chat/payment-gateways",
    "/live-chat/ecommerce",
    "/live-chat/online-businesses",
    "/live-chat/dental-clinics",
    "/live-chat/real-estate",
    "/live-chat/roofing",
    "/live-chat/cleaning",
    "/live-chat/travel-agencies",
    "/pricing",
    "/industries",
    "/how-it-works",
    "/free-trial",
    "/free-trial?plan=free",
    "/contact",
    "/partners",
    "/faq",
    "/privacy-policy",
    "/terms-of-service",
    "/da",
    "/da/about",
    "/da/services",
    "/da/pricing",
    "/da/industries",
    "/da/how-it-works",
    "/da/free-trial",
    "/da/free-trial?plan=free",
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