/* 金風細雨樓 6.0｜新手流程與擁有角色（共用模組，2026-12-09 jun 定骨架）
 * 流程：序章 prologue → 編隊 formation → 裝備 equip（12-09 jun）→ 大地圖 map → 西湖 xihu → 酒樓招募 tavern → 完成 done
 * 每完成一步存檔；中途離開回來接著目前步驟。流程中未到的分頁變灰，點了顯示「完成引導後開放」。
 * 存檔：
 *   jfxyl6_newbie_v1   {step, seen:[提示/劇情 id]}
 *   jfxyl6_owned_v1    擁有的角色 id 陣列（新存檔只有楚林）
 *   jfxyl6_default_team 預設隊伍索引（0＝第 1 隊）
 * 網址參數（測試用）：?newgame=1 清掉所有 jfxyl6_ 存檔重新開始；?dev=1 跳過新手流程、8 人全擁有；?teams=2 該頁暫時當成開 2 隊。
 * 頁面用法：<script src="assets/guide.js"></script> 放在頁面其他腳本之前，然後呼叫 Guide.* 。
 */
(function () {
  const KEY = 'jfxyl6_newbie_v1', OWNED_KEY = 'jfxyl6_owned_v1', DEF_KEY = 'jfxyl6_default_team', TEAM_KEY = 'jfxyl6_teams';
  const STEPS = ['prologue', 'formation', 'equip', 'map', 'xihu', 'tavern', 'done'];
  const ALL_HEROES = ['nie', 'gu', 'wu', 'li', 'feng', 'luo', 'chu', 'lin'];
  const START_HEROES = ['chu', 'lin'];
  const PAGE = {
    prologue: 'story.html?guide=prologue#read',
    formation: 'roster.html#formation',
    equip: 'roster.html#equip',
    map: 'map.html',
    xihu: 'map.html',
    tavern: 'tavern.html',
    done: 'story.html'
  };
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  function wipeAll() { Object.keys(localStorage).filter(k => k.startsWith('jfxyl6_')).forEach(k => localStorage.removeItem(k)); }
  // 12-09 jun：起始裝備＝3 階兵器＋1 階頭／身體／足。林靜詩開局已穿好；楚流雲那套放庫房，由裝備教學帶玩家穿上
  const START_ARMOR = { '頭': '布巾（第 1 階）', '身體': '布衣（第 1 階）', '足': '布鞋（第 1 階）' };
  const START_SET = { chu: '野鍛刀（第 3 階）', lin: '野鍛指套（第 3 階）' };
  const startEquip = id => { const e = { '手': { label: START_SET[id] } }; for (const s in START_ARMOR) e[s] = { label: START_ARMOR[s] }; return e; };
  function newGame() {
    wipeAll();
    write(KEY, { step: 'prologue', seen: [] });
    write('jfxyl6_equip_v2', { lin: startEquip('lin') });
    write('jfxyl6_inv', { '野鍛刀': 1, '布巾': 1, '布衣': 1, '布鞋': 1 });
    write(OWNED_KEY, START_HEROES.slice());
    write(TEAM_KEY, [{}, {}]);
    write(DEF_KEY, 0);
  }
  function devMode() {
    const s = read(KEY, { seen: [] }); s.step = 'done'; s.dev = true; write(KEY, s);
    write(OWNED_KEY, ALL_HEROES.slice());
  }
  // 開檔：網址參數優先；沒有新手存檔＝新玩家
  const params = new URLSearchParams(location.search);
  if (params.get('newgame') === '1') newGame();
  else if (params.get('dev') === '1') devMode();
  else if (!localStorage.getItem(KEY)) newGame();
  // 12-09：裝備教學上線前就過了這一步的舊存檔——楚、林身上補穿起始裝備（只補一次、不重跑教學；已自己換過的部位不動）
  (function patchOldSave() {
    const s = read(KEY, null); if (!s || s.eqStart) return;
    s.eqStart = 1; write(KEY, s);
    const eq = read('jfxyl6_equip_v2', {}) || {};
    const fill = id => { const own = eq[id] || {}, base = startEquip(id); for (const slot in base) if (!own[slot]) own[slot] = base[slot]; eq[id] = own; };
    if (STEPS.indexOf(s.step) > STEPS.indexOf('equip')) { fill('chu'); fill('lin'); }
    else {
      // 還在教學中（序章／編隊／裝備）的舊存檔：林靜詩補穿好；楚流雲沒穿的那幾件放進庫房，讓裝備教學照常進行
      fill('lin');
      const inv = read('jfxyl6_inv', {}) || {}, chu = eq.chu || {}, base = startEquip('chu');
      for (const slot in base) if (!chu[slot]) { const n = base[slot].label.replace(/（第 \d+ 階）$/, ''); inv[n] = Math.max(inv[n] || 0, 1); }
      write('jfxyl6_inv', inv);
    }
    write('jfxyl6_equip_v2', eq);
  })();

  // 12-09 jun：初始只開第 1 隊，第 2 隊鎖定（解鎖條件待定）。測試用 ?teams=2 可暫時當成開 2 隊（只影響該頁）
  const TEAM_UNLOCKED = Math.min(6, Math.max(1, Number(params.get('teams')) || 1));
  const state = () => read(KEY, { step: 'done', seen: [] });
  const Guide = {
    STEPS, ALL_HEROES, TEAM_UNLOCKED,
    step: () => state().step,
    active: () => state().step !== 'done',
    is: s => state().step === s,
    /** 把流程推進到 next（只能往後走） */
    advance(next) { const s = state(); if (STEPS.indexOf(next) > STEPS.indexOf(s.step)) { s.step = next; write(KEY, s); } },
    pageFor: s => PAGE[s || state().step],
    /** 目前步驟不是 allowed 中任一個時，導回目前步驟該在的頁面；回傳是否已導走 */
    route(allowed) { const s = state().step; if (s === 'done' || allowed.includes(s)) return false; location.replace(PAGE[s]); return true; },
    seen: id => state().seen.includes(id),
    markSeen(id) { const s = state(); if (!s.seen.includes(id)) { s.seen.push(id); write(KEY, s); } },

    // ── 擁有角色 ──
    owned: () => read(OWNED_KEY, ALL_HEROES.slice()),
    owns: id => Guide.owned().includes(id),
    addOwned(id) { const o = Guide.owned(); if (!o.includes(id)) { o.push(id); write(OWNED_KEY, o); return true; } return false; },

    // ── 隊伍 ──
    teamUnlocked: () => TEAM_UNLOCKED,
    defaultTeam: () => { const n = Number(read(DEF_KEY, 0)); return n >= 0 && n < TEAM_UNLOCKED ? n : 0; },
    setDefaultTeam(n) { if (n >= 0 && n < TEAM_UNLOCKED) write(DEF_KEY, n); },
    /** 預設隊伍的站位：{格子索引: 角色id}；格子 0～14 依序為前排 x0～4、中排、後排（同 roster.html） */
    defaultLineup() { const t = read(TEAM_KEY, []); const v = Array.isArray(t) ? t[Guide.defaultTeam()] : null; return v && typeof v === 'object' ? v : {}; },

    // ── 介面：提示框、高亮、鎖定、提示訊息、對話框 ──
    toast, tip, closeTip, lock, lockNav, dialogue
  };
  window.Guide = Guide;

  // 樣式（古樸絹紙，與戰鬥頁教學提示同一套）
  const css = `
.guide-tip{position:fixed;z-index:2000;left:50%;transform:translateX(-50%);width:min(370px,calc(100vw - 20px));padding:10px 36px 10px 14px;color:#302a20;background:linear-gradient(135deg,#e7ddc5,#d8c9a8);border:2px solid #8b6b46;box-shadow:inset 0 0 0 2px #f4ecd9,0 4px 14px #0009;font:14px/1.6 "DFKai-SB","Microsoft JhengHei",serif;text-align:center;pointer-events:none}
.guide-tip[hidden]{display:none}.guide-tip.bottom{bottom:84px}.guide-tip.top{top:84px}.guide-tip.middle{top:50%;transform:translate(-50%,-50%)}
.guide-tip .guide-x{position:absolute;right:8px;top:4px;color:#67583e;font-size:17px;pointer-events:none}
.guide-tip.operation .guide-x{display:none}
.guide-highlight{outline:2px solid #d9cba4!important;outline-offset:2px!important;position:relative;z-index:5}
.guide-highlight.guide-hl-op{animation:guide-glow 1.4s ease-in-out infinite;outline:2px solid #fff4d8!important;outline-offset:3px!important}
@keyframes guide-glow{0%,100%{outline-color:#f6e6bf;box-shadow:0 0 0 3px #fff1cf55,0 0 10px 3px #ffe9b888}50%{outline-color:#fffaf0;box-shadow:0 0 0 4px #fff1cf99,0 0 26px 10px #ffe9b8ee}}
.guide-locked{opacity:.38!important;filter:grayscale(.8)!important}
.guide-toast{position:fixed;z-index:2100;left:50%;bottom:92px;transform:translateX(-50%);padding:8px 16px;background:#1b130ee8;color:#efe3c6;border:1px solid #8b6b46;font:13px "Microsoft JhengHei",sans-serif;pointer-events:none;white-space:nowrap}
.guide-toast[hidden]{display:none}
.guide-dialogue{position:fixed;z-index:2050;left:50%;transform:translateX(-50%);bottom:12px;width:min(370px,calc(100vw - 20px));min-height:142px;padding:12px 14px 24px;color:#302a20;background:linear-gradient(135deg,#e7ddc5,#d8c9a8);border:2px solid #8b6b46;box-shadow:inset 0 0 0 2px #f4ecd9,0 4px 14px #0009;cursor:pointer}
.guide-dialogue[hidden]{display:none}
.guide-dialogue .gd-line{display:flex;align-items:flex-start;gap:10px;padding-top:6px}
.guide-dialogue .gd-line img{width:54px;height:54px;object-fit:contain;flex:none;align-self:center}
.guide-dialogue .gd-name{display:inline-block;margin:0 0 7px;padding:2px 10px;border:1px solid #806b49;background:#b8aa8a;color:#302a20;font:700 14px "DFKai-SB",serif}
.guide-dialogue .gd-text{margin:0;font:16px/1.65 "DFKai-SB","Microsoft JhengHei",serif;overflow-wrap:anywhere}
.guide-dialogue .gd-narration{justify-content:center;align-items:center;text-align:center;padding-top:14px}
.guide-dialogue .gd-narration .gd-text{font-size:14px;color:#716653;background:#d2c6aa;border-inline:1px solid #b7a989;padding:8px 10px}
.guide-dialogue .gd-skip{position:absolute;right:7px;top:6px;min-height:28px;padding:2px 9px;border:1px solid #786342;background:#d2c29f;color:#302a20;font-size:12px;cursor:pointer}
.guide-dialogue .gd-skip[hidden]{display:none}
.guide-dialogue .gd-more{position:absolute;right:12px;bottom:5px;font-size:10px;color:#716653}
.guide-shade{position:fixed;inset:0;z-index:2040;background:#0005}
.guide-shade[hidden]{display:none}
@media(prefers-reduced-motion:reduce){.guide-highlight.guide-hl-op{animation:none;box-shadow:0 0 0 4px #fff1cf99,0 0 18px 6px #ffe9b8cc}}`;
  function mount() {
    if (document.getElementById('guide-style')) return;
    const st = document.createElement('style'); st.id = 'guide-style'; st.textContent = css; document.head.appendChild(st);
  }
  function el(id, cls, tag = 'div') { let e = document.getElementById(id); if (!e) { e = document.createElement(tag); e.id = id; e.className = cls; e.hidden = true; document.body.appendChild(e); } return e; }

  let toastTimer;
  function toast(msg) { mount(); const t = el('guide-toast', 'guide-toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 1900); }

  let activeTip = null;
  /**
   * 顯示提示。opts：
   *   target  要框住的元素或選擇器（可為陣列）
   *   mode    'explain'＝點畫面任一處關閉（出現 300ms 內不接受）；'operation'＝等頁面呼叫 Guide.closeTip()
   *   pos     'bottom'（預設，避開底部分頁）｜'top'｜'middle'
   *   id      提示代號；有給就記錄看過，看過的不再出現（回傳 null）
   * 回傳 Promise，提示關閉時 resolve。
   */
  function tip(text, opts = {}) {
    mount();
    if (opts.id && Guide.seen(opts.id)) return null;
    closeTip(true);
    const box = el('guide-tip', 'guide-tip');
    box.className = 'guide-tip ' + (opts.pos || 'bottom') + (opts.mode === 'operation' ? ' operation' : '');
    box.innerHTML = '<span class="guide-text"></span><span class="guide-x" aria-hidden="true">×</span>';
    box.querySelector('.guide-text').textContent = text;
    box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    const targets = [].concat(opts.target || []).flatMap(t => typeof t === 'string' ? [...document.querySelectorAll(t)] : [t]).filter(Boolean);
    const op = opts.mode === 'operation';
    targets.forEach(t => { t.classList.add('guide-highlight'); if (op) t.classList.add('guide-hl-op'); });
    if (opts.id) Guide.markSeen(opts.id);
    box.hidden = false;
    // 12-09 jun：提示文字不可擋住要玩家點的位置 → 依目標位置放在它的上方或下方
    if (op && targets[0]) { const r = targets[0].getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) targets[0].scrollIntoView({ block: 'center' }); }
    placeTip(box, targets, opts.pos);
    return new Promise(resolve => {
      const at = performance.now();
      // 關閉說明型提示的那一下點擊只用來關提示，不再觸發底下的按鈕或地圖（12-09：避免點掉大地圖已選的地點）
      // 說明型提示：整個點擊（按下、放開、click）都被提示吃掉，只用來關提示，不會觸發底下的按鈕或地圖拖點（12-09：避免點掉大地圖已選的地點）
      const swallow = e => { e.preventDefault(); e.stopPropagation(); };
      const onClick = e => { swallow(e); if (performance.now() - at > 300) closeTip(); };
      activeTip = { box, targets, resolve, onClick, swallow, mode: opts.mode || 'explain', pos: opts.pos };
      if (activeTip.mode === 'explain') setTimeout(() => { if (activeTip?.onClick !== onClick) return; document.addEventListener('click', onClick, true); document.addEventListener('pointerdown', swallow, true); document.addEventListener('pointerup', swallow, true); }, 0);
    });
  }
  function placeTip(box, targets, pos) {
    box.style.top = ''; box.style.bottom = '';
    const shown = targets.filter(t => t.isConnected && t.getClientRects().length);
    if (!shown.length || pos === 'middle') return;
    const rs = shown.map(t => t.getBoundingClientRect());
    const top = Math.min(...rs.map(r => r.top)), bottom = Math.max(...rs.map(r => r.bottom));
    const h = box.offsetHeight, gap = 14, minY = 8, maxY = innerHeight - 70; // 70＝底部分頁列
    const roomBelow = maxY - (bottom + gap), roomAbove = (top - gap) - minY;
    let y;
    if (roomBelow >= h && (roomAbove < h || pos !== 'top')) y = bottom + gap;
    else if (roomAbove >= h) y = top - gap - h;
    else y = roomBelow >= roomAbove ? Math.min(bottom + gap, innerHeight - h - 8) : Math.max(top - gap - h, minY);
    box.classList.remove('top', 'bottom');
    box.style.top = Math.round(y) + 'px';
  }
  // 畫面捲動、縮放、目標移動時重新定位
  function replaceActive() { if (activeTip && !activeTip.box.hidden && activeTip.targets.length) placeTip(activeTip.box, activeTip.targets, activeTip.pos); }
  addEventListener('scroll', replaceActive, true); addEventListener('resize', replaceActive);
  setInterval(replaceActive, 400);
  function closeTip(silent) {
    if (!activeTip) return;
    const a = activeTip; activeTip = null;
    document.removeEventListener('click', a.onClick, true);
    if (a.swallow) setTimeout(() => { document.removeEventListener('pointerdown', a.swallow, true); document.removeEventListener('pointerup', a.swallow, true); }, 0);
    a.targets.forEach(t => t.classList.remove('guide-highlight', 'guide-hl-op'));
    a.box.hidden = true;
    if (!silent) a.resolve(); else a.resolve();
  }

  /** 把元素變灰並擋下點擊，顯示 msg（預設「完成引導後開放」）；回傳解除函式 */
  function lock(targets, msg = '完成引導後開放') {
    const list = [].concat(targets).flatMap(t => typeof t === 'string' ? [...document.querySelectorAll(t)] : [t]).filter(Boolean);
    const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); toast(msg); };
    list.forEach(t => { t.classList.add('guide-locked'); t.setAttribute('aria-disabled', 'true'); t.addEventListener('click', stop, true); });
    return () => list.forEach(t => { t.classList.remove('guide-locked'); t.removeAttribute('aria-disabled'); t.removeEventListener('click', stop, true); });
  }
  /** 新手流程中鎖住底部主要分頁（except：仍可點的 href，例如 ['roster.html']） */
  function lockNav(except = []) {
    mount();
    const links = [...document.querySelectorAll('.bottom-bar a, nav[aria-label="主要分頁"] a')].filter(a => !except.some(h => (a.getAttribute('href') || '').startsWith(h)));
    return lock(links);
  }

  /**
   * 對話框：lines＝[{speaker, person, text}]（person：chu／lin／hero（樓主）有頭像；narration＝旁白；extra＝路人）。
   * opts.id：看過的記錄；第一次看不能略過（只能點擊前進），看過的才顯示「略過」（12-09 jun）。
   */
  function dialogue(lines, opts = {}) {
    mount();
    return new Promise(resolve => {
      if (!Array.isArray(lines) || !lines.length) { resolve(); return; }
      const seenBefore = opts.id ? Guide.seen(opts.id) : false;
      const shade = el('guide-shade', 'guide-shade'); shade.hidden = false;
      const box = el('guide-dialogue', 'guide-dialogue', 'section');
      box.setAttribute('aria-live', 'polite');
      box.innerHTML = '<button class="gd-skip" type="button">略過</button><div class="gd-body"></div><span class="gd-more">點擊繼續</span>';
      const skip = box.querySelector('.gd-skip'); skip.hidden = !seenBefore;
      let i = 0, fixedH = 0; /* 12-18 jun：對話行數不同時頭像與人名會上下跳 → 同一段對話固定用最高那句的高度，頭像垂直置中當錨點 */
      function draw() {
        const l = lines[i], body = box.querySelector('.gd-body'); body.replaceChildren();
        const row = document.createElement('div'); row.className = 'gd-line' + (l.person === 'narration' ? ' gd-narration' : '');
        if (['chu', 'lin', 'hero'].includes(l.person)) { /* 12-09 jun：樓主也放頭像 */ const img = document.createElement('img'); img.src = 'assets/avatars/' + l.person + '.webp'; img.alt = ''; row.appendChild(img); }
        const copy = document.createElement('div');
        if (l.person !== 'narration') { const n = document.createElement('div'); n.className = 'gd-name'; n.textContent = l.person === 'hero' ? '樓主' : l.speaker; copy.appendChild(n); }
        const p = document.createElement('p'); p.className = 'gd-text'; p.textContent = l.text; copy.appendChild(p);
        row.appendChild(copy); if (fixedH) row.style.minHeight = fixedH + 'px'; body.appendChild(row);
      }
      function done() { box.hidden = true; shade.hidden = true; box.removeEventListener('click', next); shade.removeEventListener('click', next); if (opts.id) Guide.markSeen(opts.id); resolve(); }
      function next(e) { if (e.target === skip) { e.stopPropagation(); done(); return; } if (i >= lines.length - 1) { done(); return; } i++; draw(); }
      box.addEventListener('click', next); shade.addEventListener('click', next);
      box.hidden = false;
      for (i = 0; i < lines.length; i++) { draw(); fixedH = Math.max(fixedH, box.querySelector('.gd-body').firstChild.offsetHeight); }
      i = 0; draw();
    });
  }
})();
