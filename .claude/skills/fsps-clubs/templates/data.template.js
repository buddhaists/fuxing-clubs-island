/* =========================================================
   學校社團 3D 浮空島網站 — 社團與群島資料範本 (data.js)
   使用方式：
   1. 複製成網站的 js/data.js
   2. 依學校提供的社團資料填寫（不要自行編造校名、電話、師資等資料）
   3. 分類 id 若與現有網站不同，要一起修改 js/world.js 中依分類 id 擺放的島上場景
   ========================================================= */

window.FX_DATA = (function () {
  // 產生年級陣列：G(3, 6) → [3, 4, 5, 6]
  const G = (a, b) => {
    const r = [];
    for (let i = a; i <= b; i++) r.push(i);
    return r;
  };

  /* 學校基本資料 */
  const SCHOOL = {
    name: '○○縣○○市○○國民小學', // 全名
    short: '○○國小', // 簡稱
    site: '○○國小社團翱翔島', // 網站名稱
    term: '○○○ 學年度第○學期',
    tagline: '○ 項多元社團・3D 浮空島探索互動網',
    intro: '學校社團介紹文字……',
    contact: '學務處活動組（地址｜電話）',
    coordinates: { lat: 0, lon: 0, place: '○○' }, // 學校座標（即時天氣用）
    rules: ['★ 步驟一：確認可選年級 ★', '★ 步驟二：排定志願順序 ★', '★ 步驟三：完成登記 ★']
  };

  /* 浮空島：第一座固定是中央主島（id: 'hub'），其餘每一類社團一座 */
  const CATEGORIES = [
    {
      id: 'hub',
      name: '中央主島',
      fullName: '中央主島・社團行政核心',
      short: '主島',
      emoji: '🏰',
      badge: '行政核心・全校總覽',
      color: '#d97706', // 主色（標籤、按鈕）
      soft: '#fef3c7', // 淡色背景
      grass: '#74bd65', // 草地
      rock: '#9e7652', // 岩層
      crystal: '#38bdf8', // 島底水晶
      slogan: '一句話標語',
      desc: '島嶼介紹',
      sceneDesc: '3D 場景描述',
      location: '學務處',
      teacher: '學務處活動組',
      schedule: '週一至週五',
      pos: [0, 0.8, 0] // 島嶼位置 [x, y, z]
    },
    {
      id: 'ball', // 分類 id（英文小寫）
      name: '球類運動島',
      fullName: '球類運動島・球類社團群落',
      short: '球類運動',
      emoji: '⚾',
      badge: '○ 大球類社團',
      color: '#e63946',
      soft: '#fde8ea',
      grass: '#6fbf5f',
      rock: '#a0785a',
      crystal: '#f87171',
      slogan: '',
      desc: '',
      sceneDesc: '',
      location: '',
      teacher: '',
      schedule: '',
      pos: [-20, 0, -12]
    }
    // ……其他分類
  ];

  /* 社團資料：每個社團一筆 */
  const CLUBS = [
    {
      id: 'baseball', // 社團 id（英文小寫，也是照片檔名 assets/photos/baseball.jpg）
      no: 1, // 社團編號（對應學校社團列表）
      name: '棒球社',
      short: '棒球',
      cat: 'ball', // 所屬分類 id
      icon: '⚾',
      grades: G(3, 6), // 可選年級
      gradeTarget: '三～六年級',
      photo: 'baseball', // 照片檔名（不含副檔名），沒有照片就刪掉這行
      featured: false, // 是否為亮點社團
      location: '上課地點',
      teacher: '指導老師',
      schedule: '上課時段',
      enrolled: 0, // 目前人數
      capacity: 30, // 人數上限
      tags: ['標籤一', '標籤二'],
      tagline: '一句話介紹',
      desc: '詳細介紹',
      courses: ['課程內容一', '課程內容二'],
      highlights: ['亮點一', '亮點二']
    }
    // ……其他社團
  ];

  /* 島與島之間的串聯光弧 */
  const LINKS = [{ from: 'ball', to: 'hub', label: '說明文字' }];

  /* 左側雷達的篩選按鈕 */
  const SLOTS = [
    {
      id: 'all',
      label: '🌟 全島總覽',
      desc: '顯示全部社團',
      filterFn: () => true,
      activeCats: ['ball'] // 列出所有非 hub 的分類 id
    }
  ];

  /* 公告與榮耀 */
  const NEWS = [{ tag: '公告', cat: 'hub', clubId: null, time: '學務處', text: '公告內容' }];

  /* 上課實況、各島與各社團的對話氣泡：格式請參考現有網站的 data.js */
  const LIVE_FEED = [];
  const ISLAND_LIVE = {};
  const CLUB_LIVE = {};

  /* 每日名言：[名言, 出處] */
  const QUOTES = [['知之者不如好之者，好之者不如樂之者。', '孔子《論語》']];

  /* 適性小測驗：每個選項 [文字, { 分類id: 分數 }] */
  const QUIZ = [
    {
      q: '下課鐘響了！你最想去哪裡？',
      a: [['衝到球場打球！', { ball: 4 }]]
    }
  ];

  return { SCHOOL, CATEGORIES, CLUBS, LINKS, SLOTS, NEWS, LIVE_FEED, ISLAND_LIVE, CLUB_LIVE, QUOTES, QUIZ };
})();
