import type { Metadata } from "next";

// Canonical origin is explicit: never trust a request Host header or a preview URL.
export const SITE_URL = "https://slashbasketball.com";
export const SITE_NAME = "Slash Basketball";
export const PRIVATE_ROBOTS = { index: false, follow: false } as const;
export const publicRobots = () =>
  process.env.VERCEL_ENV === "preview" ? PRIVATE_ROBOTS : { index: true, follow: true };

export const HOME_METADATA: Metadata = {
  title: "Slash Basketball｜NBA 球員研究",
  description:
    "NBA 球員特性研究：強在哪、弱在哪，適合什麼打法和角色，數據與實際比賽內容對照，加上 Slash 的觀賽判斷。想看看 AI 研究籃球能到什麼程度，純粹個人想法，歡迎一起討論。",
  alternates: { canonical: `${SITE_URL}/` },
  robots: publicRobots(),
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: "Slash Basketball｜NBA 球員研究",
    description: "NBA 球員特性研究：強在哪、弱在哪，適合什麼打法和角色，數據與實際比賽內容對照，加上 Slash 的觀賽判斷。",
  },
};
