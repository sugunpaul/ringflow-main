import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

const routes = [
  { path: "/", priority: 1 },
  { path: "/features", priority: 0.9 },
  { path: "/how-it-works", priority: 0.9 },
  { path: "/industries", priority: 0.8 },
  { path: "/pricing", priority: 0.9 },
  { path: "/request-demo", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/login", priority: 0.3 },
  { path: "/register", priority: 0.5 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: new URL(path, env.appUrl).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
