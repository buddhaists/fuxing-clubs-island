# 02 背景音樂與音效

完整程式在 `templates/audio.js`，複製到網站的 `js/audio.js` 即可使用。它不需要任何音訊檔。

## 一、安裝到網站（4 步）

1. **複製檔案**：`templates/audio.js` → `js/audio.js`。
   - 把檔案最上方的 `STORE_KEY = 'fx_audio_prefs'` 改成新網站自己的前綴（例如 `abc_audio_prefs`），避免同網域的網站互相影響。
2. **載入順序**：在 `index.html` 中，`<script src="js/audio.js">` 要放在主程式（`app.js`）之前。
3. **取得物件**：主程式中寫 `const Sound = window.FX_AUDIO;`，原本的點擊音效改呼叫 `Sound.click()`、`Sound.pop()`、`Sound.chime()`。
4. **工具列按鈕與選單**：
   ```html
   <button id="tb-music" class="tb on" aria-haspopup="menu" aria-expanded="false" aria-controls="music-menu">🎵 進行曲</button>
   <button id="tb-sound" class="tb on">🔔 音效</button>
   <div id="music-menu" class="music-menu hidden" role="menu" aria-label="選擇背景音樂"></div>
   ```
   選單的渲染方式參考下面「三、曲風選單」。

## 二、`window.FX_AUDIO` 介面

| 方法 | 用途 |
|---|---|
| `click()`、`pop()`、`chime()` | 基本 UI 音效 |
| `success()`、`error()` | 登入成功／失敗等提示 |
| `sparkle()` | 找到彩蛋、收集物品 |
| `jump()`、`land()` | 漫遊角色跳躍、落地 |
| `whoosh()` | 相機飛行、導覽換島 |
| `cheer()` | 歡呼、加油 |
| `toggle()`／`isEnabled()` | 開關音效 |
| `toggleMusic()`／`isMusicEnabled()` | 開關背景音樂（含天氣環境音） |
| `styles` | 曲風清單 `[{ id, short, icon, name, desc }]` |
| `getStyle()`／`setStyle(id)` | 目前曲風／選擇曲風（會立即從新小節開始，並自動開啟音樂） |
| `getAutoStyle()` | 「自動」模式下目前選到的曲風 |
| `setScene({ theme, weather, roam })` | 告訴引擎目前場景：`theme` 為 `day`／`dusk`／`night`；`weather` 為 `clear`／`clouds`／`rain`／`cold`／`heat`／`typhoon`；`roam` 為是否在漫遊模式 |
| `unlock()` | 在使用者手勢中呼叫，用來解鎖音訊（見下方） |
| `isRunning()`、`isMusicPlaying()` | 音訊是否真的在運作 |

設定（音效開關、音樂開關、曲風、是否自己選過）存在 localStorage。

## 三、主程式要接的三件事

**1. 首次手勢解鎖（最重要）**：瀏覽器要有「有效手勢」才能出聲，而且手機上手指剛碰到螢幕（`pointerdown`）不算。

```js
const unlockEvents = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
let musicToastShown = false;
const checkAudioRunning = () => {
  if (!Sound.isRunning()) return;
  if (Sound.isMusicEnabled() && !musicToastShown) {
    musicToastShown = true;
    showToast('🎵 背景音樂已開啟，點工具列「🎵」可選擇曲風或關閉');
  }
  unlockEvents.forEach((ev) => window.removeEventListener(ev, unlockAudio, true));
};
const unlockAudio = () => {
  syncAudioScene();
  Sound.unlock();
  checkAudioRunning();
  setTimeout(checkAudioRunning, 300); // resume() 是非同步的
};
unlockEvents.forEach((ev) => window.addEventListener(ev, unlockAudio, true));
```

**2. 場景同步**：每 2 秒把 3D 世界的時段、天氣、漫遊狀態傳給引擎；切換漫遊時也立即同步一次。

```js
function syncAudioScene() {
  Sound.setScene({ theme: world.currentTimeTheme, weather: world.currentWeatherType, roam: !!state.roam });
}
setInterval(syncAudioScene, 2000);
```

