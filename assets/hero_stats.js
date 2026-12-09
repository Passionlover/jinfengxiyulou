/* 金風細雨樓 6.0｜門人九圍（全站唯一正本：酒樓、角色頁、戰鬥頁共用）
 * 2026-12-07 jun 定夥伴九圍原則（總和 120、單項 5～20、依武學屬性設計）；
 * 2026-12-08 新增初始隊伍 楚流雲（chu）、林靜詩（lin）。
 * 2026-12-09 jun：機敏依「裝備武學吃的屬性」與門派調整（靈巧門派 20、靠臂力輸出的劍派 16、不吃機敏的 8～12）。
 * 改九圍只改這裡，並同步重跑 tools/jf6_settings.py 更新設定集。
 */
window.HeroStats=Object.freeze({
 nie:{str:20,con:18,agi:8,cou:20,will:20,wis:8,spr:8,app:8,luk:10},
 gu:{str:20,con:16,agi:16,cou:12,will:12,wis:10,spr:10,app:8,luk:16},
 wu:{str:20,con:20,agi:8,cou:18,will:20,wis:8,spr:8,app:8,luk:10},
 luo:{str:8,con:16,agi:12,cou:10,will:20,wis:20,spr:10,app:10,luk:14},
 feng:{str:8,con:14,agi:12,cou:10,will:10,wis:20,spr:20,app:8,luk:18},
 li:{str:10,con:12,agi:20,cou:18,will:14,wis:9,spr:14,app:9,luk:14},
 chu:{str:20,con:18,agi:8,cou:20,will:18,wis:8,spr:8,app:10,luk:10},
 lin:{str:6,con:14,agi:18,cou:10,will:10,wis:20,spr:10,app:18,luk:14}
});
