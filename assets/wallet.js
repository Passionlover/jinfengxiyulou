/* 金風細雨樓 6.0｜持有金額（商店、酒樓共用）
 * 單位：銅；1 金＝10,000 銅。
 * 商店購買扣錢、出售加錢（買價十分之一）；酒樓招募一次 1 金、十次 9 金。
 * 存在瀏覽器 localStorage「jfxyl6_money」。樣品期起始 12 金 3,400 銅。
 */
(function(){
const KEY='jfxyl6_money',START=123400;
function get(){const v=Number(localStorage.getItem(KEY));return Number.isFinite(v)&&localStorage.getItem(KEY)!==null?v:START}
function set(v){try{localStorage.setItem(KEY,String(Math.max(0,Math.round(v))))}catch(e){}refresh()}
function spend(c){const v=get();if(v<c)return false;set(v-c);return true}
function earn(c){set(get()+c)}
function fmt(copper){const g=Math.floor(copper/10000),r=copper%10000;return g?(r?g+' 金 '+r.toLocaleString('zh-TW')+' 銅':g+' 金'):copper.toLocaleString('zh-TW')+' 銅'}
// 頁面上所有標 data-wallet 的元素自動顯示目前金額
function refresh(){document.querySelectorAll('[data-wallet]').forEach(e=>e.textContent=fmt(get()))}
window.Wallet={get,spend,earn,fmt,refresh};
})();
