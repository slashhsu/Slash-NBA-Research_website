import type { Metadata } from "next";
import { PlayerCard, SiteFooter, SiteHeader } from "@/components/site";
import { getPlayerArticles } from "@/lib/player-content";
import { SITE_NAME, SITE_URL, publicRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: `球員研究｜${SITE_NAME}`,
  description: "NBA 球員特性研究：強在哪、弱在哪，適合什麼打法和角色，數據與實際比賽內容對照，加上 Slash 的觀賽判斷。",
  alternates: { canonical: `${SITE_URL}/players` },
  robots: publicRobots(),
};

export default async function PlayersPage() {
  const articles = await getPlayerArticles();
  return (
    <main className="public-home" lang="zh-Hant">
      <SiteHeader />
      <div className="page-shell public-content">
        <section className="player-index">
          <p className="eyebrow">Player research</p>
          <h1>球員研究</h1>
          <p className="public-lead">講球員的特性：強在哪、弱在哪，適合什麼打法和角色，看數據跟實際比賽內容對不對得上，再加上我自己的觀賽判斷。</p>
          <div className="player-card-grid">
            {articles.map((article) => (
              <PlayerCard key={article.slug} article={article} />
            ))}
          </div>
          {articles.length === 0 ? <p className="public-note">球員研究準備中。</p> : null}
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
