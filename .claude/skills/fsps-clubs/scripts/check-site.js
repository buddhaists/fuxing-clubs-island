#!/usr/bin/env node
/* =========================================================
   fsps-clubs 網站實測腳本
   用法：node check-site.js <網址> [截圖資料夾]
   例如：node check-site.js http://localhost:8765/ /path/to/scratchpad
   以「電腦滑鼠點擊」與「手機觸控點擊」兩種方式檢查：
   頁面錯誤、音訊解鎖、背景音樂啟動、曲風切換與記憶、選單截圖
   ========================================================= */
const path = require('path');
const { chromium, devices } = require('playwright');

const url = process.argv[2];
const outDir = process.argv[3] || process.cwd();
if (!url) {
  console.error('用法：node check-site.js <網址> [截圖資料夾]');
  process.exit(2);
}

let failed = 0;
const mark = (ok, label, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '✅' : '❌'} ${label}${detail ? '：' + detail : ''}`);
};

async function run(browser, name, ctxOpts, useTouch) {
  console.log(`\n===== ${name} =====`);
  const context = await browser.newContext(ctxOpts);
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', (e) => errors.push('頁面錯誤 ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push('主控台 ' + m.text());
  });

  // 記錄所有出現過的提示訊息（點畫面可能觸發其他提示蓋掉音樂提示）
  await page.addInitScript(() => {
    window.__toasts = [];
    document.addEventListener('DOMContentLoaded', () => {
      const el = document.getElementById('toast');
      if (!el) return;
      new MutationObserver(() => window.__toasts.push(el.textContent)).observe(el, { childList: true, characterData: true, subtree: true });
    });
  });
  await page.goto(url);
  await page.waitForTimeout(3000); // 等開場畫面自動關閉

  const hasAudio = await page.evaluate(() => !!window.FX_AUDIO);
  mark(hasAudio, '載入音訊引擎 window.FX_AUDIO');
  if (!hasAudio) {
    console.log('錯誤：', errors);
    await context.close();
    return;
  }

  // 第一次使用者手勢：點畫面中央
  const vp = page.viewportSize();
  if (useTouch) await page.touchscreen.tap(vp.width / 2, vp.height / 2);
  else await page.mouse.click(vp.width / 2, vp.height / 2);
  // 等待音樂提示出現（最多 6 秒）
  await page.waitForFunction(() => (window.__toasts || []).some((t) => /音樂/.test(t)), null, { timeout: 6000 }).catch(() => {});

  const s1 = await page.evaluate(() => ({
    running: FX_AUDIO.isRunning ? FX_AUDIO.isRunning() : null,
    playing: FX_AUDIO.isMusicPlaying ? FX_AUDIO.isMusicPlaying() : null,
    toast: (window.__toasts || []).find((t) => /音樂/.test(t)) || ''
  }));
  mark(s1.running === true, '點一下後音訊開始運作');
  mark(s1.playing === true, '背景音樂開始播放');
  mark(/音樂/.test(s1.toast), '出現背景音樂提示', s1.toast);

  // 打開曲風選單、切換到第二個曲風
  const hasMenu = await page.evaluate(() => !!document.getElementById('tb-music') && !!document.getElementById('music-menu'));
  mark(hasMenu, '工具列有 🎵 按鈕與曲風選單');
  if (hasMenu) {
    await page.evaluate(() => document.getElementById('tb-music').click());
    await page.waitForTimeout(400);
    const target = await page.evaluate(() => {
      const items = [...document.querySelectorAll('[data-mm-style]')];
      const current = FX_AUDIO.getStyle();
      const pick = items.find((b) => b.dataset.mmStyle !== current);
      return pick ? pick.dataset.mmStyle : null;
    });
    mark(!!target, '選單列出曲風');
    await page.screenshot({ path: path.join(outDir, `menu-${name}.png`), timeout: 30000 }).catch((e) => console.log('（截圖逾時，略過）', e.message.split('\n')[0]));
    if (target) {
      await page.evaluate((id) => document.querySelector(`[data-mm-style="${id}"]`).click(), target);
      await page.waitForTimeout(500);
      const s2 = await page.evaluate(() => ({
        style: FX_AUDIO.getStyle(),
        btn: document.getElementById('tb-music').textContent,
        saved: localStorage.getItem(Object.keys(localStorage).find((k) => /audio_prefs$/.test(k)) || '')
      }));
      mark(s2.style === target, '切換曲風', `${target} → 按鈕「${s2.btn}」`);
      mark(!!s2.saved && s2.saved.includes(target), '曲風存入 localStorage');

      await page.reload();
      await page.waitForTimeout(2000);
      const s3 = await page.evaluate(() => FX_AUDIO.getStyle());
      mark(s3 === target, '重新整理後記住曲風', s3);
    }
  }

  // 音效全部呼叫一次，確認不會出錯
  await page.evaluate(() => {
    ['click', 'pop', 'chime', 'success', 'error', 'sparkle', 'jump', 'land', 'whoosh', 'cheer'].forEach((k) => {
      if (typeof FX_AUDIO[k] === 'function') FX_AUDIO[k]();
    });
  });
  await page.waitForTimeout(800);

  const pageErrors = errors.filter((e) => e.startsWith('頁面錯誤'));
  mark(pageErrors.length === 0, '沒有 JavaScript 頁面錯誤');
  if (errors.length) console.log('錯誤與警告（外部網址載入失敗通常是測試環境網路限制）：\n  ' + errors.join('\n  '));
  console.log(`截圖：${path.join(outDir, `menu-${name}.png`)}`);
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    await run(browser, 'desktop', { viewport: { width: 1400, height: 900 } }, false);
    await run(browser, 'phone', devices['Pixel 7'], true);
  } finally {
    await browser.close();
  }
  console.log(failed ? `\n共 ${failed} 項未通過` : '\n全部通過（聽感與音量仍需實際聆聽確認）');
  process.exit(failed ? 1 : 0);
})();
