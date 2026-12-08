import type { MetadataRoute } from "next";

const baseUrl = "https://sgsglobal.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/advisory", priority: 0.9, changeFrequency: "monthly" },
    { path: "/operations", priority: 0.9, changeFrequency: "monthly" },
    { path: "/digital", priority: 0.9, changeFrequency: "monthly" },
    { path: "/exchange", priority: 0.95, changeFrequency: "weekly" },
    { path: "/venture-studio", priority: 0.95, changeFrequency: "monthly" },
    { path: "/ventures", priority: 0.85, changeFrequency: "monthly" },
    { path: "/global-network", priority: 0.85, changeFrequency: "monthly" },
    { path: "/book", priority: 0.9, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.4, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.4, changeFrequency: "monthly" },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
