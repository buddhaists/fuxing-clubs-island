# 01 建立或改造學校社團 3D 浮空島網站

## 一、先跟使用者確認的資料

開始寫程式之前，先向使用者要齊以下資料（**不要自己編造**，缺的先留空）：

1. **學校基本資料**：全名、簡稱、網站名稱、學期、聯絡單位（地址、電話）。
2. **學校座標**：緯度、經度（Google 地圖上對學校按右鍵就能複製），用於即時天氣。
3. **社團清單**：名稱、可選年級、上課地點、老師、時段、人數上限、簡介、課程內容、亮點。可以是 PDF、簡報、試算表或直接貼上的文字。
4. **社團分類**：通常 4～6 大類，例如球類、體能、音樂、美藝、益智。每一類會變成一座浮空島。
5. **照片**（選用）：每個社團一張，放在 `assets/photos/<社團 id>.jpg`。
6. **網站風格**：主題名稱（如「天空之城」「福星翱翔島」）、吉祥物、主色。

## 二、建議做法：以現有網站為基礎改造

從零寫 3D 場景工作量很大。最快的方式是**複製一份已完成的社團島網站**（例如 `buddhaists/fuxing-clubs-island`），再替換資料與文字：

1. 使用者在 GitHub 上用「Use this template」或 Fork 建立新儲存庫（我不能代為建立儲存庫）。
2. 在新儲存庫中依照下面「三、要替換的地方」逐項修改。
3. 依 `03-testing.md` 實測，再依 `05-deploy.md` 部署。

## 三、要替換的地方（改造清單）

| 位置 | 要改的內容 |
|---|---|
| `js/data.js` 的 `SCHOOL` | 校名、簡稱、網站名、學期、介紹、聯絡資訊、`coordinates: { lat, lon, place }`、選課規則 |
| `js/data.js` 的 `CATEGORIES` | 每座島的 `id`、名稱、emoji、顏色（`color`、`soft`、`grass`、`rock`、`crystal`）、說明、位置 `pos` |
| `js/data.js` 的 `CLUBS` | 每個社團的完整資料（欄位見 `templates/data.template.js`） |
| `js/data.js` 其他 | `LINKS`（島與島之間的串聯光弧）、`SLOTS`（左側雷達的篩選）、`NEWS`、`LIVE_FEED`、`ISLAND_LIVE`、`CLUB_LIVE`、`QUOTES`、`QUIZ` |
| `index.html` | `<title>`、`meta description`、頂部品牌文字、開場畫面文字、吉祥物 |
| `js/app.js` | 天氣站名稱等寫死的學校字樣（用 `grep -n "<舊校名>"` 全部找出來） |
| `js/world.js` | 各島草地上的活動場景依分類 `id` 決定（`populateIslandLawnActivity`），分類 `id` 改名時要一起改 |
| `assets/photos/` | 換成新學校的社團照片，檔名與 `photo` 欄位一致 |
| `README.md` | 網站名稱、網址、功能說明 |
| `CLAUDE.md` | 用 `templates/CLAUDE.md` 改寫 |

替換完成後，用舊校名做一次全文搜尋，確認沒有殘留：

```bash
grep -rn "舊校名\|舊網站名" --include=*.js --include=*.html --include=*.md .
```

## 四、從零建立時的架構（沒有可複製的網站時）

```
index.html            版面、工具列、彈窗容器；依序載入下列 script
vendor/three.min.js   Three.js（本地檔，不依賴 CDN）
js/audio.js           音訊引擎（直接用 templates/audio.js）
js/data.js            學校、分類、社團資料 → window.SCHOOL_DATA 之類的全域物件
js/props.js           3D 小道具與人物模型工具函式
js/world.js           IslandWorld 類別：場景、島嶼、相機、天氣粒子、漫遊角色
js/app.js             UI 邏輯：面板、清單、選課矩陣、測驗、志願回條、後台、工具列
css/style.css         樣式（CSS 變數定義在 :root）
vercel.json           Vercel 靜態部署設定
```

核心功能（依優先順序實作）：

1. 3D 浮空島：中央主島 + 每個分類一座島，島上擺社團展台；點島飛近、點展台開社團面板。
2. 社團詳細面板：簡介、課程、師資時段、可選年級。
3. 清單檢視與搜尋、1～6 年級選課矩陣。
4. 時段與天氣：白天、黃昏、星夜；用 Open-Meteo 依學校座標取得即時天氣，切換下雨、陰天、寒流、高溫、颱風效果。
5. 背景音樂與音效（見 `02-audio.md`）。
6. 加分功能：自動導覽、適性小測驗、志願回條列印、自由漫遊模式、管理員後台（localStorage）。

## 五、安全與隱私提醒

- 管理員後台只是存在瀏覽器 localStorage 的前端功能，**不是真正的權限控管**，不要放任何機密資料。預設帳密要提醒使用者上線前修改。
- 學生照片要確認學校有取得肖像授權。
- Open-Meteo 免費、不需要 API 金鑰，但只傳座標，不要傳任何個人資料。
