import type { Metadata } from "next";
import "./globals.css";
import { HOME_METADATA, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...HOME_METADATA,
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
