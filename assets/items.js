/* 金風細雨樓 6.0｜裝備品項清單（商店、角色頁裝備共用）
 * 來源：4.0.1 遊戲主檔商店一般品（門派專屬、劇情、掉落品不在此）。
 * 兵器 11 種 × 第 1～11 階；頭／身體／足 各第 1～11 階；4.0 商店沒有一般飾品。
 * 屬性沿用 4.0：兵器攻擊＝階×10；頭、足防禦＝階×2；身體防禦＝階×6。
 * 價格沿用 6.0：階數² × 100 銅。商店品一律為「凡品」。
 */
(function(){
const WEAPONS={'槍':[['竹槍',1],['紅纓槍',2],['野鍛槍',3],['精鋼槍',4],['寒鋒槍',5],['玄甲槍',6],['寒光槍',7],['玄鐵槍',8],['亮銀槍',9],['虎頭槍',10],['龍膽槍',11]],'劍':[['短劍',1],['鐵劍',2],['野鍛劍',3],['黑風劍',4],['寒鋒劍',5],['玄甲劍',6],['寒光劍',7],['玄鐵劍',8],['青鋩劍',9],['太虛劍',10],['誅仙劍',11]],'刀':[['短刀',1],['柴刀',2],['野鍛刀',3],['精鋼刀',4],['寒鋒刀',5],['玄甲刀',6],['鬼頭刀',7],['玄鐵刀',8],['赤焱刀',9],['天罡刀',10],['滅魂刀',11]],'棍':[['短棍',1],['齊眉棍',2],['攔路棍',3],['狼牙棒',4],['鑌鐵棍',5],['悍匪鐵棒',6],['寒光棍',7],['玄鐵棍',8],['伏魔棍',9],['降龍棍',10],['誅邪棍',11]],'短刃':[['匕首',1],['薄刃匕首',2],['野鍛刺',3],['精鋼刺',4],['寒鋒刺',5],['玄甲刺',6],['寒光刺',7],['玄鐵刺',8],['穿心刺',9],['奪命刺',10],['滅魂刺',11]],'暗器':[['石鏢',1],['飛蝗石鏢',2],['野鍛鏢',3],['精鋼鏢',4],['寒鋒鏢',5],['玄甲鏢',6],['寒光鏢',7],['玄鐵鏢',8],['奪魄鏢',9],['摧心鏢',10],['索命鏢',11]],'弓':[['響箭',1],['硬弓',2],['野鍛弓',3],['精鋼弓',4],['寒鋒弓',5],['玄甲弓',6],['寒光弓',7],['玄鐵弓',8],['鳴鏑弓',9],['穿雲弓',10],['裂石弓',11]],'鞭':[['麻鞭',1],['牛皮鞭',2],['野鍛鞭',3],['精鋼鞭',4],['寒鋒鞭',5],['玄甲鞭',6],['寒光鞭',7],['玄鐵鞭',8],['赤血鞭',9],['九曲鞭',10],['斷魂鞭',11]],'指套':[['布指套',1],['鐵指套',2],['野鍛指套',3],['精鋼指套',4],['寒鋒指套',5],['玄甲指套',6],['寒光指套',7],['玄鐵指套',8],['封穴套',9],['鎖脈套',10],['斷脈套',11]],'拳套':[['布拳套',1],['皮拳套',2],['野鍛拳套',3],['精鋼拳套',4],['寒鋒拳套',5],['玄甲拳套',6],['寒光拳套',7],['玄鐵拳套',8],['碎岩拳套',9],['裂石拳套',10],['崩山拳套',11]],'笛':[['竹哨',1],['竹笛',2],['野鍛笛',3],['精鋼笛',4],['寒鋒笛',5],['玄甲笛',6],['寒光笛',7],['玄鐵笛',8],['裂雲笛',9],['攝魂笛',10],['斷腸笛',11]]},WTYPE_ICON={'槍':'i-spear','劍':'i-sword','刀':'i-blade','棍':'i-staff','短刃':'i-dagger','暗器':'i-dart','弓':'i-bow','鞭':'i-whip','指套':'i-claw','拳套':'i-fist','笛':'i-flute'};
const ARMOR={'頭':[['布巾',1],['綿帽',2],['棉帽',3],['皮帽',4],['藤笠',5],['鎖子盔',6],['牛皮帽',7],['魚鱗盔',8],['山文盔',9],['釘皮帽',10],['鑌鐵盔',11]],'身體':[['布衣',1],['夾襖',2],['棉甲',3],['皮甲',4],['藤甲',5],['鎖子甲',6],['牛皮甲',7],['魚鱗甲',8],['山文甲',9],['鐵釘皮甲',10],['鑌鐵甲',11]],'足':[['布鞋',1],['綿鞋',2],['棉鞋',3],['皮靴',4],['藤鞋',5],['鎖子靴',6],['牛皮靴',7],['魚鱗靴',8],['山文靴',9],['釘皮靴',10],['鑌鐵靴',11]]};
// 角色頁的兵器名稱 → 清單類型（12-09 jun：洛軒基礎攻擊是點穴，兵器改指套）
const ROSTER_WEAPON={'槍':'槍','劍':'劍','刀':'刀','棍':'棍','短刃':'短刃','暗器':'暗器','弓':'弓','鞭':'鞭','指套':'指套','拳套':'拳套','笛':'笛','飛刀':'暗器','指爪':'指套'};
function listFor(slot,weapon){if(slot==='手'){const t=ROSTER_WEAPON[weapon];return t?WEAPONS[t]:[]}return ARMOR[slot]||[]}
function statOf(slot,tier){if(slot==='手')return '攻擊 +'+tier*10;if(slot==='身體')return '防禦 +'+tier*6;if(slot==='頭'||slot==='足')return '防禦 +'+tier*2;return ''}
// 12-09 jun：新手兵器（每種兵器一把，攻擊 1）——新角色兵器欄預設拿這把；不在商店、不進庫房、不能出售
const NOVICE={'槍':'新手槍','劍':'新手劍','刀':'新手刀','棍':'新手棍','短刃':'新手匕首','暗器':'新手鏢','弓':'新手弓','鞭':'新手鞭','指套':'新手指套','拳套':'新手拳套','笛':'新手笛'},NOVICE_ATK=1;
function noviceFor(weapon){const t=ROSTER_WEAPON[weapon];return t?NOVICE[t]:''}
const MATERIALS=[['狼皮',1],['羊皮',1],['精鐵',10]];
// 名稱 → 部位／階數／兵器類型（庫房用）
const INDEX={};Object.entries(WEAPONS).forEach(([t,a])=>a.forEach(([n,tier])=>INDEX[n]={slot:'手',tier,type:t}));Object.entries(ARMOR).forEach(([s,a])=>a.forEach(([n,tier])=>INDEX[n]={slot:s,tier}));MATERIALS.forEach(([n,tier])=>INDEX[n]={slot:'素材',tier});Object.entries(NOVICE).forEach(([t,n])=>INDEX[n]={slot:'手',tier:0,type:t,novice:true});
// 素材賣價（銅）：動物素材、人形怪掉落物沿用 4.0 的素材賣價表；令牌／腰牌類 4.0 為劇情道具，賣價 0（不可出售）。
// 藥材、礦石為 6.0 新增（12-06 jun 定）：賣價 20～100 銅，落在 4.0 素材賣價範圍內。商店買價＝賣價×10（6.0 商店規則：售價為買價十分之一）。
const MAT_SELL={"蟹螯":40,"乾糧":40,"兔毛":20,"兔肉":60,"副寨令牌":0,"副谷令牌":0,"古磚":60,"大量碎銀":600,"寨主令牌":0,"山匪腰牌":0,"山賊令牌":0,"教頭令牌":0,"煞星令牌":0,"熊掌":300,"熊皮":120,"犬王項圈":360,"犬皮":40,"狐尾":40,"狐皮":40,"狼王毛皮":500,"狼皮":60,"狼牙":40,"狼骨":20,"猴毛":20,"獒牙":52,"獒皮":60,"獺皮":40,"碎銀":80,"羊皮":40,"羊角":20,"蛇皮":40,"蛇膽":100,"蟒皮":72,"谷主令牌":0,"谷底腰牌":0,"豬王獠牙":440,"豬皮":40,"貓皮":40,"野豬肉":60,"陵盜腰牌":0,"雕羽":40,"雕骨":20,"馬賊令牌":0,"鷲羽":40,"鷺羽":20,"鹿皮":60,"鹿角":80,"麻繩":20,"黑風寨令":0,"甘草":20,"當歸":40,"黃芪":60,"人參":100,"銅礦":40,"鐵礦":60,"銀礦":100};
Object.keys(MAT_SELL).forEach(n=>{INDEX[n]=Object.assign(INDEX[n]||{slot:'素材',tier:1},{slot:'素材',price:MAT_SELL[n]})});
// 藥材／礦石依任務等級分級（等級下限由低到高）：委託蒐集用
const HERBS=[[1,'甘草'],[11,'當歸'],[21,'黃芪'],[31,'人參']],ORES=[[1,'銅礦'],[16,'鐵礦'],[31,'銀礦']];
function tierItem(table,level){let n=table[0][1];table.forEach(([lo,name])=>{if(level>=lo)n=name});return n}
function typeFor(weapon){return ROSTER_WEAPON[weapon]||null}
// 12-19 jun：裝備圖示（assets/equip/，由 tools/build_equip_icons.py 產生）。圖案只表現「是什麼、第幾階」；稀有度看邊框、階數看角落數字。新手兵器用第 1 階的圖。
const ICON_KEY={'槍':'spear','劍':'sword','刀':'blade','棍':'staff','短刃':'dagger','暗器':'dart','弓':'bow','鞭':'whip','指套':'finger','拳套':'fist','笛':'flute','頭':'head','身體':'body','足':'feet'};
// 12-19 jun：形狀與共用底圖不同的品名，用自己的專圖（仍調該階材質色，由 build_equip_icons.py 產生）
const ICON_OVERRIDE={'狼牙棒':'staff_t04_langya','悍匪鐵棒':'staff_t06_hanfei','鬼頭刀':'blade_t07_guitou'};
function iconFor(name){const it=INDEX[name];if(!it)return '';const ov=ICON_OVERRIDE[it.base||name];if(ov)return 'assets/equip/'+ov+'.webp';const k=it.slot==='手'?ICON_KEY[it.type]:ICON_KEY[it.slot];if(!k)return '';const tier=Math.max(1,it.tier||0);return 'assets/equip/'+k+'_t'+String(tier).padStart(2,'0')+'.webp'}
// 12-19 jun：稀有度沿用 4.0 五級；用格子邊框顏色表現，古樸礦物色。凡品無色框；良品以上左上角一字角標。
// 物品沒有 rarity 欄位＝凡品（商店品一律凡品；良品、上品由歷練掉落，見 loot.js）。
const RARITY={'凡品':{tag:'',color:''},'良品':{tag:'良',color:'#4f7a5a'},'上品':{tag:'上',color:'#3f5d82'},'極品':{tag:'極',color:'#6e4a72'},'傳說':{tag:'傳',color:'#a8582e'}};
function rarityOf(name){const it=INDEX[name];return it&&RARITY[it.rarity]?it.rarity:'凡品'}
function rarityTag(name){const d=RARITY[rarityOf(name)];return d.tag?'<span class="rar-tag" aria-hidden="true">'+d.tag+'</span>':''}
function rarityStyle(name){const d=RARITY[rarityOf(name)];return d.color?'--rar:'+d.color:''}
// 12-24 jun：歷練會掉良品、上品。每件非新手裝備各登記一個良品、上品版，名稱照 4.0 寫成「【良品】精鋼刀」，庫房與裝備欄就用這個名稱分開計數。
// mul＝數值倍率（無條件進位，低階帽鞋才看得出差別）；base＝原品名（圖示、說明用原品名查）。
const RARITY_MUL={'良品':1.1,'上品':1.2};
const withRarity=(name,r)=>RARITY_MUL[r]?'【'+r+'】'+name:name,baseName=name=>(INDEX[name]&&INDEX[name].base)||name;
Object.entries(INDEX).filter(([,it])=>it.slot!=='素材'&&!it.novice).forEach(([n,it])=>Object.entries(RARITY_MUL).forEach(([r,mul])=>{INDEX[withRarity(n,r)]=Object.assign({},it,{rarity:r,mul,base:n})}));
// 單件裝備的攻擊或防禦數值（含稀有度；角色能力、換裝比較、商店都用這個）
function power(name){const it=INDEX[name];if(!it||it.slot==='素材')return 0;if(it.novice)return NOVICE_ATK;const v=it.tier*(it.slot==='手'?10:it.slot==='身體'?6:it.slot==='頭'||it.slot==='足'?2:0);return Math.ceil(v*(it.mul||1)-1e-9)}
function statText(name){const it=INDEX[name];return !it||it.slot==='素材'?'':(it.slot==='手'?'攻擊 +':'防禦 +')+power(name)}
// 裝備賣價（銅）＝階數² × 10 × 稀有度倍率
function sellPrice(name){const it=INDEX[name];return Math.round(it.tier*it.tier*10*(it.mul||1))}
// 共用裝備圖示格（商店、換裝選單用）：圖＋右下階數（新手兵器＝「新手」）＋稀有度邊框與角標。沒有專圖的回傳空字串，由頁面用原本小圖案。
function iconBox(name,cls){const src=iconFor(name);if(!src)return '';const it=INDEX[name]||{},r=rarityOf(name);const tier=it.novice?'<span class="eqi-tier eqi-novice">新手</span>':it.tier?'<span class="eqi-tier">'+it.tier+'</span>':'';return '<span class="eqi'+(r!=='凡品'?' rar':'')+(cls?' '+cls:'')+'" style="'+rarityStyle(name)+'" aria-hidden="true"><img src="'+src+'" alt="">'+tier+rarityTag(name)+'</span>'}
(function css(){if(typeof document==='undefined'||document.getElementById('eqi-css'))return;const st=document.createElement('style');st.id='eqi-css';st.textContent=
'.eqi{position:relative;display:inline-block;flex:none;width:44px;height:44px;border:1px solid #8b6b46;border-radius:3px;background:radial-gradient(circle at 40% 35%,#4a3424,#1d140e 75%);box-shadow:inset 0 0 0 2px #1d140e,inset 0 0 0 3px #e9dcc033;vertical-align:middle}'+
'.eqi img{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);object-fit:contain;filter:drop-shadow(0 1px 1px #000c)}'+
'.eqi-tier{position:absolute;z-index:2;right:1px;bottom:1px;min-width:13px;padding:0 3px;border:1px solid #8b6b46;border-radius:2px;background:#17110ce6;color:#e9dcc0;font:700 10px/12px "Noto Serif TC","Songti TC","PMingLiU",serif;text-align:center;font-variant-numeric:tabular-nums}'+
'.eqi-novice{font-size:8px}'+
'.rar{border-color:var(--rar)!important;box-shadow:inset 0 0 0 2px var(--rar),inset 0 0 0 3px #1d140e,inset 0 0 10px color-mix(in srgb,var(--rar) 45%,transparent)!important}'+
'.rar::after{display:none!important}'+
'.rar-tag{position:absolute;z-index:3;left:0;top:0;display:grid;place-items:center;width:15px;height:15px;border-radius:0 0 3px 0;background:var(--rar);color:#f3ecdc;font:700 10px/1 "Noto Serif TC","Songti TC","PMingLiU",serif}';
(document.head||document.documentElement).appendChild(st)})();
window.Items={NOVICE,NOVICE_ATK,noviceFor,WEAPONS,WTYPE_ICON,ARMOR,MATERIALS,INDEX,MAT_SELL,HERBS,ORES,tierItem,listFor,statOf,typeFor,iconFor,RARITY,rarityOf,rarityTag,rarityStyle,iconBox,withRarity,baseName,power,statText,sellPrice};
})();
