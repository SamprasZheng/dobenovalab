# DobeNova Lab 部落格 — 發佈流程

> 架構來源：舊站 `SamprasZheng/yxz` 的 `my-website/`（Docusaurus 骨架）。⚠️ 只取骨架，個人文章、個人照片、個人資訊全部已移除，不要把舊站文章複製回來。

## 0. 你只需要做一件事：建立 repo

1. 打開 https://github.com/new
2. Repository name 填 `dobenovalab`
3. 選 **Public**，勾選 **Add a README file**
4. 按 **Create repository**
5. 告訴助理一聲「repo 建好了」

⚠️ 不要自己 push 任何東西，助理會一次推整包上去。

## 1. 助理 push 流程（你說好之後我才做）

```bash
cd ~/workspace/proactivity/dobenovalab-ready
git init
git add .
git commit -m "DobeNova Lab blog launch: 5 posts + rebrand"
git branch -M main
git remote add origin https://github.com/SamprasZheng/dobenovalab.git
git push -u origin main
```

## 2. 上線方式（二選一）

### A. GitHub Pages（預設，不用額外帳號）

1. Repo → Settings → Pages → Build and deployment → Source 選 **GitHub Actions**
2. 選 Docusaurus 官方 workflow（或用 `yarn deploy` 推到 `gh-pages` 分支）
3. 上線網址：`https://SamprasZheng.github.io/dobenovalab/`
4. 注意：`docusaurus.config.ts` 已設好 `baseUrl: '/dobenovalab/'`，不用改

### B. Cloudflare Pages（備案，速度較快）

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → 連接 GitHub → 選 `dobenovalab`
2. Build command：`yarn build`（或 `npm run build`），Output directory：`build`
3. 首次部署後可綁自訂網域

## 3. 每日流程（18:00 固定發片）

| 時間 | 誰 | 做什麼 |
| --- | --- | --- |
| 白天 | 助理 | 起草隔天文章＋Nova 腳本，存在 `blog/`（檔名日期為發佈日） |
| 你有空時 | 你 | 看草稿，回「好」或「改：XXX」 |
| 你說好後 | 助理 | push 到 GitHub，部署自動跑 |
| 18:00 | 系統 | 新文章上線（GitHub Pages 部署完成即上線；如需精準 18:00，用檔名日期＋排程部署，見備註） |

**規則**：沒有你的「好」，不 push、不發佈。草稿可以先寫好放著。

### 關於「準時 18:00」

Docusaurus 是靜態站：文章 push 後部署約 1–3 分鐘即上線。做法是「提前 push、日期設為發佈日」，文章在部署完成後就看得到。若要精準壓在 18:00 整上線，需另加 GitHub Actions 排程（每天 18:00 跑部署），這是上線後第二階段再加的功能，不影響第一天開站。

## 4. 免費下載《AI 工具實測對照表》PDF

- 文章 01 已在文內預留下載位置（「免費下載」段落）。
- PDF 製作方式：對照表轉成一頁 PDF，放 `static/downloads/ai-tools-comparison.pdf`，文內連結到 `/dobenovalab/downloads/ai-tools-comparison.pdf`。
- Email 留名單：先用最簡單的方式——PDF 下載頁放一個表單連結（Google 表單），等流量起來再接正式 Email 工具。

## 5. 10 天庫存檢查表

| 日期 | 文章 | 狀態 |
| --- | --- | --- |
| 12-16 | 《AI 工具實測對照表》10 工具 | ✅ 已完成（含 Nova 腳本） |
| 12-17 | 一支短影片的 5 工具工作流 | ✅ 已完成（含 Nova 腳本） |
| 12-18 | 一篇部落格從找資料到發 Email | ✅ 已完成（含 Nova 腳本） |
| 12-19 | 每天省 1 小時的 AI 自動化入門 | ✅ 已完成（含 Nova 腳本） |
| 12-20 | Nova：為什麼不要每個 AI 工具都付費 | ✅ 已完成（含 Nova 腳本） |
| 12-21 | （待填：工具鏈系列 01） | ⬜ 待寫 |
| 12-22 | （待填） | ⬜ 待寫 |
| 12-23 | （待填） | ⬜ 待寫 |
| 12-24 | （待填） | ⬜ 待寫 |
| 12-25 | （待填） | ⬜ 待寫 |

寫作順序建議：12-21 起接「工具鏈」系列（一件工作串多個工具），延續 12-17～12-19 的工作流主題。

## 6. 本機預覽（上線前檢查用）

```bash
cd dobenovalab-ready
yarn install
yarn start   # http://localhost:3000/dobenovalab/
yarn build   # 正式建置檢查，過了才能 push
```
