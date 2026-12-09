/* 金風細雨樓 6.0｜庫房（商店、角色頁共用；需先載入 items.js）
 * 商店購買 → 放進庫房；商店出售 → 從庫房扣掉。
 * 角色換裝只能從庫房挑；換下來的裝備放回庫房。穿在角色身上的不算在庫房裡。
 * 存在瀏覽器 localStorage「jfxyl6_inv」：{ 物品名稱: 數量 }
 */
(function(){
const KEY='jfxyl6_inv';
// 12-09 jun：拿掉樣品期的示範庫房；新存檔的起始庫房（楚流雲那套起始裝備）由 guide.js 開新檔時寫入
const DEMO={};
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object')return v}catch(e){}return Object.assign({},DEMO)}
function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function count(n){return load()[n]||0}
function add(n,k){k=k||1;const v=load();v[n]=(v[n]||0)+k;save(v);return v[n]}
function remove(n,k){k=k||1;const v=load();if((v[n]||0)<k)return false;v[n]-=k;if(!v[n])delete v[n];save(v);return true}
function list(){return Object.entries(load()).filter(([,q])=>q>0).map(([name,qty])=>Object.assign({name,qty},Items.INDEX[name]||{slot:'其他',tier:1}))}
window.Inventory={count,add,remove,list};
})();
