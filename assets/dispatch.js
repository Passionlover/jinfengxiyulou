/* 金風細雨樓 6.0｜委託任務（委託頁、角色頁共用；需先載入 items.js、mob_data.js、progress.js、wallet.js、inventory.js）
 * 規則（12-06 jun 定）：
 *  - 不耗體力；不顯示即時戰報，只顯示結果；委託必定成功。
 *  - 隊伍所有角色的等級都要 ≥ 委託任務等級。
 *  - 錢、每人經驗、掉落數量都與任務等級成正比；掛網時間依類型不同。
 *  - 可中斷，中斷後不會獲得任何成長與收穫。委託不給武學熟練度（熟練度靠歷練實戰與閉關修練，12-24 jun）。
 *  - 派遣出去的隊伍鎖定（角色頁不能編輯、隊員不能閉關），時間到才解除。
 *  - 任務等級每 60 分鐘刷新一次（進行中的不動）；任務一結束（完成或中斷）立刻重抽那一個（照 4.0）。
 * 數值：
 *  - 掛網時間：鏢局 12 分、蒐集 20 分。
 *  - 錢（銅）＝任務等級 × 每級錢（鏢局 60、蒐集 30）。
 *  - 每位隊員經驗＝任務等級 × 掛網分鐘 × 5（依 4.0「120 小時練到 50 級」換算）。
 *  - 掉落：鏢局無；藥材蒐集掉藥材、礦脈開採掉礦石，每 1 級 2 個，品項依任務等級分級。
 * 掃蕩任務（12-19 jun 定，取代舊「清剿獸患」「剿平匪寨」）：
 *  - 固定三選項 1／6／21 小時，差別只在時間；只給角色經驗，每人每小時 2,628（不給錢、英雄帖、素材）。
 *  - 不設等級門檻、不刷新等級；中斷沒有經驗；到等級上限多的不保留（派遣時提示）；與閉關互斥（同委託）。
 * 存檔（localStorage）：
 *  jfxyl6_dispatch：進行中 { 隊伍序號(0 起): { taskId, name, level, start, end, ids, rewards } }
 *  jfxyl6_commission_tasks：{ levels:{ taskId: 等級 }, last: 上次刷新時間 }
 *  jfxyl6_commission_done：已完成、尚未領取的結果 [ { taskId, name, level, team, ids, finishedAt, rewards } ]
 *  隊伍編成讀「jfxyl6_teams」（角色頁編隊寫入）。
 */
