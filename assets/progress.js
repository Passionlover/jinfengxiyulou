/* 金風細雨樓 6.0｜角色等級與經驗（角色頁、委託等共用）
 * 升級所需經驗沿用 4.0：每升 1 級需要 max(10, round(13 × 目前等級²))（12-06 jun 定）。
 * 等級最高 100；等級上限由突破決定（見 shards.js 的 cap）。
 * 到達上限時經驗停止累積：經驗條停在滿格，多的經驗作廢；突破提高上限後，滿格的經驗立刻升 1 級（12-06 jun 定）。
 * 新角色從 Lv1、經驗 0 開始。
 * 存在瀏覽器 localStorage「jfxyl6_level」：{ 角色id: { level: 等級, exp: 本級已累積經驗 } }
 * 武學等級（12-19 jun 定）：每個角色的攻（atk）／輔（def）／心（aux）三門武學各自有等級與經驗，升級公式與角色相同；
 *   武學等級不得超過角色當下的等級上限（突破上限），到上限多的經驗不保留；經驗只來自閉關（每小時 2,628，結束閉關時才入帳）。
 *   存在「jfxyl6_martial」：{ 角色id: { atk:{level,exp}, def:{level,exp}, aux:{level,exp} } }
 */
(function(){
const KEY='jfxyl6_level',MAX_LEVEL=100;
function expToNext(level){return Math.max(10,Math.round(13*level*level))}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function get(id){const s=load()[id];return s?{level:s.level,exp:s.exp}:{level:1,exp:0}}
function set(id,v){const s=load();s[id]={level:v.level,exp:v.exp};try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function capOf(id){return window.Shards?Shards.get(id).cap:MAX_LEVEL}
// 依上限結算：能升就升；到上限（或 100 級）時經驗最多停在滿格
function settle(v,cap){const top=Math.min(cap,MAX_LEVEL);let ups=0;while(v.level<top&&v.exp>=expToNext(v.level)){v.exp-=expToNext(v.level);v.level++;ups++}if(v.level>=top){v.level=Math.min(v.level,top);v.exp=v.level>=MAX_LEVEL?0:Math.min(v.exp,expToNext(v.level))}return ups}
// 給經驗：回傳 { level, exp, gained: 實際入帳經驗, ups: 升了幾級 }
function addExp(id,amount){const v=get(id),before=v.exp,lv0=v.level,cap=capOf(id);v.exp+=Math.max(0,Math.floor(amount));const ups=settle(v,cap);set(id,v);let gained=0;for(let l=lv0;l<v.level;l++)gained+=expToNext(l);gained+=v.exp-before;return {level:v.level,exp:v.exp,gained,ups}}
// 突破後呼叫：滿格的經驗依新上限升級
function afterBreak(id){const v=get(id);const ups=settle(v,capOf(id));set(id,v);return ups}
function atCap(id){const v=get(id);return v.level>=Math.min(capOf(id),MAX_LEVEL)}
// 距離等級上限還能收多少經驗（到上限且經驗滿格＝0）
function roomOf(v,cap){const top=Math.min(cap,MAX_LEVEL);if(v.level>=top)return v.level>=MAX_LEVEL?0:Math.max(0,expToNext(v.level)-v.exp);let r=expToNext(v.level)-v.exp;for(let l=v.level+1;l<top;l++)r+=expToNext(l);return r+(top>=MAX_LEVEL?0:expToNext(top))}
function room(id){return roomOf(get(id),capOf(id))}
// ===== 武學等級 =====
const M_KEY='jfxyl6_martial',SLOTS=['atk','def','aux'],EXP_PER_HOUR=2628;
function mLoad(){try{return JSON.parse(localStorage.getItem(M_KEY)||'{}')||{}}catch(e){return {}}}
function martialGet(id,slot){const s=(mLoad()[id]||{})[slot];return s?{level:s.level,exp:s.exp}:{level:1,exp:0}}
function martialSet(id,slot,v){const s=mLoad();(s[id]=s[id]||{})[slot]={level:v.level,exp:v.exp};try{localStorage.setItem(M_KEY,JSON.stringify(s))}catch(e){}}
function martialAddExp(id,slot,amount){const v=martialGet(id,slot),before=v.exp,lv0=v.level;v.exp+=Math.max(0,Math.floor(amount));const ups=settle(v,capOf(id));martialSet(id,slot,v);let gained=0;for(let l=lv0;l<v.level;l++)gained+=expToNext(l);gained+=v.exp-before;return {level:v.level,exp:v.exp,gained,ups}}
function martialRoom(id,slot){return roomOf(martialGet(id,slot),capOf(id))}
function martialAtCap(id,slot){return martialRoom(id,slot)<=0}
// 閉關經過時間（毫秒）換算經驗：按整分鐘比例，每分鐘 43.8，小數捨去
function trainExp(ms){return Math.floor(Math.floor(Math.max(0,ms)/60000)*EXP_PER_HOUR/60)}
window.Progress={MAX_LEVEL,expToNext,get,set,addExp,afterBreak,atCap,room,SLOTS,EXP_PER_HOUR,martialGet,martialSet,martialAddExp,martialRoom,martialAtCap,trainExp};
})();
