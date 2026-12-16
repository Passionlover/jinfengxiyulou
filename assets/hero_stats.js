/* 金風細雨樓 6.0｜門人九圍（全站唯一正本：酒樓、角色頁、戰鬥頁共用）
 * 2026-12-07 jun 定夥伴九圍原則（總和 120、單項 5～20、依武學屬性設計）；
 * 2026-12-08 新增初始隊伍 楚流雲（chu）、林靜詩（lin）。
 * 2026-12-11 新增秦夕（qinxi）。
 * 2026-12-11 新增閭丘清音（lvqiu）、屠素素（tususu）、苗青（miaoqing）、葉若塵（yeruochen）、無念（wunian）。
 * 2026-12-12 新增火尋烈（huoxunlie）、穆煊（muxuan）、仡驩（yi）。
 * 2026-12-15 新增麻羽凰（mayuhuang）。
 * 2026-12-16 新增李霏（lifei）：照 4.0 九圍，術法吃靈性＋定性（靈 17→20、定 17→18），機敏 15→16、容貌 6→16（夥伴容貌不壓低），膽識 18→10、悟性 17→11、福緣 17→16。
 * 2026-12-16 新增孟津（mengjin）：照 4.0 九圍，根骨 16→18（膽識 16→14），前排身板。
 * 2026-12-12 jun：根骨依門派拉開四檔（肉身 18～20／武人 12～14／不靠身板 8～10／文弱 5～8）；降下的點數配到閃躲（機敏／福緣）與拆招（定性／膽識），容貌不動。
 * 2026-12-09 jun：機敏依「裝備武學吃的屬性」與門派調整（靈巧門派 20、靠臂力輸出的劍派 16、不吃機敏的 8～12）。
 * 改九圍只改這裡，並同步重跑 tools/jf6_settings.py 更新設定集。
 */
// 2026-12-11 jun 定：容貌依外貌給、不屬於「其餘壓低」；聶寒／顧曉陽／厲雨／楚流雲／秦夕 16、洛軒 14、封玄 18，從戰鬥用不到的屬性扣（總和仍 120）
window.HeroStats=Object.freeze({
 nie:{str:20,con:18,agi:8,cou:20,will:20,wis:5,spr:5,app:16,luk:8},
 gu:{str:20,con:14,agi:16,cou:14,will:12,wis:6,spr:6,app:16,luk:16},
 wu:{str:20,con:20,agi:8,cou:18,will:20,wis:8,spr:8,app:8,luk:10},
 luo:{str:8,con:8,agi:14,cou:12,will:20,wis:20,spr:6,app:14,luk:18},
 feng:{str:6,con:10,agi:14,cou:6,will:6,wis:20,spr:20,app:18,luk:20},
 li:{str:10,con:10,agi:20,cou:18,will:13,wis:5,spr:14,app:16,luk:14},
 chu:{str:20,con:18,agi:8,cou:20,will:18,wis:5,spr:5,app:16,luk:10},
 lin:{str:6,con:12,agi:18,cou:10,will:10,wis:20,spr:10,app:18,luk:16},
 qinxi:{str:18,con:14,agi:15,cou:12,will:16,wis:19,spr:5,app:16,luk:5},
 lvqiu:{str:6,con:6,agi:12,cou:10,will:8,wis:20,spr:20,app:20,luk:18},
 tususu:{str:8,con:10,agi:20,cou:14,will:19,wis:12,spr:5,app:16,luk:16},
 miaoqing:{str:6,con:6,agi:14,cou:8,will:20,wis:20,spr:10,app:18,luk:18},
 yeruochen:{str:6,con:8,agi:20,cou:12,will:19,wis:10,spr:9,app:16,luk:20},
 wunian:{str:20,con:18,agi:16,cou:16,will:6,wis:6,spr:6,app:16,luk:16},
 huoxunlie:{str:20,con:20,agi:8,cou:20,will:8,wis:6,spr:12,app:14,luk:12},
 muxuan:{str:20,con:18,agi:16,cou:10,will:8,wis:6,spr:12,app:18,luk:12},
 yi:{str:8,con:9,agi:19,cou:14,will:12,wis:8,spr:20,app:14,luk:16},
 mayuhuang:{str:6,con:10,agi:16,cou:8,will:12,wis:16,spr:18,app:18,luk:16},
 mengjin:{str:8,con:18,agi:9,cou:14,will:13,wis:15,spr:17,app:18,luk:8},
 lifei:{str:5,con:8,agi:16,cou:10,will:18,wis:11,spr:20,app:16,luk:16}
});