**3. 曲風選單**：點 `#tb-music` 時打開 `#music-menu`，列出 `Sound.styles`，每個項目呼叫 `Sound.setStyle(id)`；底部放「關閉／開啟背景音樂」按鈕呼叫 `Sound.toggleMusic()`。選單用 `position: fixed`，依按鈕的 `getBoundingClientRect()` 定位在按鈕上方，並限制在畫面左右 16px 內（手機寬度也放得下）。點選單外面或按 Esc 關閉。工具列按鈕文字顯示目前曲風的 `short`，音樂關閉時顯示「🎵 音樂關」。

## 四、曲風與參數

內建曲風（`MOODS` 物件）：

| id | 名稱 | 速度 | 特色 |
|---|---|---|---|
| `day` | 晨光輕快 | 96 | 明亮、輕打擊 |
| `dusk` | 黃昏溫柔 | 78 | 無打擊、溫柔 |
| `night` | 星夜音樂盒 | 64 | 音樂盒鈴聲 |
| `roam` | 冒險漫遊 | 118 | 最快、完整鼓組 |
| `rain` | 雨天沉思 | 72 | vi-IV-I-V 憂鬱和弦 |
| `march` | 福星進行曲 | 112 | 小鼓滾奏、運動會風（預設） |
| `auto` | 自動切換 | — | 依時段、天氣、漫遊自動選 |

每個曲風的參數：

- `root`：調性主音（MIDI 編號，60 = C4）
- `bpm`：速度
- `prog`：和弦進行（大調音階度數，0 = I、3 = IV、4 = V、5 = vi）
- `drums`：打擊強度 0～1（1 會加小鼓）
- `bass`、`arp`：在一小節 8 個八分音符中的哪幾拍出現
- `melody`：旋律密度 0～1
- `cutoff`：音色亮度（低通濾波頻率）
- `padGain`：鋪底和弦音量
- `musicBox: true`：琶音改成音樂盒音色；`roll: true`：進行曲小鼓滾奏

**新增曲風**：在 `MOODS` 加一組參數，再到 `STYLES` 加 `{ id, short, icon, name, desc }`，兩邊的 `id` 要一致。

**改預設曲風**：改 `DEFAULT_STYLE`，並在說明文字加上「（預設）」。因為有 `styleChosen` 記號，**沒自己選過的舊訪客也會套用新預設**，自己選過的不受影響。改 `index.html` 裡 `#tb-music` 的初始文字。

## 五、天氣環境音

跟著 `setScene` 的天氣與時段自動播放：雨天有雨聲；颱風有強風、大雨、偶爾雷聲；寒流有風聲；白天有鳥鳴；高溫白天有蟬鳴；黃昏與夜晚有蟋蟀。環境音跟背景音樂共用同一個開關。

## 六、無聲排查（使用者說「聽不到音樂」）

依序確認：

1. **網站是否已更新**：工具列有沒有「🎵」按鈕？沒有的話是部署沒同步或瀏覽器快取 → 見 `05-deploy.md`，請使用者按 Ctrl+Shift+R 強制重新整理。
2. **有沒有點過畫面**：瀏覽器規定點過才能出聲。點完應該會跳出「🎵 背景音樂已開啟」提示。
3. **iPhone 側邊靜音開關**：引擎已用 `navigator.audioSession` 或無聲音檔處理；若是很舊的 iOS，請使用者關掉靜音開關試試。
4. **按鈕音效有沒有聲音**：音效有聲、音樂沒聲 → 檢查音樂開關與曲風；兩個都沒聲 → 裝置音量或瀏覽器分頁被靜音。
5. **音量太小**：手機喇叭聽不到 100Hz 以下，引擎已為貝斯加高八度泛音；仍太小可調高 `musicBus` 目標音量或各聲部 `gain`。
6. 請使用者回報：裝置與瀏覽器、有沒有「🎵」按鈕、有沒有跳出提示、按鈕音效有沒有聲音。
