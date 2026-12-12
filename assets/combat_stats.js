/* 金風細雨樓 6.0｜角色戰鬥數值（角色頁、戰鬥頁共用）
 * 公式沿用 4.0（12-06 jun 定「照 4.0 公式」），等級讀 progress.js、裝備讀角色頁存的 jfxyl6_equip_v2：
 *   氣血 ＝ (60 ＋ 根骨×6 ＋ 等級×8) × (1 ＋ 武學氣血加成)
 *   攻擊 ＝ (7 ＋ 等級 ＋ 兵器攻擊÷2) × (1 ＋ 等級÷100) × 武學倍率 × (1 ＋ (屬性A＋屬性B)÷100)
 *   防禦 ＝ (護具防禦合計 ＋ 等級) × (1 ＋ 2×根骨÷100) × (1 ＋ 等級÷100)
 * 武學倍率與屬性A／B照 4.0 BASE_SKILLS（槍法 臂力＋膽識×1.5、劍法 臂力＋機敏×1.5、棍法 臂力＋定性×1.5、
 * 點穴 機敏＋悟性×1.0、刺術 機敏＋膽識×1.2 等）。移動與普攻射程不隨等級變。
 * 需要先載入 items.js、progress.js。
 */
(function(){
const BASE_SKILLS={qingxu:['spr','wis',.4],daofa:['str','cou',1.5],jianfa:['str','agi',1.5],anqi:['agi','will',1],boji:['str','con',1.5],gunfa:['str','will',1.5],cishu:['agi','cou',1.2],dianxue:['agi','wis',1],qiangfa:['str','cou',1.5],gongshu:['agi','will',1.2],bianfa:['agi','spr',1.3],yinlu:['spr','wis',1]};
const SKILL={nie:'qiangfa',gu:'jianfa',wu:'gunfa',luo:'dianxue',feng:'jianfa',li:'cishu',chu:'daofa',lin:'dianxue',qinxi:'jianfa',lvqiu:'jianfa',tususu:'gongshu',miaoqing:'dianxue',yeruochen:'anqi',wunian:'boji',huoxunlie:'daofa',muxuan:'boji'};
const WEAPON={nie:'槍',gu:'劍',wu:'棍',luo:'指套',feng:'劍',li:'短刃',chu:'刀',lin:'指套',qinxi:'劍',lvqiu:'劍',tususu:'弓',miaoqing:'指套',yeruochen:'飛刀',wunian:'拳套',huoxunlie:'刀',muxuan:'拳套'};
const MOVE_RANGE={nie:[1,2],gu:[1,1],wu:[1,2],luo:[1,1],feng:[1,1],li:[2,1],chu:[1,1],lin:[1,1],qinxi:[1,1],lvqiu:[1,1],tususu:[1,4],miaoqing:[1,1],yeruochen:[1,3],wunian:[1,1],huoxunlie:[1,1],muxuan:[1,1]};
const EQ_KEY='jfxyl6_equip_v2',SLOTS=['頭','手','身體','足','飾品'];
// 12-09 jun：新角色沒有任何裝備，只有兵器欄拿該兵器類型的新手兵器（攻擊 1）；兵器欄卸下後回到新手兵器
function equipBase(weapon){return {'頭':'','手':Items.noviceFor(weapon),'身體':'','足':'','飾品':''}}
function equipLabels(id,weapon){let all={};try{all=JSON.parse(localStorage.getItem(EQ_KEY)||'{}')||{}}catch(e){}const base=equipBase(weapon||WEAPON[id]),own=all[id]||{},out={};SLOTS.forEach(s=>{out[s]=own[s]?own[s].label:(s==='手'||!(s in own)?base[s]:'')});return out}
// 4.0：兵器攻擊＝階×10；頭／足防禦＝階×2；身體防禦＝階×6
function equipNumbers(id,weapon){const lab=equipLabels(id,weapon);let atk=0,def=0;SLOTS.forEach(s=>{const name=(lab[s]||'').split('（')[0],it=Items.INDEX[name];if(!it)return;if(s==='手')atk+=it.novice?Items.NOVICE_ATK:it.tier*10;else if(s==='身體')def+=it.tier*6;else if(s==='頭'||s==='足')def+=it.tier*2});return {atk,def}}
// 武學氣血加成（與戰鬥頁一致）：聶寒輔助武學 10%；無心輔助武學 30 級起 10%；楚流雲樓憬心訣 12%（12-08，戰鬥頁待技能實作時接上）；火尋烈、穆煊煅脈心經 15%（12-12）；隨輔助武學等級微增
function hpBonus(id,auxLevel){const lv=auxLevel||1;if(id==='nie')return .1*(1+lv/200);if(id==='wu'&&lv>=30)return .1*(1+lv/200);if(id==='chu')return .12*(1+lv/200);if(id==='huoxunlie'||id==='muxuan')return .15*(1+lv/200);return 0}
function maxHp(id,level,stats,auxLevel){return Math.round((60+stats.con*6+level*8)*(1+hpBonus(id,auxLevel)))}
function attack(id,level,stats,weaponAtk){const [a,b,m]=BASE_SKILLS[SKILL[id]];return (7+level+(weaponAtk||0)/2)*(1+level/100)*m*(1+(stats[a]+stats[b])/100)}
function defense(level,stats,armorDef){return ((armorDef||0)+level)*(1+2*stats.con/100)*(1+level/100)}
// 角色頁用：回傳 [氣血, 攻擊, 防禦, 移動, 普攻射程]（攻擊防禦四捨五入顯示）
function summary(id,stats,weapon){const lv=Progress.get(id).level,eq=equipNumbers(id,weapon),mr=MOVE_RANGE[id]||[1,1];return [maxHp(id,lv,stats),Math.round(attack(id,lv,stats,eq.atk)),Math.round(defense(lv,stats,eq.def)),mr[0],mr[1]]}
window.CombatStats={BASE_SKILLS,SKILL,WEAPON,equipBase,equipLabels,equipNumbers,hpBonus,maxHp,attack,defense,summary};
})();
