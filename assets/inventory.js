/* 金風細雨樓 6.0｜庫房（商店、角色頁共用；需先載入 items.js）
 * 商店購買 → 放進庫房；商店出售 → 從庫房扣掉。
 * 角色換裝只能從庫房挑；換下來的裝備放回庫房。穿在角色身上的不算在庫房裡。
 * 存在瀏覽器 localStorage「jfxyl6_inv」：{ 物品名稱: 數量 }
 */
(function(){
const KEY='jfxyl6_inv';
// 樣品期的起始庫房（方便看到換裝選項）；正式版改為空
const DEMO={'皮帽':1,'藤笠':1,'棉甲':1,'皮甲':1,'棉鞋':1,'皮靴':1,'精鋼槍':1,'寒鋒劍':1,'狼牙棒':1,'精鋼刺':1,'狼皮':12,'羊皮':8,'精鐵':3};
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object')return v}catch(e){}return Object.assign({},DEMO)}
function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function count(n){return load()[n]||0}
function add(n,k){k=k||1;const v=load();v[n]=(v[n]||0)+k;save(v);return v[n]}
function remove(n,k){k=k||1;const v=load();if((v[n]||0)<k)return false;v[n]-=k;if(!v[n])delete v[n];save(v);return true}
function list(){return Object.entries(load()).filter(([,q])=>q>0).map(([name,qty])=>Object.assign({name,qty},Items.INDEX[name]||{slot:'其他',tier:1}))}
window.Inventory={count,add,remove,list};
})();
