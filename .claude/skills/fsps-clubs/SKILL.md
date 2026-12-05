---
name: fsps-clubs
description: 為國小（或任何學校）製作「社團 3D 浮空島」互動網站的完整流程：從零建立 Three.js 純靜態網站、填入學校與社團資料、即時天氣與時段效果、Web Audio 即時合成的背景音樂與音效（曲風選單、預設曲風、手機與 iPhone 無聲修正）、瀏覽器實測、提交與建立 PR，以及部署到 GitHub Pages 與 Vercel 並排查沒有同步的問題。當使用者要幫某間學校做社團探索網站、社團地圖、社團島，把現有社團島網站套用到另一間學校，替這類網站加音樂音效、調整曲風，修正聽不到聲音，或部署、重新部署到 Vercel／GitHub Pages 時使用。
---

# fsps-clubs：學校社團 3D 浮空島網站製作技能

這個技能來自「屏東縣復興國小・福星社團翱翔島」的實際製作過程，整理成可以套用到任何學校的通用流程。

## 溝通與產出原則

- 預設用**繁體中文（台灣用語）**跟使用者溝通，提交訊息、PR 也用繁體中文；程式註解用繁體中文，變數與函式名稱用英文。使用者用其他語言時跟著使用者。
- **純靜態網站、沒有建置步驟**：`index.html` + `js/` + `css/` + `vendor/three.min.js`，可以直接放到 GitHub Pages 或 Vercel。
- **聲音全部用 Web Audio 即時合成**，不放音訊檔，沒有版權與檔案大小問題。
- 學校資料（校名、地址、電話、座標、社團、師資）一律來自使用者提供的資料，**不要自己編造**；缺的欄位先留空或問使用者。
- 我聽不到聲音。回報時要說清楚：「程式與畫面已實測，聽感與音量需要使用者實際聆聽確認」。

## 判斷要做哪一段

| 使用者的需求 | 讀哪一份 |
|---|---|
| 幫新學校從零做一個社團島網站，或把現有網站換成另一間學校 | `references/01-build-site.md` |
| 加背景音樂、音效、曲風選單、改預設曲風 | `references/02-audio.md` |
| 「聽不到音樂」「手機沒聲音」 | `references/02-audio.md` 的「無聲排查」 |
| 測試網站或修改是否正常 | `references/03-testing.md` + `scripts/check-site.js` |
| 提交、推送、建立 PR、合併到 main | `references/04-git-pr.md` |
| 部署到 GitHub Pages／Vercel、Vercel 沒有同步、重新部署 | `references/05-deploy.md` |

可直接複製使用的範本放在 `templates/`：

- `templates/audio.js`：完整音訊引擎（背景音樂 7 種曲風、天氣環境音、互動音效），複製到網站的 `js/audio.js` 即可使用
- `templates/data.template.js`：學校與社團資料的欄位範本
- `templates/vercel.json`：Vercel 靜態部署設定
- `templates/CLAUDE.md`：放在新專案根目錄的專案說明範本

## 標準工作順序（每一次修改都照做）

1. **同步分支**：`git fetch origin main`。如果開發分支的 PR 已經合併，用 `git merge --ff-only origin/main` 接到最新 `main`。不要 `reset --hard`、不要 force-push。
2. **修改程式碼**，並同步更新 `README.md` 的功能說明。
3. **語法檢查**：對每個改過的 JS 檔執行 `node --check <檔案>`。
4. **瀏覽器實測**：啟動本機伺服器並執行 `scripts/check-site.js`（電腦與手機各一次，見 `references/03-testing.md`）。版面有改動就截圖檢查。
5. **提交並推送**到開發分支，提交訊息用繁體中文、說明「改了什麼、為什麼」。
6. **使用者明確要求時才建立 PR**；建立後訂閱 PR 動態，合併後檢查 GitHub Pages 與 Vercel 有沒有部署，並回報結果。

## 這次製作過程學到的重點（避免重蹈覆轍）

1. **手機上第一次碰螢幕不算有效手勢**：`pointerdown`（觸控）不能解鎖音訊，要同時監聽 `pointerup`、`touchend`、`click`、`keydown`，並且一直重試到 `AudioContext.state === 'running'`。
2. **iPhone 靜音開關會讓網頁音訊整個消失**：設定 `navigator.audioSession.type = 'playback'`；舊版 iOS 改為循環播放一段無聲 WAV。
3. **手機小喇叭聽不到低音**：貝斯要加高八度泛音，音樂總音量不要太保守。
4. **改預設值要考慮舊訪客**：localStorage 裡已經存了舊值的訪客不會套用新預設，要用「使用者是否自己選過」的記號（`styleChosen`）區分。
5. **Vercel 用 CLI 上傳的專案不會自動同步 GitHub**：要從 Vercel「Import Git Repository」建立專案。合併後在 GitHub 的部署紀錄中只看得到 `github-pages`，就代表 Vercel 沒有接上。
6. **不要用 README 裡的「Deploy with Vercel」按鈕來同步**：它會複製一份新的儲存庫。
