/* 金風細雨樓 6.0｜歷練掉落（12-24 jun 定案，規格在設定集「歷練掉落」）
 * 每打贏一段歷練，依該段每個敵人在 mob_data.js 的 loot 表各自抽一次；首次與重打機率相同。
 * - 碎銀／大量碎銀：照賣價直接換成銅錢入帳，不進庫房。
 * - 其他素材、裝備：進庫房。裝備再抽稀有度：上品 3%、良品 15%、其餘凡品；極品、傳說不從歷練掉。
 * 掃蕩與委託不用本檔。需先載入 items.js、mob_data.js；發放時另需 wallet.js、inventory.js。
 */
(function(){
const RARITY_RATE=[['上品',.03],['良品',.15]],SILVER=['碎銀','大量碎銀'];
const lootOf=mob=>{const d=MobData.MOBS[mob];return d&&d.loot||[]};
const isEquip=name=>{const it=Items.INDEX[name];return !!it&&it.slot!=='素材'};
function rollRarity(rng){let r=rng();for(const [name,p] of RARITY_RATE){if(r<p)return name;r-=p}return '凡品'}
// mobs：這一段敵人的 MOB 名稱（重複的就列多次）→ {copper, items:{物品名稱:數量}}
function roll(mobs,rng){rng=rng||Math.random;const out={copper:0,items:{}};
 mobs.forEach(mob=>lootOf(mob).forEach(([pct,name])=>{if(rng()*100>=pct)return;
  if(SILVER.includes(name)){out.copper+=Items.MAT_SELL[name];return}
  const got=isEquip(name)?Items.withRarity(name,rollRarity(rng)):name;out.items[got]=(out.items[got]||0)+1}));
 return out}
function grant(res){if(res.copper)Wallet.earn(res.copper);Object.entries(res.items).forEach(([name,n])=>Inventory.add(name,n))}
// 地圖卡用：這幾種敵人會掉哪些類別（tiers＝會掉的裝備階數，由低到高）
function preview(mobs){const names=[...new Set(mobs.flatMap(m=>lootOf(m).map(l=>l[1])))],eq=names.filter(isEquip),tiers=[...new Set(eq.map(n=>Items.INDEX[n].tier))].sort((a,b)=>a-b);
 return {silver:names.some(n=>SILVER.includes(n)),tiers,mats:names.filter(n=>!isEquip(n)&&!SILVER.includes(n))}}
window.TrialLoot={roll,grant,preview,rollRarity,RARITY_RATE};
})();
