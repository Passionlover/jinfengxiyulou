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
// 萬用碎片：已突破到 100 的角色，多餘碎片 10 片換 1 片；可用於任何角色突破（自己的碎片不夠時補上）
const WILD_KEY='jfxyl6_wild';
function wild(){const v=Number(localStorage.getItem(WILD_KEY));return Number.isFinite(v)?v:0}
function setWild(n){try{localStorage.setItem(WILD_KEY,String(Math.max(0,n)))}catch(e){}}
const NAMES={nie:'聶寒',gu:'顧曉陽',wu:'無心',luo:'洛軒',feng:'封玄',li:'厲雨',chu:'楚流雲',lin:'林靜詩',qinxi:'秦夕',lvqiu:'閭丘清音',tususu:'屠素素',miaoqing:'苗青',yeruochen:'葉若塵',wunian:'無念',huoxunlie:'火尋烈',muxuan:'穆煊',yi:'仡驩',mayuhuang:'麻羽凰',mengjin:'孟津',lifei:'李霏'};
window.Shards={BREAK_COST,get,set,add,costOf,wild,setWild,NAMES};
})();
