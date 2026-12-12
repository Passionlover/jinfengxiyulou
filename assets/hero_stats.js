/* 金風細雨樓 6.0｜門人九圍（全站唯一正本：酒樓、角色頁、戰鬥頁共用）
 * 2026-12-07 jun 定夥伴九圍原則（總和 120、單項 5～20、依武學屬性設計）；
 * 2026-12-08 新增初始隊伍 楚流雲（chu）、林靜詩（lin）。
 * 2026-12-11 新增秦夕（qinxi）。
 * 2026-12-11 新增閭丘清音（lvqiu）、屠素素（tususu）、苗青（miaoqing）、葉若塵（yeruochen）、無念（wunian）。
 * 2026-12-12 新增火尋烈（huoxunlie）、穆煊（muxuan）。
 * 2026-12-09 jun：機敏依「裝備武學吃的屬性」與門派調整（靈巧門派 20、靠臂力輸出的劍派 16、不吃機敏的 8～12）。
 * 改九圍只改這裡，並同步重跑 tools/jf6_settings.py 更新設定集。
 */
// 2026-12-11 jun 定：容貌依外貌給、不屬於「其餘壓低」；聶寒／顧曉陽／厲雨／楚流雲／秦夕 16、洛軒 14、封玄 18，從戰鬥用不到的屬性扣（總和仍 120）
window.HeroStats=Object.freeze({
 nie:{str:20,con:18,agi:8,cou:20,will:20,wis:5,spr:5,app:16,luk:8},
 gu:{str:20,con:16,agi:16,cou:12,will:12,wis:6,spr:6,app:16,luk:16},
 wu:{str:20,con:20,agi:8,cou:18,will:20,wis:8,spr:8,app:8,luk:10},
 luo:{str:8,con:16,agi:12,cou:10,will:20,wis:20,spr:6,app:14,luk:14},
 feng:{str:6,con:14,agi:12,cou:6,will:6,wis:20,spr:20,app:18,luk:18},
 li:{str:10,con:12,agi:20,cou:18,will:11,wis:5,spr:14,app:16,luk:14},
 chu:{str:20,con:18,agi:8,cou:20,will:18,wis:5,spr:5,app:16,luk:10},
 lin:{str:6,con:14,agi:18,cou:10,will:10,wis:20,spr:10,app:18,luk:14},
 qinxi:{str:18,con:14,agi:15,cou:12,will:16,wis:19,spr:5,app:16,luk:5},
 lvqiu:{str:6,con:10,agi:12,cou:8,will:8,wis:20,spr:20,app:20,luk:16},
 tususu:{str:8,con:12,agi:20,cou:14,will:19,wis:12,spr:5,app:16,luk:14},
 miaoqing:{str:6,con:12,agi:12,cou:8,will:20,wis:20,spr:10,app:18,luk:14},
 yeruochen:{str:6,con:12,agi:20,cou:8,will:19,wis:10,spr:9,app:16,luk:20},
 wunian:{str:20,con:18,agi:16,cou:16,will:6,wis:6,spr:6,app:16,luk:16},
 huoxunlie:{str:20,con:20,agi:8,cou:20,will:8,wis:6,spr:12,app:14,luk:12},
 muxuan:{str:20,con:18,agi:16,cou:10,will:8,wis:6,spr:12,app:18,luk:12}
});
