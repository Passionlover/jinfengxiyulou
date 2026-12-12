/* 金風細雨樓 6.0｜角色圖裁切規範（全站共用：酒樓、角色名冊、角色詳情、編隊）
 *
 * 一、素材：assets/portrait_*.jpg／png（有背景的半身～全身照）。
 * 二、每位角色登記一筆臉部定位 FACEBOX[id] = [臉中心X, 眼線Y, 臉高, 圖寬高比]
 *     （X、Y、臉高都以「原圖」的寬或高為 1 計；臉高＝眼線到下巴的高度量測值）。
 *     新增角色時只補這一筆，不要在各頁面自己調 object-position。
 * 三、三種用途，各一組固定比例（以「框的高度」為 1）：
 *     face 頭像（3:4 小框：本池角色、招募結果、編隊）：臉高 22.5%，眼線在 38.75%
 *     card 名冊卡（3:4 卡片）：                       臉高 15%，  眼線在 30%
 *     hero 詳情立繪（橫向大框）：                     臉高 10.5%，眼線在 30%
 *     臉一律水平置中；圖若不夠蓋滿框，等比放大到蓋滿，不留空邊。
 * 四、用法：cropStyle(id, 框寬÷框高, 'face'|'card'|'hero') 取得 img 的 inline style；
 *     applyCrop(img, id, spec) 依 img 父層實際大小套用。
 */
(function(){
/* 12-12 jun 換新版去背圖（蓄勢待發姿態）：15 人人物照由 tools/make_portraits.py 重產，臉部定位同步重算（閭丘清音未換） */
const FACEBOX={nie:[0.458,0.195,0.0495,.7467],gu:[0.498,0.147,0.0530,.7467],wu:[0.479,0.166,0.0527,.7467],luo:[0.481,0.153,0.0511,.7467],feng:[0.534,0.161,0.0491,.7467],li:[0.577,0.160,0.0498,.7467],chu:[0.542,0.156,0.0529,.7467],lin:[0.569,0.161,0.0494,.7467],qinxi:[0.519,0.172,0.0498,.7467],lvqiu:[.504,.364,.036,.7467],tususu:[0.451,0.226,0.0450,.7467],miaoqing:[0.512,0.127,0.0551,.7467],yeruochen:[0.520,0.188,0.0452,.7467],wunian:[0.525,0.194,0.0472,.7467],huoxunlie:[0.498,0.156,0.0540,.7467],muxuan:[0.524,0.181,0.0493,.7467]};
const PORT={nie:'portrait_nie.jpg',gu:'portrait_gu.jpg',wu:'portrait_wuxin.jpg',luo:'portrait_luo.jpg',feng:'portrait_fengxuan.png',li:'portrait_liyu.jpg',chu:'portrait_chu.jpg',lin:'portrait_lin.jpg',qinxi:'portrait_qinxi.jpg',lvqiu:'portrait_lvqiu.jpg',tususu:'portrait_tususu.jpg',miaoqing:'portrait_miaoqing.jpg',yeruochen:'portrait_yeruochen.jpg',wunian:'portrait_wunian.jpg',huoxunlie:'portrait_huoxunlie.jpg',muxuan:'portrait_muxuan.jpg'};
const CROP_SPEC={face:{face:.225,eye:.3875},card:{face:.15,eye:.30},hero:{face:.105,eye:.30}};
function cropStyle(id,a,spec){const fb=FACEBOX[id],sp=CROP_SPEC[spec]||CROP_SPEC.face;if(!fb)return 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';const [fx,fy,fh,ar]=fb;let H=sp.face/fh,W=H*ar;if(W<a){H*=a/W;W=a}if(H<1){W/=H;H=1}let L=a/2-fx*W,T=sp.eye-fy*H;L=Math.min(0,Math.max(a-W,L));T=Math.min(0,Math.max(1-H,T));const f=v=>v.toFixed(2)+'%';return `position:absolute;max-width:none;max-height:none;object-fit:fill;transform:none;width:${f(W/a*100)};height:${f(H*100)};left:${f(L/a*100)};top:${f(T*100)}`}
function applyCrop(img,id,spec){const box=img.parentElement;if(!box)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;if(getComputedStyle(box).position==='static')box.style.position='relative';box.style.overflow='hidden';const css=cropStyle(id,w/h,spec);css.split(';').forEach(d=>{const i=d.indexOf(':');if(i>0)img.style.setProperty(d.slice(0,i).trim(),d.slice(i+1).trim(),'important')})}
window.PortraitCrop={FACEBOX,PORT,CROP_SPEC,cropStyle,applyCrop};
})();
