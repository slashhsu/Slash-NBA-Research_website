import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlayerArticleView } from "@/components/site";
import { getPlayerArticle, getPlayerArticles } from "@/lib/player-content";
import { SITE_NAME, SITE_URL, publicRobots } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPlayerArticles()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const article = await getPlayerArticle((await params).slug);
  if (!article) return {};
  const url = `${SITE_URL}/players/${article.slug}`;
  return {
    title: `${article.player}｜${article.title}｜${SITE_NAME}`,
    description: article.summary,
    alternates: { canonical: url },
    robots: article.status === "draft" ? { index: false, follow: false } : publicRobots(),
    openGraph: {
      type: "article",
      locale: "zh_TW",
      url,
      siteName: SITE_NAME,
      title: `${article.player}｜${article.title}`,
      description: article.summary,
    },
  };
}

export default async function PlayerPage({ params }: { params: Promise<{ slug: string }> }) {
  const article = await getPlayerArticle((await params).slug);
  if (!article) notFound();
  return <PlayerArticleView article={article} />;
}
