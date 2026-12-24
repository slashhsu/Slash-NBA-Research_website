import type { MetadataRoute } from "next";
import { getPublishedPlayerArticles } from "@/lib/player-content";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Drafts stay out until they are published.
  const players = await getPublishedPlayerArticles();
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/players` },
    ...players.map((article) => ({
      url: `${SITE_URL}/players/${article.slug}`,
      lastModified: article.updatedAt,
    })),
  ];
}
