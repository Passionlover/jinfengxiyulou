/* 金風細雨樓 6.0｜角色碎片與突破（酒樓、角色頁共用）
 * 突破＝消耗碎片解鎖等級上限 +10（30→100），只看碎片、不看角色等級（12-06 jun 定）。
 * 每階所需（A 案）：2、3、5、8、12、16、20，共 66 片。
 * 酒樓抽到已擁有的角色 → 該角色碎片 +1。
 * 存在瀏覽器 localStorage「jfxyl6_break」：{ 角色id: { cap: 等級上限, shards: 持有碎片 } }
 */
(function(){
const BREAK_COST=[2,3,5,8,12,16,20];
const KEY='jfxyl6_break';
// 樣品期的起始持有量（方便看到不同狀態）；正式版改為 0
const DEMO_SHARDS={nie:3,gu:12,wu:0,luo:6,feng:1,li:25};
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function get(id){const s=load();return s[id]?{cap:s[id].cap,shards:s[id].shards}:{cap:30,shards:DEMO_SHARDS[id]||0}}
function set(id,v){const s=load();s[id]={cap:v.cap,shards:v.shards};try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function add(id,n){const v=get(id);v.shards+=n;set(id,v);return v}
function costOf(v){return v.cap>=100?null:BREAK_COST[(v.cap-30)/10]}
window.Shards={BREAK_COST,get,set,add,costOf};
})();
