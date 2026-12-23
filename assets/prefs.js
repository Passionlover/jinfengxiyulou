/* 12-09 jun：設置頁的開關要真的有效果。所有偏好存在 localStorage 'jfxyl6_prefs'，各頁在 <head> 最先載入本檔。
   speed：戰鬥預設倍速（1/2）；auto：戰鬥預設 AUTO；skipCutin：略過絕學 Cut-in；
   font：閱讀字體 small/medium/large（主線閱讀＋戰場對話）；spacing：行距 tight/normal/wide；
   keepRarity：商店全賣時不賣的稀有度（12-24 jun；在商店「出售」頁設定）；
   reduceMotion：減少動態效果（等同系統「減少動態效果」，各頁原本的 prefers-reduced-motion 處理一併生效） */
(function () {
  'use strict';
  var KEY = 'jfxyl6_prefs';
  var DEFAULTS = { speed: 1, auto: false, skipCutin: false, font: 'medium', spacing: 'normal', reduceMotion: false, keepRarity: ['良品', '上品', '極品', '傳說'] };
  function read() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { p = {}; }
    var out = {};
    for (var k in DEFAULTS) out[k] = Object.prototype.hasOwnProperty.call(p, k) ? p[k] : DEFAULTS[k];
    return out;
  }
  var prefs = read();
  function apply() {
    var root = document.documentElement;
    root.dataset.font = prefs.font;
    root.dataset.spacing = prefs.spacing;
    root.classList.toggle('reduce-motion', !!prefs.reduceMotion);
  }
  // 減少動態效果：讓各頁既有的 matchMedia('(prefers-reduced-motion: reduce)') 判斷也成立
  var nativeMatch = window.matchMedia ? window.matchMedia.bind(window) : null;
  if (nativeMatch) {
    window.matchMedia = function (q) {
      var mq = nativeMatch(q);
      if (!/prefers-reduced-motion\s*:\s*reduce/.test(String(q)) || !prefs.reduceMotion) return mq;
      return {
        matches: true, media: mq.media, onchange: null,
        addEventListener: function () {}, removeEventListener: function () {},
        addListener: function () {}, removeListener: function () {}, dispatchEvent: function () { return false; }
      };
    };
  }
  // 全域樣式：字體／行距變數＋減少動態效果時關掉 CSS 動畫與轉場
  var css =
    ':root{--pref-font:1;--pref-line:1}' +
    ':root[data-font="small"]{--pref-font:.88}:root[data-font="large"]{--pref-font:1.14}' +
    ':root[data-spacing="tight"]{--pref-line:.86}:root[data-spacing="wide"]{--pref-line:1.16}' +
    ':root.reduce-motion *,:root.reduce-motion *::before,:root.reduce-motion *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}';
  var style = document.createElement('style');
  style.id = 'jfxyl6-prefs-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
  apply();
  window.Prefs = {
    get: function (k) { return prefs[k]; },
    all: function () { var o = {}; for (var k in prefs) o[k] = prefs[k]; return o; },
    set: function (k, v) {
      prefs[k] = v;
      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {}
      apply();
    },
    FONT_SCALE: { small: .88, medium: 1, large: 1.14 },
    LINE_SCALE: { tight: .86, normal: 1, wide: 1.16 }
  };
})();
