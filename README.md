# Slash Basketball

Slash 的 NBA 球員研究網站：三天一位球員，看打法、查數據、拆合約，再加上自己的觀賽判斷。

想看看 AI 研究籃球能到什麼程度，純粹個人想法，歡迎一起討論。

## 內容

每位球員一篇 Markdown，放在 `content/players/`，frontmatter 為 JSON。
`status: "draft"` 的文章只在本地開發與 Vercel preview 顯示，不進 sitemap；
改成 `"published"` 後才會出現在正式站。

## 開發

```bash
npm install
npm run dev
npm run build
```
