/* 金風細雨樓 6.0｜持有金額（商店、酒樓共用）
 * 單位：銅；1 銀＝1,000 銅，1 金＝10 銀＝10,000 銅（照 4.0）。
 * 商店購買扣錢、出售加錢（買價十分之一）。酒樓招募不用錢，改用英雄帖（12-09 jun 定）。
 * 存在瀏覽器 localStorage「jfxyl6_money」。起始 1 金（12-09 jun 定，原 12 金 3,400 銅）。
 */
(function(){
const KEY='jfxyl6_money',START=10000;
function get(){const v=Number(localStorage.getItem(KEY));return Number.isFinite(v)&&localStorage.getItem(KEY)!==null?v:START}
function set(v){try{localStorage.setItem(KEY,String(Math.max(0,Math.round(v))))}catch(e){}refresh()}
function spend(c){const v=get();if(v<c)return false;set(v-c);return true}
function earn(c){set(get()+c)}
function fmt(copper){const t=Math.max(0,Math.floor(copper||0)),g=Math.floor(t/10000),s=Math.floor(t%10000/1000),c=t%1000,p=[];if(g)p.push(g+' 金');if(s)p.push(s+' 銀');if(c||!p.length)p.push(c.toLocaleString('zh-TW')+' 銅');return p.join(' ')} // 12-09 照 4.0：1 金＝10 銀，1 銀＝1,000 銅
// 頁面上所有標 data-wallet 的元素自動顯示目前金額
function refresh(){document.querySelectorAll('[data-wallet]').forEach(e=>e.textContent=fmt(get()))}
window.Wallet={get,spend,earn,fmt,refresh};
})();

/* 英雄帖（12-09 jun 定）：酒樓招募專用點數，招募一次 100、十次 1000。
 * 取得：歷練首勝該段 30／重打勝 10／敗 0；主線每讀完一節 50；委託 12／20／30 分鐘給 10／20／30。
 * 支線人物故事只給角色碎片、不給英雄帖（12-24 jun）；其他支線類型等開發時再定。
 * 起始 0。存 localStorage「jfxyl6_tie」；一次性獎勵（主線各節）領過記在「jfxyl6_tie_claimed」，不重複給。
 */
(function(){
const KEY='jfxyl6_tie',CLAIM='jfxyl6_tie_claimed';
const RATE={battleFirst:30,battleRepeat:10,mainSection:50,commission:{12:10,20:20,30:30}};
function get(){const v=Number(localStorage.getItem(KEY));return Number.isFinite(v)?Math.max(0,v):0}
function set(v){try{localStorage.setItem(KEY,String(Math.max(0,Math.round(v))))}catch(e){}refresh()}
function spend(n){const v=get();if(v<n)return false;set(v-n);return true}
function fmt(n){return n.toLocaleString('zh-TW')+' 帖'}
function claimed(){try{return JSON.parse(localStorage.getItem(CLAIM))||[]}catch(e){return []}}
// 一次性獎勵：key 沒領過才給，回傳實際給的數量
function isClaimed(key){return claimed().includes(key)}
function earnOnce(key,n){const c=claimed();if(c.includes(key))return 0;c.push(key);try{localStorage.setItem(CLAIM,JSON.stringify(c))}catch(e){}earn(n);return n}
function earn(n,opts={}){if(!(n>0))return 0;set(get()+n);if(opts.toast!==false)toast('英雄帖 +'+n);return n}
function toast(text){if(window.Guide&&Guide.toast)Guide.toast(text);}
function refresh(){document.querySelectorAll('[data-tie]').forEach(e=>e.textContent=fmt(get()))}
window.HeroTie={get,spend,earn,earnOnce,isClaimed,fmt,refresh,RATE};
})();
