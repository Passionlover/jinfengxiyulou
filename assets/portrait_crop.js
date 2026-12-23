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
const FACEBOX={nie:[.60,.33,.042,.7467],gu:[.50,.16,.058,.7467],wu:[.49,.225,.05,.7467],luo:[.50,.205,.047,.7467],feng:[.50,.462,.042,1],li:[.505,.286,.042,.7467],chu:[.50,.225,.046,.7467],lin:[.643,.19,.055,.7467],qinxi:[.50,.16,.058,.7467],lvqiu:[.504,.364,.036,.7467],tususu:[.552,.268,.048,.7467],miaoqing:[.502,.2125,.05,.7467],yeruochen:[.51,.2875,.042,.7467],wunian:[.508,.209,.049,.7467],huoxunlie:[.583,.16,.05,.7467],muxuan:[.588,.161,.048,.7467],yi:[.508,.182,.052,.7467],mayuhuang:[.502,.185,.054,.7467],mengjin:[.530,.218,.040,.7467],lifei:[.530,.221,.048,.7467]};
const PORT={nie:'portrait_nie.webp',gu:'portrait_gu.webp',wu:'portrait_wuxin.webp',luo:'portrait_luo.webp',feng:'portrait_fengxuan.webp',li:'portrait_liyu.webp',chu:'portrait_chu.webp',lin:'portrait_lin.webp',qinxi:'portrait_qinxi.webp',lvqiu:'portrait_lvqiu.webp',tususu:'portrait_tususu.webp',miaoqing:'portrait_miaoqing.webp',yeruochen:'portrait_yeruochen.webp',wunian:'portrait_wunian.webp',huoxunlie:'portrait_huoxunlie.webp',muxuan:'portrait_muxuan.webp',yi:'portrait_yi.webp',mayuhuang:'portrait_mayuhuang.webp',mengjin:'portrait_mengjin.webp',lifei:'portrait_lifei.webp'};
const CROP_SPEC={face:{face:.225,eye:.3875},card:{face:.15,eye:.30},hero:{face:.105,eye:.30}};
function cropStyle(id,a,spec){const fb=FACEBOX[id],sp=CROP_SPEC[spec]||CROP_SPEC.face;if(!fb)return 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';const [fx,fy,fh,ar]=fb;let H=sp.face/fh,W=H*ar;if(W<a){H*=a/W;W=a}if(H<1){W/=H;H=1}let L=a/2-fx*W,T=sp.eye-fy*H;L=Math.min(0,Math.max(a-W,L));T=Math.min(0,Math.max(1-H,T));const f=v=>v.toFixed(2)+'%';return `position:absolute;max-width:none;max-height:none;object-fit:fill;transform:none;width:${f(W/a*100)};height:${f(H*100)};left:${f(L/a*100)};top:${f(T*100)}`}
function applyCrop(img,id,spec){const box=img.parentElement;if(!box)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;if(getComputedStyle(box).position==='static')box.style.position='relative';box.style.overflow='hidden';const css=cropStyle(id,w/h,spec);css.split(';').forEach(d=>{const i=d.indexOf(':');if(i>0)img.style.setProperty(d.slice(0,i).trim(),d.slice(i+1).trim(),'important')})}
window.PortraitCrop={FACEBOX,PORT,CROP_SPEC,cropStyle,applyCrop};
})();