(function(){
const JOB_KEY='jfxyl6_dispatch',TASK_KEY='jfxyl6_commission_tasks',DONE_KEY='jfxyl6_commission_done',TEAM_KEY='jfxyl6_teams',TRAIN_KEY='jfxyl6_training';
const TEAM_COUNT=1; // 12-09 jun：初始只開第 1 隊，第 2 隊鎖定（解鎖條件待定）；與 assets/guide.js TEAM_UNLOCKED 一致
const REFRESH_MS=60*60*1000;
const DEFAULT_TEAMS=[{1:'wu',2:'nie',3:'gu',5:'li',9:'feng',12:'luo'},{}];
const PORTRAITS={nie:'portrait_nie.webp',gu:'portrait_gu.webp',wu:'portrait_wuxin.webp',luo:'portrait_luo.webp',feng:'portrait_fengxuan.webp',li:'portrait_liyu.webp',chu:'portrait_chu.webp',lin:'portrait_lin.webp',qinxi:'portrait_qinxi.webp',lvqiu:'portrait_lvqiu.webp',tususu:'portrait_tususu.webp',miaoqing:'portrait_miaoqing.webp',yeruochen:'portrait_yeruochen.webp',wunian:'portrait_wunian.webp',huoxunlie:'portrait_huoxunlie.webp',muxuan:'portrait_muxuan.webp',yi:'portrait_yi.webp',mayuhuang:'portrait_mayuhuang.webp',mengjin:'portrait_mengjin.webp',lifei:'portrait_lifei.webp'};
const NAMES={nie:'聶寒',gu:'顧曉陽',wu:'無心',luo:'洛軒',feng:'封玄',li:'厲雨',chu:'楚流雲',lin:'林靜詩',qinxi:'秦夕',lvqiu:'閭丘清音',tususu:'屠素素',miaoqing:'苗青',yeruochen:'葉若塵',wunian:'無念',huoxunlie:'火尋烈',muxuan:'穆煊',yi:'仡驩',mayuhuang:'麻羽凰',mengjin:'孟津',lifei:'李霏'};
const TYPES={'鏢局':{minutes:12,rate:60},'掃蕩':{minutes:60,rate:0},'蒐集':{minutes:20,rate:30}};
const SWEEP_EXP_PER_HOUR=2628;
// 六個委託（名稱、類型、起始等級、說明皆沿用 4.0 派遣模板）；kind＝掉落種類
const TASKS=[
 {id:'biaoju-1',name:'城郊送信',type:'鏢局',level:5,kind:'none',flavor:'尋常書信託運，路上偶有野獸尾隨鏢車。'},
 {id:'biaoju-2',name:'商隊護送',type:'鏢局',level:13,kind:'none',flavor:'護送商隊往來要道，常遭山匪覬覦。'},
 {id:'sweep-1',name:'掃蕩',type:'掃蕩',sweep:true,hours:1,level:null,kind:'none',flavor:'就近清剿匪患獸害，一個時辰內便回。'},
 {id:'sweep-6',name:'掃蕩',type:'掃蕩',sweep:true,hours:6,level:null,kind:'none',flavor:'走遍鄰近鄉鎮，逐處清剿匪患獸害。'},
 {id:'sweep-21',name:'掃蕩',type:'掃蕩',sweep:true,hours:21,level:null,kind:'none',flavor:'遠行周邊州府，沿途清剿匪患獸害，磨練身手。'},
 {id:'souji-1',name:'藥材蒐集',type:'蒐集',level:3,kind:'herb',flavor:'入山採集藥材，途中野獸只是尋常阻礙。'},
 {id:'souji-2',name:'礦脈開採',type:'蒐集',level:27,kind:'ore',flavor:'深山礦脈富饒，野獸盤據阻擋開採。'}
];
// 12-16 jun：只用已放進地點、有定等級的 MOB（lv＝null 為未定，不參與委託）
const placedPool=cat=>MobData.pool(cat).filter(n=>MobData.MOBS[n].lv!=null);
const LEVELS=placedPool().map(n=>MobData.MOBS[n].lv),LEVEL_MIN=Math.min(...LEVELS),LEVEL_MAX=Math.max(...LEVELS);
// 資料版本：舊版（委託尚未正式化）留下的派遣紀錄格式不同，第一次載入新版時一次清掉，避免隊伍卡在「委託中」
try{if(localStorage.getItem('jfxyl6_commission_ver')!=='2'){[JOB_KEY,TASK_KEY,DONE_KEY].forEach(k=>localStorage.removeItem(k));localStorage.setItem('jfxyl6_commission_ver','2')}}catch(e){}
function read(key,fb){try{const v=JSON.parse(localStorage.getItem(key));return v&&typeof v==='object'?v:fb}catch(e){return fb}}
function write(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}}
function taskDef(id){return TASKS.find(t=>t.id===id)}
// ===== 任務等級與刷新 =====
function taskState(){let s=read(TASK_KEY,null);if(!s||!s.levels){s={levels:{},last:Date.now()};TASKS.forEach(t=>{if(!t.sweep)s.levels[t.id]=t.level});write(TASK_KEY,s)}return s}
function randomLevel(){return LEVEL_MIN+Math.floor(Math.random()*(LEVEL_MAX-LEVEL_MIN+1))}
function rerollTask(id){const d=taskDef(id);if(!d||d.sweep)return;const s=taskState();s.levels[id]=randomLevel();write(TASK_KEY,s)}
function refreshIfDue(){const s=taskState();if(Date.now()-s.last<REFRESH_MS)return false;const busy=new Set(Object.values(read(JOB_KEY,{})).map(j=>j.taskId));TASKS.forEach(t=>{if(!t.sweep&&!busy.has(t.id))s.levels[t.id]=randomLevel()});s.last=Date.now();write(TASK_KEY,s);return true}
function nextRefreshMs(){return Math.max(0,taskState().last+REFRESH_MS-Date.now())}
function levelOf(id){const d=taskDef(id);if(d&&d.sweep)return null;return taskState().levels[id]}
// ===== 獎勵（出發時依任務等級算好，出發後不再變）=====
function pool(cat,level){const names=placedPool(cat);let r=1,p=[];while(p.length<2&&r<=100){p=names.filter(n=>Math.abs(MobData.MOBS[n].lv-level)<=r);r++}return p}
function dropCount(def,level){return def.kind==='none'?0:(def.type==='蒐集'?level*2:level)}
function rollDrops(def,level){const items={},n=dropCount(def,level);if(!n)return items;const put=(name)=>{items[name]=(items[name]||0)+1};
 if(def.kind==='herb'){for(let i=0;i<n;i++)put(Items.tierItem(Items.HERBS,level));return items}
 if(def.kind==='ore'){for(let i=0;i<n;i++)put(Items.tierItem(Items.ORES,level));return items}
 const p=pool(def.kind==='beast'?'animal':'humanoid',level);if(!p.length)return items;
 for(let i=0;i<n;i++){const mob=MobData.MOBS[p[Math.floor(Math.random()*p.length)]],total=mob.loot.reduce((a,l)=>a+l[0],0);let r=Math.random()*total,pick=mob.loot[mob.loot.length-1][1];for(const [w,name] of mob.loot){if(r<w){pick=name;break}r-=w}put(pick)}
 return items}
function plan(def,level){if(def.sweep)return {minutes:def.hours*60,copper:0,exp:def.hours*SWEEP_EXP_PER_HOUR};const t=TYPES[def.type];return {minutes:t.minutes,copper:level*t.rate,exp:level*t.minutes*5}}
function dropText(def,level){if(def.kind==='none')return '無';const n=dropCount(def,level);if(def.kind==='herb')return Items.tierItem(Items.HERBS,level)+' ×'+n;if(def.kind==='ore')return Items.tierItem(Items.ORES,level)+' ×'+n;return (def.kind==='beast'?'動物素材':'人形怪掉落物')+' 共 '+n+' 個'}
// ===== 隊伍與狀態 =====
function teams(){const base=DEFAULT_TEAMS.map(t=>Object.assign({},t));const saved=read(TEAM_KEY,null);if(Array.isArray(saved))return base.map((t,i)=>saved[i]&&typeof saved[i]==='object'?saved[i]:t);return base}
function members(i){const t=teams()[i]||{};return Object.keys(t).sort((a,b)=>a-b).map(k=>t[k])}
function training(){return read(TRAIN_KEY,{})}
// 到期的委託移到「已完成」，並立刻重抽該任務等級；每次讀取前都先結算
function settle(){const jobs=read(JOB_KEY,{}),now=Date.now();let changed=false,done=null;Object.keys(jobs).forEach(i=>{const j=jobs[i];if(!j||typeof j.end!=='number'||!Array.isArray(j.ids)){delete jobs[i];changed=true}});Object.keys(jobs).forEach(i=>{const j=jobs[i];if(j.end<=now||!taskDef(j.taskId)){/* 舊版掃蕩（已取消的任務）進行中者直接完成，避免隊伍卡住 */if(!done)done=read(DONE_KEY,[]);done.push({taskId:j.taskId,name:j.name,level:j.level,team:Number(i),ids:j.ids,finishedAt:j.end,rewards:j.rewards});delete jobs[i];rerollTask(j.taskId);changed=true}});if(changed){write(JOB_KEY,jobs);if(done)write(DONE_KEY,done)}refreshIfDue()}
function all(){settle();return read(JOB_KEY,{})}
function of(i){return all()[i]||null}
function busyIds(){const j=all();return Object.keys(j).flatMap(i=>j[i].ids)}
function pending(){settle();return read(DONE_KEY,[])}
// 隊伍能不能接這個委託；回傳空字串＝可以，否則是原因
function blocker(team,id){const def=taskDef(id),level=levelOf(id);if(Object.values(all()).some(j=>j.taskId===id))return '此委託已有隊伍執行中';if(of(team))return '委託中';const ids=members(team);if(!ids.length)return '沒有隊員';const tr=training();if(ids.some(x=>tr[x]))return '有隊員閉關中';if(def.sweep)return '';const low=ids.filter(x=>Progress.get(x).level<level);if(low.length)return '隊員等級不足（需 Lv'+level+'：'+low.map(x=>NAMES[x]+' Lv'+Progress.get(x).level).join('、')+'）';return ''}
function start(team,id){const why=blocker(team,id);if(why)return {ok:false,reason:why};const def=taskDef(id),level=levelOf(id),p=plan(def,level),now=Date.now(),jobs=read(JOB_KEY,{});jobs[team]={taskId:id,name:def.name,level,start:now,end:now+p.minutes*60000,ids:members(team),rewards:{copper:p.copper,exp:p.exp,tie:def.sweep?0:((window.HeroTie?HeroTie.RATE.commission[p.minutes]:0)||0),items:def.sweep?{}:rollDrops(def,level)}};write(JOB_KEY,jobs);return {ok:true}}
// 中斷：不給任何成長與收穫；任務等級立刻重抽
function cancel(team){const jobs=read(JOB_KEY,{}),j=jobs[team];if(!j)return false;delete jobs[team];write(JOB_KEY,jobs);rerollTask(j.taskId);return true}
// 領取已完成委託的收穫：錢、每位隊員經驗（到等級上限的不增加）、素材放進庫房
function claim(index){const list=read(DONE_KEY,[]),r=list[index];if(!r)return null;list.splice(index,1);write(DONE_KEY,list);const res={name:r.name,level:r.level,copper:r.rewards.copper,items:r.rewards.items,members:[]};Wallet.earn(r.rewards.copper);res.tie=r.rewards.tie!=null?r.rewards.tie:(window.HeroTie?HeroTie.RATE.commission[(TYPES[(taskDef(r.taskId)||{}).type]||{}).minutes]:0)||0;if(res.tie&&window.HeroTie)HeroTie.earn(res.tie,{toast:false});Object.entries(r.rewards.items).forEach(([n,q])=>Inventory.add(n,q));r.ids.forEach(id=>{const e=Progress.addExp(id,r.rewards.exp);res.members.push({id,name:NAMES[id],gained:e.gained,ups:e.ups,level:e.level,capped:e.gained<r.rewards.exp})});return res}
// 派遣前提示：這趟經驗會有人收不滿（已到上限＝full，會超過上限＝over）
function capWarn(team,id){const def=taskDef(id);if(!def)return [];const exp=plan(def,levelOf(id)).exp;return members(team).map(x=>{const r=Progress.room(x);return r<=0?{id:x,name:NAMES[x],full:true}:r<exp?{id:x,name:NAMES[x],full:false,room:r}:null}).filter(Boolean)}
// 頁面用的任務清單
function view(){settle();const jobs=read(JOB_KEY,{});return TASKS.map(def=>{const level=levelOf(def.id),p=plan(def,level),team=Object.keys(jobs).find(i=>jobs[i].taskId===def.id);return Object.assign({},def,{level,minutes:p.minutes,copper:p.copper,exp:p.exp,drop:dropText(def,level),team:team===undefined?null:Number(team),job:team===undefined?null:jobs[team]})})}
window.Dispatch={TEAM_COUNT,DEFAULT_TEAMS,PORTRAITS,NAMES,TYPES,TASKS,SWEEP_EXP_PER_HOUR,all,of,busyIds,pending,blocker,capWarn,start,cancel,claim,view,teams,members,training,nextRefreshMs,refreshIfDue,settle};
})();
