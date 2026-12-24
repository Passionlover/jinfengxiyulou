/* 金風細雨樓 6.0｜角色等級與經驗（角色頁、委託等共用）
 * 升級所需經驗沿用 4.0：每升 1 級需要 max(10, round(13 × 目前等級²))（12-06 jun 定）。
 * 等級最高 100；等級上限由突破決定（見 shards.js 的 cap）。
 * 到達上限時經驗停止累積：經驗條停在滿格，多的經驗作廢；突破提高上限後，滿格的經驗立刻升 1 級（12-06 jun 定）。
 * 新角色從 Lv1、經驗 0 開始。
 * 存在瀏覽器 localStorage「jfxyl6_level」：{ 角色id: { level: 等級, exp: 本級已累積經驗 } }
 * 武學等級（12-19 jun 定）：每個角色的攻（atk）／輔（def）／心（aux）三門武學各自有等級與經驗，升級公式與角色相同；
 *   武學等級不得超過角色當下的等級上限（突破上限），到上限多的經驗不保留。
 *   經驗來源（12-24 jun 定）：①實戰——歷練每贏一段，上場的人三門武學各得「該段角色經驗的一半」；②閉關（每小時 2,628，結束閉關時才入帳）。掃蕩、委託不給。
 *   存在「jfxyl6_martial」：{ 角色id: { atk:{level,exp}, def:{level,exp}, aux:{level,exp} } }
 */
(function(){
const KEY='jfxyl6_level',MAX_LEVEL=100;
function expToNext(level){return Math.max(10,Math.round(13*level*level))}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
// 存檔欄位缺漏時補預設值（等級 1、經驗 0）
function norm(s){return {level:Math.max(1,Math.trunc(Number(s&&s.level))||1),exp:Math.max(0,Number(s&&s.exp)||0)}}
function get(id){return norm(load()[id])}
function set(id,v){const s=load();s[id]={level:v.level,exp:v.exp};try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function capOf(id){return window.Shards?Shards.get(id).cap:MAX_LEVEL}
// 依上限結算：能升就升；到上限（或 100 級）時經驗最多停在滿格
function settle(v,cap){const top=Math.min(cap,MAX_LEVEL);let ups=0;while(v.level<top&&v.exp>=expToNext(v.level)){v.exp-=expToNext(v.level);v.level++;ups++}if(v.level>=top){v.level=Math.min(v.level,top);v.exp=v.level>=MAX_LEVEL?0:Math.min(v.exp,expToNext(v.level))}return ups}
// 給經驗：回傳 { level, exp, gained: 實際入帳經驗, ups: 升了幾級 }
function addExp(id,amount){const v=get(id),before=v.exp,lv0=v.level,cap=capOf(id);v.exp+=Math.max(0,Math.floor(amount));const ups=settle(v,cap);set(id,v);let gained=0;for(let l=lv0;l<v.level;l++)gained+=expToNext(l);gained+=v.exp-before;return {level:v.level,exp:v.exp,gained,ups}}
// 突破後呼叫：滿格的經驗依新上限升級；12-24 起三門武學一併結算（畫面寫「已滿（突破後升級）」）
function afterBreak(id){const v=get(id);const ups=settle(v,capOf(id));set(id,v);for(const slot of SLOTS){const m=martialGet(id,slot);if(settle(m,capOf(id)))martialSet(id,slot,m)}return ups}
function atCap(id){const v=get(id);return v.level>=Math.min(capOf(id),MAX_LEVEL)}
// 距離等級上限還能收多少經驗（到上限且經驗滿格＝0）
function roomOf(v,cap){const top=Math.min(cap,MAX_LEVEL);if(v.level>=top)return v.level>=MAX_LEVEL?0:Math.max(0,expToNext(v.level)-v.exp);let r=expToNext(v.level)-v.exp;for(let l=v.level+1;l<top;l++)r+=expToNext(l);return r+(top>=MAX_LEVEL?0:expToNext(top))}
function room(id){return roomOf(get(id),capOf(id))}
// ===== 武學等級 =====
const M_KEY='jfxyl6_martial',SLOTS=['atk','def','aux'],EXP_PER_HOUR=2628;
function mLoad(){try{return JSON.parse(localStorage.getItem(M_KEY)||'{}')||{}}catch(e){return {}}}
function martialGet(id,slot){return norm((mLoad()[id]||{})[slot])}
function martialSet(id,slot,v){const s=mLoad();(s[id]=s[id]||{})[slot]={level:v.level,exp:v.exp};try{localStorage.setItem(M_KEY,JSON.stringify(s))}catch(e){}}
function martialAddExp(id,slot,amount){const v=martialGet(id,slot),before=v.exp,lv0=v.level;v.exp+=Math.max(0,Math.floor(amount));const ups=settle(v,capOf(id));martialSet(id,slot,v);let gained=0;for(let l=lv0;l<v.level;l++)gained+=expToNext(l);gained+=v.exp-before;return {level:v.level,exp:v.exp,gained,ups}}
function martialRoom(id,slot){return roomOf(martialGet(id,slot),capOf(id))}
function martialAtCap(id,slot){return martialRoom(id,slot)<=0}
// 閉關經過時間（毫秒）換算經驗：按整分鐘比例，每分鐘 43.8，小數捨去
function trainExp(ms){return Math.floor(Math.floor(Math.max(0,ms)/60000)*EXP_PER_HOUR/60)}
// 12-24 jun：實戰武學經驗＝該段角色經驗的一半（小數捨去），攻／輔／心各得一份
const BATTLE_MARTIAL_RATE=.5;
function battleMartialExp(gain){return Math.floor(Math.max(0,gain)*BATTLE_MARTIAL_RATE)}
function addBattleMartial(id,gain){const amount=battleMartialExp(gain);return SLOTS.map(slot=>({slot,...martialAddExp(id,slot,amount)}))}
// 由 Lv1 起算的累積總經驗
function totalExp(v){let t=v.exp;for(let l=1;l<v.level;l++)t+=expToNext(l);return t}
// 12-24 jun：舊存檔補發一次——每門武學至少補到「角色累積總經驗的一半」，原本練得更高的不動。新存檔第一次載入時沒有角色經驗，只會記下已處理
const BACKFILL_KEY='jfxyl6_martial_backfill';
(function backfill(){try{if(localStorage.getItem(BACKFILL_KEY))return;const roles=load(),s=mLoad();for(const id of Object.keys(roles)){const half=battleMartialExp(totalExp(norm(roles[id])));for(const slot of SLOTS){const cur=norm((s[id]||{})[slot]);if(totalExp(cur)>=half)continue;const v={level:1,exp:half};settle(v,MAX_LEVEL);(s[id]=s[id]||{})[slot]=v}}localStorage.setItem(M_KEY,JSON.stringify(s));localStorage.setItem(BACKFILL_KEY,'1')}catch(e){}})();
window.Progress={MAX_LEVEL,expToNext,get,set,addExp,afterBreak,atCap,room,SLOTS,EXP_PER_HOUR,martialGet,martialSet,martialAddExp,martialRoom,martialAtCap,trainExp,battleMartialExp,addBattleMartial,totalExp};
})();
