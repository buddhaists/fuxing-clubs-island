# 復興國小之福星社團翱翔島 🏝️
> **屏東縣屏東市復興國民小學 天空之城 3D 社團探索與志願選課互動網**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbuddhaists%2Ffuxing-clubs-island)

## 🌐 線上站點連結
* **GitHub Pages 官方站點**：[https://buddhaists.github.io/fuxing-clubs-island/](https://buddhaists.github.io/fuxing-clubs-island/)
* **Vercel 備份鏡像站點**：[https://fuxing-clubs-island.vercel.app/](https://fuxing-clubs-island.vercel.app/)

---

## ✨ 核心特色與架構
1. **3D 天空之城八角浮空群島**：
   * 包含中心「福星總部核心島」與 5 座主題浮空群島（活力動感體育島、天籟創藝美育島、智創探索科技島、博學文采語文島、全人共融博雅島）。
   * 手作切角岩層底座、雲海浮空特效、日落傍晚與星夜即時天色變換。
2. **20 社團動態微縮模型與師生教學現場**：
   * 棒球、籃球、桌遊、西洋棋、陶藝、程式、漫畫、舞蹈、蝶古巴特、手作、街舞、柔道、陶笛、剪紙、繪本、直排輪、足球、樂樂棒球、田徑。
   * 依據時段動態呈現：白天上課全員到齊展示教學動態；傍晚與夜間非上課時段沉靜休養，點擊社團即時召喚師生並歡呼跳動 3 次後恢復原動作。
3. **系統管理員統一後台**：
   * 提供 20 社團全欄位編輯、JSON / CSV 檔案批次匯入上傳、消息公告發布與安全密碼管理。
4. **即時生成音樂與音效（零外部音訊檔）**：
   * 背景音樂依白天／黃昏／星夜／自由漫遊自動變換曲風，雨天與颱風轉為柔和憂鬱調性。
   * 天氣環境音：雨聲、風聲、颱風雷聲、白天鳥鳴、高溫蟬鳴、夜晚蟋蟀。
   * 互動音效：跳躍、落地、福星閃耀、導覽飛行呼嘯、歡呼喝采、登入成功／錯誤提示。
   * 點工具列「🎵」可選擇曲風（預設為福星進行曲）：福星進行曲、自動切換（依時段天氣與漫遊變換）、晨光輕快、黃昏溫柔、星夜音樂盒、冒險漫遊、雨天沉思。
   * 背景音樂與「🔔 音效」可分別開關，選擇的曲風與開關設定自動記憶。
5. **選課輔助工具**：
   * 1～6 年級選課導航矩陣、適性小測驗、線上志願回條列印、自由漫遊 RPG 模式。

---

## 🚀 Vercel 備份與自動部署設定
本專案已內建 `vercel.json` 靜態部署設定。若需在 Vercel 上即時同步最新內容：
1. 點擊上方的 **Deploy with Vercel** 按鈕一鍵完成同步部署。
2. 或登入 [Vercel 控制台 (vercel.com)](https://vercel.com/)，在專案 `fuxing-clubs-island` 的 **Settings > Git** 中連結 GitHub 儲存庫 `buddhaists/fuxing-clubs-island`，之後每一次推送至 `main` 分支皆會自動觸發 Vercel 建置部署。

---

## 🛠️ fsps-clubs 製作技能
本專案的製作過程（建立社團島網站、背景音樂與音效、測試、PR、GitHub Pages 與 Vercel 部署）已整理成通用的 Claude Code 技能，可套用到其他學校：
* 技能位置：[`.claude/skills/fsps-clubs/`](.claude/skills/fsps-clubs/)
* 使用說明：[`.claude/skills/fsps-clubs/使用說明.md`](.claude/skills/fsps-clubs/使用說明.md)
