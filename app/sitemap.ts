import type { MetadataRoute } from "next"
import { BUSINESS } from "@/lib/site"
import { VEHICLES } from "@/lib/vehicles"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS.siteUrl
  const armada = VEHICLES.map((v) => ({
    url: `${base}/armada/${v.slug}`,
    lastModified: new Date(),
    priority: 0.8,
  }))
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...armada,
  ]
}