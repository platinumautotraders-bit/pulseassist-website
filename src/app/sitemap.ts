import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://pulseassist.ai";
  const now = new Date().toISOString();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/features`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/features/computer-control`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/features/voice-calls`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/features/social-media`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/features/identity`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/features/collective`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/use-cases/companion`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/use-cases/business`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/use-cases/developer`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/use-cases/creator`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/security`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/docs`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
