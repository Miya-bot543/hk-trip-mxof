-- 2026-12-03 口袋名單新增「士別成吉思汗 札幌本店」（薄野，可重複執行，已存在就不會重複新增）
-- 資料來源：mogtrip.jp/shibetsu-jingisukan/（2026-11-20 刊出）、HotPepper hotpepper.jp/strJ004699072/
insert into public.places
  (trip_id, legacy_id, name, category, area, venue, address, ja_name, ja_address, phone,
   transport, tags, info, extra, note, is_wishlist, created_by, updated_by)
select
  '94419d88-c426-4b67-b963-b0029b223886', 'shibetsu_jingisukan_honten', '士別成吉思汗 札幌本店', 'food', '札幌（薄野）', '室內',
  '北海道札幌市中央区南3条西2丁目2-1', '士別成吉思汗 札幌本店', '北海道札幌市中央区南3条西2丁目2-1', '011-600-1385',
  array['地下鐵','步行'], array['成吉思汗烤肉','羊肉','薄野'],
  jsonb_build_object(
    'branch',  '札幌本店',
    'dish',    '士別薩福克羊（サフォーク）全部盛 ¥8,800、薩福克羊里肌 ¥2,970、羽釜炊飯 ¥800（2026-11 採訪時價格）',
    'budget',  '待確認（單點羊肉約 ¥1,280～2,970）',
    'hours',   '17:00～24:00（最後點餐 23:00）',
    'closed',  '不定休；年末年始營業待確認',
    'reserve', '可透過 HotPepper 網路預約，也可打電話',
    'queue',   '2026-11-19 新開幕，建議先預約'
  ),
  jsonb_build_array(
    jsonb_build_object('k','交通說明','v','地下鐵東豐線「豐水薄野站」2 號出口走路約 1 分鐘；南北線「薄野站」1 號出口走路約 3 分鐘'),
    jsonb_build_object('k','座位','v','共 100 席，有吧台、桌位、包廂和 2 樓座位')
  ),
  '士別市自家牧場的薩福克羊成吉思汗烤肉，2026 年 11 月在薄野新開的本店。',
  true, '整理', '整理'
where not exists (
  select 1 from public.places
   where trip_id = '94419d88-c426-4b67-b963-b0029b223886'
     and legacy_id = 'shibetsu_jingisukan_honten' and deleted_at is null
);

-- 結果確認：應該看到 1 筆「士別成吉思汗 札幌本店」
select name, area, phone, info->>'hours' as hours from public.places
 where trip_id = '94419d88-c426-4b67-b963-b0029b223886' and legacy_id = 'shibetsu_jingisukan_honten' and deleted_at is null;
