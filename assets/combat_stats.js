/* 金風細雨樓 6.0｜角色戰鬥數值（角色頁、戰鬥頁共用）
 * 公式沿用 4.0（12-06 jun 定「照 4.0 公式」），等級讀 progress.js、裝備讀角色頁存的 jfxyl6_equip_v2：
 *   氣血 ＝ (60 ＋ 根骨×6 ＋ 等級×8) × (1 ＋ 武學氣血加成)
 *   攻擊 ＝ (7 ＋ 等級 ＋ 兵器攻擊÷2) × (1 ＋ 武學（攻）等級÷100) × 武學倍率 × (1 ＋ (屬性A＋屬性B)÷100)
 *   防禦 ＝ (護具防禦合計 ＋ 等級) × (1 ＋ 2×根骨÷100) × (1 ＋ 武學（心）等級÷100)
 *   12-24 jun：公式裡屬於武學的部分一律讀武學等級（4.0 把特殊武學、特殊內功等級直接當成角色等級；武學與角色同級時數值和改前相同）
 * 武學倍率與屬性A／B照 4.0 BASE_SKILLS（槍法 臂力＋膽識×1.5、劍法 臂力＋機敏×1.5、棍法 臂力＋定性×1.5、
 * 點穴 機敏＋悟性×1.0、刺術 機敏＋膽識×1.2 等）。移動與普攻射程不隨等級變（例外：厲雨 武學（輔）30 級起移動力 +1）。
 * 需要先載入 items.js、progress.js。
 */
(function(){
const BASE_SKILLS={qingxu:['spr','wis',.4],xianshu:['wis','spr',1.5],daofa:['str','cou',1.5],jianfa:['str','agi',1.5],anqi:['agi','will',1],boji:['str','con',1.5],gunfa:['str','will',1.5],cishu:['agi','cou',1.2],dianxue:['agi','wis',1],qiangfa:['str','cou',1.5],gongshu:['agi','will',1.2],bianfa:['agi','spr',1.3],yinlu:['spr','wis',1],dushu:['wis','spr',.6],shufa:['spr','will',.6]};
const SKILL={nie:'qiangfa',gu:'jianfa',wu:'gunfa',luo:'dianxue',feng:'xianshu',li:'cishu',chu:'daofa',lin:'dianxue',qinxi:'jianfa',lvqiu:'xianshu',tususu:'gongshu',miaoqing:'dianxue',yeruochen:'anqi',wunian:'boji',huoxunlie:'daofa',muxuan:'boji',yi:'bianfa',mayuhuang:'yinlu',mengjin:'dushu',lifei:'shufa'};
const WEAPON={nie:'槍',gu:'劍',wu:'棍',luo:'指套',feng:'劍',li:'短刃',chu:'刀',lin:'指套',qinxi:'劍',lvqiu:'劍',tususu:'弓',miaoqing:'指套',yeruochen:'飛刀',wunian:'拳套',huoxunlie:'刀',muxuan:'拳套',yi:'鞭',mayuhuang:'笛',mengjin:'指爪',lifei:'指爪'};
const MOVE_RANGE={nie:[1,2],gu:[1,1],wu:[1,2],luo:[1,1],feng:[1,4],li:[1,1],chu:[1,1],lin:[1,1],qinxi:[1,1],lvqiu:[1,4],tususu:[1,4],miaoqing:[1,1],yeruochen:[1,3],wunian:[1,1],huoxunlie:[1,1],muxuan:[1,1],yi:[1,3],mayuhuang:[1,4],mengjin:[1,1],lifei:[1,4]};
const EQ_KEY='jfxyl6_equip_v2',SLOTS=['頭','手','身體','足','飾品'];
// 12-09 jun：新角色沒有任何裝備，只有兵器欄拿該兵器類型的新手兵器（攻擊 1）；兵器欄卸下後回到新手兵器
function equipBase(weapon){return {'頭':'','手':Items.noviceFor(weapon),'身體':'','足':'','飾品':''}}
function equipLabels(id,weapon){let all={};try{all=JSON.parse(localStorage.getItem(EQ_KEY)||'{}')||{}}catch(e){}const base=equipBase(weapon||WEAPON[id]),own=all[id]||{},out={};SLOTS.forEach(s=>{out[s]=own[s]?own[s].label:(s==='手'||!(s in own)?base[s]:'')});return out}
// 4.0：兵器攻擊＝階×10；頭／足防禦＝階×2；身體防禦＝階×6；再乘稀有度倍率（Items.power）
function equipNumbers(id,weapon){const lab=equipLabels(id,weapon);let atk=0,def=0;SLOTS.forEach(s=>{const name=(lab[s]||'').split('（')[0],it=Items.INDEX[name];if(!it)return;if(s==='手')atk+=Items.power(name);else def+=Items.power(name)});return {atk,def}}
// 武學氣血加成（與戰鬥頁一致）：12-13 v4 聶寒、楚流雲的氣血加成拿掉；無心、無念 武學（心）30 級起 10%；火尋烈、穆煊 踏火步（武學（輔）Lv1）15%；隨該欄武學等級微增（傳入的等級：無心／無念＝心、火尋烈／穆煊＝輔）
function hpBonus(id,martialLv){const lv=martialLv||1;if((id==='wu'||id==='wunian'||id==='mengjin'||id==='lifei')&&lv>=30)return .1*(1+lv/200);if(id==='huoxunlie'||id==='muxuan')return .15*(1+lv/200);return 0}
function maxHp(id,level,stats,martialLv){return Math.round((60+stats.con*6+level*8)*(1+hpBonus(id,martialLv)))}
function attack(id,level,stats,weaponAtk,martialLv){const [a,b,m]=BASE_SKILLS[SKILL[id]];return (7+level+(weaponAtk||0)/2)*(1+martialLv/100)*m*(1+(stats[a]+stats[b])/100)}
function defense(level,stats,armorDef,martialLv){return ((armorDef||0)+level)*(1+2*stats.con/100)*(1+martialLv/100)}
// 角色頁用：回傳 [氣血, 攻擊, 防禦, 移動, 普攻射程]（攻擊防禦四捨五入顯示）
// 12-19：氣血加成讀存檔裡的真實武學等級（火尋烈／穆煊＝輔，其餘＝心）
function hpMartialLv(id){if(!Progress.martialGet)return 1;return Progress.martialGet(id,id==='huoxunlie'||id==='muxuan'?'def':'aux').level}
function summary(id,stats,weapon){const lv=Progress.get(id).level,eq=equipNumbers(id,weapon),mr=MOVE_RANGE[id]||[1,1];return [maxHp(id,lv,stats,hpMartialLv(id)),Math.round(attack(id,lv,stats,eq.atk,Progress.martialGet(id,'atk').level)),Math.round(defense(lv,stats,eq.def,Progress.martialGet(id,'aux').level)),mr[0]+(id==='li'&&Progress.martialGet(id,'def').level>=30?1:0),mr[1]]}
window.CombatStats={BASE_SKILLS,SKILL,WEAPON,equipBase,equipLabels,equipNumbers,hpBonus,maxHp,attack,defense,summary};
})();
