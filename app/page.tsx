import Link from "next/link";
import { PlayerCard, SiteFooter, SiteHeader } from "@/components/site";
import { getPlayerArticles } from "@/lib/player-content";

export default async function HomePage() {
  const articles = (await getPlayerArticles()).slice(0, 6);
  return (
    <main className="public-home" lang="zh-Hant">
      <SiteHeader />
      <div className="page-shell public-content">
        <section className="public-hero" aria-labelledby="home-title">
          <div>
            <p className="eyebrow">NBA player research</p>
            <h1 id="home-title">講球員的特性，<br />慢慢把 NBA 看懂。</h1>
            <p className="public-lead">
              想看看 AI 研究籃球能到什麼程度，純粹個人想法，歡迎一起討論。
            </p>
            <p className="public-lead">
              這裡主要講球員的特性：他強在哪、弱在哪，適合什麼打法和角色，數據跟實際比賽內容對不對得上，再加上我自己的觀賽判斷。
            </p>
            <Link href="/players" className="public-cta">看球員研究 →</Link>
          </div>
          <div className="public-ball" aria-hidden="true" />
        </section>
        <section className="public-latest" aria-labelledby="latest-title">
          <p className="eyebrow">Player research</p>
          <h2 id="latest-title">球員研究</h2>
          {articles.length ? (
            <div className="player-card-grid">
              {articles.map((article) => (
                <PlayerCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <p className="public-note">球員研究準備中。</p>
          )}
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
