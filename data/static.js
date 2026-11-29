/* 固定資料（不在網站上編輯）。航班、住宿、租車、司機地址卡等已人工核對，內容不可更動。 */

export const IMG_H = "images/cover-h.jpg";
export const IMG_V = "images/cover-v.jpg";
export const HOTEL_IMG = ["images/hotel-1.jpg","images/hotel-2.jpg","images/hotel-3.jpg","images/hotel-4.jpg"];
export const LINE_QR = "images/line-qr.png";
export const CH_ICON = ["images/ch-01.jpg","images/ch-02.jpg","images/ch-03.jpg","images/ch-04.jpg","images/ch-05.jpg","images/ch-06.jpg","images/ch-07.jpg","images/ch-08.jpg","images/ch-09.jpg"];
export const MASCOT = ["images/mascot-countdown.jpg","images/mascot-trip.jpg","images/mascot-home.jpg"];
export const ACT_IMG = ["images/act-asahikawa.jpg","images/act-ski.jpg"];
export const MAP_IMG = "images/map.jpg";

/* =====================================================
   旅遊資料（null = 待確認，畫面會自動標示）
   ===================================================== */
export const TRIP = {
  dateFrom:"2026/12/25（五）", dateTo:"2027/01/03（日）", length:"10 天 9 夜",
  stays:"4 間・9 晚", stayNote:"登別 3 晚、札幌 6 晚；換宿日 12/28、12/31、01/02",
  travelers:"12/25：4 人｜12/26～01/02：7 人｜01/02～01/03：4 人（依住宿人數）"
};

export const FLIGHTS = [
  {dir:"去程", date:"2026/12/25（五）", airline:"中華航空（CI）", no:"CI2130",
   from:"桃園機場 第 2 航站", depTime:"05:00", to:"新千歲機場 國際線航廈", arrTime:"09:40",
   carryOn:"每位旅客 1 件，不可超過 7 公斤", checked:"每位旅客 1 件，每件 23 公斤"},
  {dir:"回程", date:"2027/01/03（日）", airline:"中華航空（CI）", no:"CI2131",
   from:"新千歲機場 國際線航廈", depTime:"10:40", to:"桃園機場 第 2 航站", arrTime:"14:15",
   carryOn:"每位旅客 1 件，不可超過 7 公斤", checked:"每位旅客 1 件，每件 23 公斤"},
  {dir:"去程", date:"2026/12/26（六）", airline:"星宇航空（JX）", no:"JX318",
   from:"台中機場（RMQ）", depTime:"10:20", to:"新千歲機場 國際線航廈（CTS）", arrTime:"15:00",
   carryOn:"每位旅客 1 件，不可超過 7 公斤", checked:"每位旅客 1 件，每件 23 公斤"},
  {dir:"回程", date:"2027/01/02（六）", airline:"星宇航空（JX）", no:"JX319",
   from:"新千歲機場 國際線航廈（CTS）", depTime:"16:00", to:"台中機場（RMQ）", arrTime:"19:55",
   carryOn:"每位旅客 1 件，不可超過 7 公斤", checked:"每位旅客 1 件，每件 23 公斤"}
];
/* 航班分組：中華航空 4 位（桃園），星宇航空 3 位（台中直飛） */
export const FGROUPS = [{title:"中華航空・桃園出發", people:4, idx:[0,1]},{title:"星宇航空・台中直飛", people:3, idx:[2,3]}];
export const groupOf = k => FGROUPS.find(g=>g.idx.includes(k));
export const BAGGAGE = { label:"行李（中華、星宇相同）", rows:[["託運行李","checked"],["手提行李","carryOn"]],
  tips:["行動電源、備用鋰電池只能隨身帶上機，不能託運。","回程買伴手禮，託運每件 23 公斤、手提 7 公斤以內。"] };

export const HOTELS = [
  {n:1, name:"登別 adex inn（登別温泉）", area:"登別", address:"北海道登別市登別温泉町76-2", people:4,
   inDate:"2026/12/25（五）", outDate:"2026/12/28（一）", nights:3, inTime:"下午 2:00 後", outTime:"上午 10:00 前",
   total:"TWD 24,012", totalNum:24012, per:"TWD 6,003", perNum:6003,
   extra:{inDate:"2026/12/26（六）", outDate:"2026/12/28（一）", nights:2, inTime:"下午 2:00 後", outTime:"上午 10:00 前",
          total:"TWD 14,066", totalNum:14066, people:3, per:"TWD 4,688.67", perNum:4688.67},
   perks:["巨無霸溫泉免費泡：免費無限使用對面「第一瀧本館」的溫泉大浴場"], issue:null},
  {n:2, name:"APA 札幌薄野站前飯店", area:"札幌", address:"〒064-0804 北海道札幌市中央区南4条西2丁目2-5", people:7,
   inDate:"2026/12/28（一）", outDate:"2026/12/31（四）", nights:3, inTime:"下午 3:00 後", outTime:"上午 10:00 前",
   total:"TWD 38,689", totalNum:38689, per:"TWD 5,527", perNum:5527,
   perks:["附近是薄野不夜城","成吉思汗烤羊肉達摩（だるま）和湯咖哩名店在步行 5 分鐘內","走路 3 分鐘可到狸小路商店街"],
   issue:null},
  {n:3, name:"札幌民宿", area:"札幌", address:"北海道札幌市中央区南12条西8-1-24 第37松井ビル", people:7,
   inDate:"2026/12/31（四）", outDate:"2027/01/02（六）", nights:2, inTime:"下午 3:00 後", outTime:"上午 10:00 前",
   total:"TWD 17,210.92", totalNum:17210.92, per:"TWD 2,458.71", perNum:2458.71,
   perks:["房間內有洗衣機（附洗衣精），可洗淨烘乾，免費使用","位在中島公園附近（中島公園通站步行約 2 分鐘），不在薄野中心"], issue:null},
  {n:4, name:"Vessel Hotel Campana Susukino 船舶花園薄野飯店", area:"札幌", address:"〒064-0805 北海道札幌市中央区南5条西6丁目16-1", people:4,
   inDate:"2027/01/02（六）", outDate:"2027/01/03（日）", nights:1, inTime:"下午 2:00 後", outTime:"上午 11:00 前",
   total:"TWD 10,013", totalNum:10013, per:"TWD 2,503.25", perNum:2503.25,
   perks:["免費飲料吧 14:00～23:00（可用外帶杯帶回房間）","北海道牛奶霜淇淋 19:00～21:00 免費供應",
          "早餐為現場加購：鮭魚卵、干貝、甜蝦等 10 種海鮮吃到飽","檜木大浴場與桑拿"],
   issue:null, caution:"回程班機 10:40 起飛，實際需比退房期限（11:00）更早出發前往機場。"}
];

/* 03 住宿時間軸：每格一晚，to 是點擊後跳到的住宿卡 */
export const STAY_TL = {
  nights:["12/25","12/26","12/27","12/28","12/29","12/30","12/31","01/01","01/02"],
  bars:[
    {c:"c1", col:"1/4", to:"hotel-1", lines:["住宿 1・登別","3 晚・4 人"]},
    {c:"c2", col:"4/7", to:"hotel-2", lines:["住宿 2・札幌","3 晚・7 人"]},
    {c:"c3", col:"7/9", to:"hotel-3", lines:["住宿 3・札幌","2 晚・7 人"]},
    {c:"c4", col:"9/10", to:"hotel-4", lines:["住宿 4","1 晚・4 人"]},
    {c:"x", col:"2/4", to:"hotel-1", lines:["＋ 第 2 筆・3 人"], sub:"（12/26 起）"}
  ],
  hint:"每格代表一晚，點色塊可跳到該住宿（手機可左右滑動）"
};
export const HOTEL1_ALT = "登別溫泉旅館插圖";

/* 06 活動：rows 每一組是畫面上的一行；dd 是 HTML 片段，null = 未定（tbd 是顯示字，沒寫就是「待確認」），split 是下方小字 */
export const ACTIVITIES = [
  {cls:"pink", tag:"旭川一日遊", alt:"旭川一日遊插圖", rows:[
    [{dt:"日期", dd:"12/29（二）"},{dt:"出發地", dd:"札幌（住 APA 札幌薄野站前飯店）"}],
    [{dt:"每位費用", dd:"TWD 1,710"},{dt:"整筆費用", dd:"TWD 11,970（1,710 × 7 位）"}],
    [{dt:"方案", dd:'套裝行程（一日遊）<span class="ok">已購買</span>'},{dt:"交通", dd:"依套裝行程安排"},{dt:"集合時間地點", dd:'07:50 大通站 31 號出口<div class="split">請 07:40 前到，遲到或未出席不退款</div><details class="meet-pic"><summary>📷 集合點照片<span class="ex-fb" aria-hidden="true"><span class="fold-ar">▾</span></span></summary><img src="images/act-asahikawa-meet.jpg" alt="大通站 31 號出口集合點，雕像旁紅圈處" loading="lazy"></details>'},{dt:"行程景點", dd:'旭山動物園 → Ken &amp; Mary 之樹（車上看）→ 白鬚瀑布 → 白金青池 → 森林精靈露臺<div class="split">露臺關閉時改去拓真館；行程可能依交通、天候、人數調整</div>'}],
    [{dt:"回程", dd:'約 17:30 札幌站北口、<span class="nw">17:50 大通站 31 號出口</span><div class="split">實際時間看路況</div>'},{dt:"⚠️ 提醒", dd:"白鬚瀑布雪天很滑，請穿防滑雪靴"}]],
   maps:{q:"1-chōme-1-6 Ōdōrinishi, Chuo Ward, Sapporo, Hokkaido 060-0042, Japan", label:"🗺️ 集合點地圖"},
   go:{to:"05?d=4", label:"看 12/29 每日行程"}},
  {cls:"ice", tag:"⛷️ 滑雪", alt:"滑雪插圖", rows:[
    [{dt:"日期", dd:"01/01（五）元旦"},{dt:"出發地", dd:"札幌（住札幌民宿）"}],
    [{dt:"滑雪場", dd:'札幌手稻滑雪場<span class="nw">（サッポロテイネ）<span class="ok">已預訂</span></span><div class="split">Olympia（オリンピア）區・單板滑雪・成人 7 位</div>'}],
    [{dt:"地址", dd:'〒006-0029 北海道札幌市手稲区<span class="nw">手稲本町593番地3</span>'},{dt:"電話", dd:'<a href="tel:+81116826000">011-682-6000</a>'}],
    [{dt:"方案", dd:'MID Travel 套裝<span class="nw">（全套雪具＋專車接送＋纜車券）</span>'}],
    [{dt:"交通", dd:'專車往返（Toyota HiAce，7 位同一台）<div class="split">去程 08:00 札幌民宿門口上車；<span class="nw">回程 17:30 Olympia Ski Center 前集合</span></div>'}],
    [{dt:"雪具租借", dd:'全套已含<div class="split">單板、雪鞋、雪衣、手套、帽子、護目鏡、安全帽</div>'},{dt:"纜車券", dd:'5 小時券（已含）<div class="split">第一次過纜車閘口才開始計時</div>'}],
    [{dt:"整筆費用", dd:'¥213,500（含稅）<div class="split">刷卡約 TWD 43,968，<span class="nw">以帳單為準</span></div>'},{dt:"每位費用", dd:'¥30,500<div class="split">約 TWD 6,281.15</div>'}],
    [{dt:"當天流程", dd:'<details class="meet-pic"><summary>📋 7 個步驟<span class="ex-fb" aria-hidden="true"><span class="fold-ar">▾</span></span></summary><ol><li>08:00 札幌民宿門口集合，搭專車出發</li><li>Olympia Ski Center 前下車</li><li>到纜車票櫃檯報預約代表者姓名，領 7 張 IC 卡和租借憑證</li><li>到租借櫃檯交憑證，領雪具</li><li>換好裝備去滑雪</li><li>5 小時券從第一次過閘口開始算</li><li>17:30 回到下車的地方集合，搭車回民宿</li></ol></details>'}],
    [{dt:"⚠️ 提醒", dd:'司機資訊在出發前一天前用 Email 通知<div class="split">當天不能改接送時間；路況可能晚 10～15 分；<span class="nw">走高速公路要另外付給司機</span></div>'}],
    [{dt:"⚠️ 免費取消期限", dd:'<b>12/21（一）前</b><div class="split">之後依天數收 20%～100%；業者只在日本時間週一～五 10:00～17:00 受理，<span class="nw">週末、國定假日、年末年始不受理</span>；積雪不足雪場沒開會全額退款</div>'}]],
   maps:{q:"北海道札幌市手稲区手稲本町593-3", label:"🗺️ Google Maps"}, links:[{name:"MID Travel ↗", url:"https://www.mid-travel.jp/"}],
   go:{to:"05?d=7", label:"看 01/01 每日行程"}}
];
export const SKI_INFO = {
  title:"⛷️ 滑雪場小檔案",
  facts:["分為上層「テイネハイランド」與中層「テイネオリンピア」兩個區域",
    "下層以緩坡、中級坡為主，適合家庭；另有可玩雪橇、雪上甜甜圈的「スノーランド」",
    "大眾交通：JR 手稻站轉搭巴士約 16～20 分鐘；開車從札幌市中心約 40 分鐘",
    "元旦特別：山頂纜車「サミットエクスプレス」1/1 預定清晨 6:30 起運行（新年日出）",
    "窗口可用 Suica、Kitaca 等交通 IC 卡和信用卡付款"],
  note:"已透過 MID Travel 預訂全套雪具、專車接送與 5 小時纜車券；以上小檔案是雪場官網資訊。"
};

/* 租車（依 World Net Rent-A-Car 報價單） */
export const RENTAL = {
  company:"ワールドネットレンタカー株式会社（World Net Rent-A-Car）", staff:"蔡 文政",
  tel:"0123-40-8887", fax:"0123-40-8830",
  office:{name:"新千歲空港營業所", address:"北海道千歳市美々758-199", hours:"8:00～19:30",
    tel:"0123-40-8887", emergency:"0120-119-110（東京海上日動，營業時間外事故受付）", mapcode:"113774672"},
  orders:[
    {no:"", who:"", car:"Sienta hybrid 或同級車", qty:1, from:"2026/12/25（五）", to:"2026/12/28（一）",
     fee:"¥45,520", hep:"HEP 1 份 ¥7,700（無單獨出租 ETC）", total:"¥53,220", flight:"CI2130", people:"4 人那組"},
    {no:"", who:"", car:"Raize / Yaris Cross 或同級車", qty:1, from:"2026/12/26（六）", to:"2026/12/28（一）",
     fee:"¥26,640", hep:"無 HEP", total:"¥26,640", flight:"JX318", people:"12/26 加入的 3 人"}
  ]
};
/* 04 租車頁固定文字（依報價單與營業所資料，已人工核對）。清單項目是 HTML 片段，{mapcode}、{hours} 會換成營業所資料 */
export const RENTAL_INFO = {
  span:"12/25～12/28・2 台", telHref:"tel:+81123408887", feeNote:"含全險、NOC、JAF",
  line:{qrAlt:"租車公司中文 LINE 客服 QR code", desc:"有問題都可以透過 LINE 告知訂單號聯絡", url:"https://lin.ee/MzOQ6pI"},
  officeCaution:"營業所在機場外，機場內不能還車；營業所往機場的接駁巴士末班 19:00，之後需自費搭計程車。",
  docs:["駕駛須帶：<b>護照＋台灣駕照＋日文譯本</b>","駕照與日文譯本內容需一致，效期與地址相同","所有證件都必須是正本"],
  insurance:["對人：無限制","對物：無限制（免責 5 萬円）","車輛：時價（免責 5 萬円）","已包含免責保險料全額免","人身傷害：3,000 萬円（定員まで）","使用人身傷害保險時，必須報警處理並有醫生正式診療紀錄"],
  noc:["車可開回營業所：¥20,000","車無法開回營業所：¥50,000"],
  nocNote:"報價單備註寫「含全險＆免責 NOC 保險料金」，NOC 實際是否另收請以櫃檯說明為準。",
  pickup:["到新千歲機場<b>國際線</b>或<b>國內線</b>航廈 1 樓 World Net Rent-A-Car 櫃檯報到","櫃檯沒人時，拿起櫃台電話按 <b>1</b> 聯絡營業所","搭免費接駁車到營業所取車"],
  fuel:["滿油租、滿油還，油種 <b>REGULAR レギュラー（紅色）</b>","在千歲市內加油站或營業所加油，<b>保留收據</b>給營業所","最後加油處不在千歲市內，需在營業所補滿，價格略高"],
  gas:[{name:"コスモ千歳空港SS", hours:"24 小時", tel:"0123-23-2324", telHref:"tel:+81123232324", dist:"到營業所約 10 分"},
       {name:"ENEOS SS", hours:"8:00～17:30", tel:"0123-45-2345", telHref:"tel:+81123452345", dist:"到營業所約 10 分"}],
  dropoff:["導航輸入 Map Code <b>{mapcode}</b> 到新千歲空港營業所","營業時間內（{hours}）歸還，計日制","交回租車時拿到的書面資料與車鑰匙","還車處常擁擠，請先整理好行李，避免遺忘物品","搭接駁巴士到機場（末班 19:00）"],
  winter:["北海道冬季路面常結冰、天黑得早，請預留寬鬆時間。","本網站不提供即時車程，請出發前用導航查詢。"]
};


/* 旅費（機票依你提供；旭川整筆 = 1,710 × 7；租車每位 = 整筆 ÷ 人數） */
export const BUDGET = {
  flights:[{total:111196, per:27799, people:4},{total:87732, per:29244, people:3}],
  asahi:{per:1710, people:7},
  cars:[{total:53220, people:4, per:13305},{total:26640, people:3, per:8880}],
  /* 滑雪：業者報價 ¥213,500；刷卡金額依 11/04 聯邦卡簡訊（約 TWD 43,968，以帳單為準），每位 = 整筆 ÷ 7 */
  ski:{total:43968, per:43968/7, people:7, jpy:213500}
};
/* 08 已知費用表與每人試算的文字；試算項目的 src：flight／hotel／hotelExtra（第 2 筆訂房）／asahi，後面的數字是第幾筆 */
export const BUDGET_INFO = {
  flightLabels:["✈️ 機票・中華航空（CI2130／CI2131）","✈️ 機票・星宇航空（JX318／JX319）"],
  skiPer:"手稻滑雪（01/01）",
  asahiLabel:"🎫 旭川一日遊套裝（12/29）", asahiCalc:"1,710 × 7 計算",
  skiLabel:"⛷️ 手稻滑雪套裝（01/01）",
  skiCalc:'刷卡金額，<span class="nw">以帳單為準</span>',
  currencyNote:"租車是日圓，其他都是台幣，兩種幣別分開加總，不換算。滑雪依刷卡簡訊金額，帳單出來再更新。",
  groups:[
    {title:"中華航空組", people:4, color:"pink", items:[["機票 CI2130／CI2131","flight",0],["住宿 1 adex inn（3 晚）","hotel",0],["住宿 2 APA（3 晚）","hotel",1],["住宿 3 札幌民宿（2 晚）","hotel",2],["住宿 4 Vessel（1 晚）","hotel",3],["旭川一日遊","asahi"]], car:["租車 第 1 台",0]},
    {title:"星宇航空組", people:3, color:"ice", items:[["機票 JX318／JX319","flight",1],["住宿 1 adex inn・第 2 筆（2 晚）","hotelExtra",0],["住宿 2 APA（3 晚）","hotel",1],["住宿 3 札幌民宿（2 晚）","hotel",2],["旭川一日遊","asahi"]], car:["租車 第 2 台",1]}
  ],
  groupNote:"試算只包含目前已知的費用（不含餐飲、交通、購物）。各筆每位費用有小數，所以「每人小計 × 人數」與整筆合計可能差幾分錢。",
  splitNote:"試算工具，數字只存在你這台裝置。",
  tool:{title:"🧾 旅行分帳小幫手", badge:"外部工具", intro:"旅行中誰先付錢、誰該還誰，用這個工具記帳和結算：",
    points:["可記錄消費名稱、類別、日期、金額、誰先墊付和參與分帳的人，可以一鍵均分",
      "兩種模式：「單機使用」資料只存在自己手機；「雲端共用」可以建立旅程代碼，分享給旅伴一起記帳",
      "結算時會算出每個人應付／應收和建議轉帳方式，還能複製報告貼到 LINE 群組",
      "可以「加入主畫面」，像 App 一樣快速開啟"],
    url:"https://keen-kulfi-7d676b.netlify.app/", button:"開啟旅行分帳小幫手 ↗"}
};

/* 札幌大眾交通（2026 年公開資料整理；班次、票價以官方為準） */
export const TRANSIT = [
  {ico:"🚆", name:"JR 快速エアポート", use:"新千歲機場 ⇄ 札幌站", time:"約 37～40 分", fare:"約 ¥1,230", hours:"清晨～深夜，約 15 分一班（首末班請查時刻表）", note:"最準時。到札幌站後轉地下鐵到薄野。"},
  {ico:"🚌", name:"機場巴士（北都交通・中央巴士）", use:"新千歲機場 ⇄ 札幌市中心（薄野、大通等）", time:"約 60～80 分", fare:"約 ¥1,500（2026/4 起）", hours:"依路線而定", note:"不用轉乘，可直達飯店附近；下雪塞車時會比較慢。"},
  {ico:"🚇", name:"札幌市營地下鐵", use:"南北線・東西線・東豐線，市區主要移動", time:"市中心各站幾分鐘", fare:"依距離計費", hours:"清晨～午夜（首末班請查時刻表）", note:"薄野站（南北線）、大通站三線交會；地下通道下雪天也好走。"},
  {ico:"🚋", name:"市電（路面電車）", use:"環狀線：薄野、狸小路、中島公園一帶", time:"短程", fare:"均一票價", hours:"白天～晚上", note:"札幌民宿附近有「中島公園通」站。"},
  {ico:"🚆", name:"JR 函館本線", use:"札幌站 ⇄ 小樽站／手稻站", time:"小樽約 32～34 分", fare:"依距離計費", hours:"清晨～深夜", note:"去手稻滑雪場：JR 到手稻站，再轉巴士約 16～20 分。"},
  {ico:"🚕", name:"計程車", use:"行李多、早班機、多人分攤", time:"依路況", fare:"跳表計費", hours:"24 小時", note:"可以把飯店卡片上的日文地址直接給司機看。"}
];
export const TRANSIT_INFO = {
  intro:"12/28 還車後就沒有車了，以下整理常用的交通工具。時間與票價是 2026 年公開資料，實際以官方時刻表為準。",
  ic:"Suica、Kitaca 等交通 IC 卡，大多可以搭 JR、地下鐵、市電和主要巴士，少數路線以現場標示為準。",
  links:[{name:"JR 北海道官網 ↗", url:"https://www.jrhokkaido.co.jp/"},{name:"札幌市交通局（地下鐵・市電）↗", url:"https://www.city.sapporo.jp/st/"}],
  routesNote:"路線圖請以官方網站為準；Google Maps 按鈕會帶入起點和終點，打開後可以選出發時間查班次。"
};
export const TRIP_ROUTES = [
  {d:"12/28（一）", who:"全員 7 位", from:"新千歲機場（還車後）", to:"APA 札幌薄野站前飯店", o:"新千歳空港", dest:1,
   tip:"JR 快速エアポート到札幌站 → 地下鐵南北線到薄野站；或搭機場巴士直達薄野一帶。"},
  {d:"12/31（四）", who:"全員 7 位", from:"APA 札幌薄野站前飯店", to:"札幌民宿（中島公園附近）", oh:1, dest:2,
   tip:"距離不遠但帶著行李，建議計程車；或搭市電到「中島公園通」站。"},
  {d:"01/01（五）", who:"全員 7 位", from:"札幌民宿", to:"札幌手稻滑雪場（Olympia）", oh:2, destName:"サッポロテイネ",
   tip:"MID Travel 專車往返：08:00 民宿門口上車，17:30 Olympia Ski Center 前集合回程。當天不能改時間。"},
  {d:"01/02（六）", who:"星宇 3 位", from:"札幌民宿", to:"新千歲機場（16:00 起飛）", oh:2, destName:"新千歳空港",
   tip:"建議 14:00 前到機場。地下鐵到札幌站 → JR 快速エアポート，或機場巴士。"},
  {d:"01/02（六）", who:"中華 4 位", from:"札幌民宿", to:"Vessel Hotel Campana Susukino", oh:2, dest:3,
   tip:"同在市中心，距離近；帶行李可搭計程車。"},
  {d:"01/03（日）", who:"中華 4 位", from:"Vessel Hotel Campana Susukino", to:"新千歲機場（10:40 起飛）", oh:3, destName:"新千歳空港",
   tip:"國際線建議起飛前 2 小時到機場（約 08:40），所以大約 07:30 就要從飯店出發。新年假期人多，寧可早一點。"}
];
export const transitLink = r => {
  const o = r.o || HOTELS[r.oh].address, dn = r.destName || HOTELS[r.dest].address;
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(o)}&destination=${encodeURIComponent(dn)}&travelmode=transit`;
};

export const DAYS = [
  {md:"12/25", wd:"五", title:"抵達北海道・取車前往登別", area:"新千歲機場 → 登別",
   transport:"World Net Rent-A-Car 免費接駁車至新千歲空港營業所取車，開車前往登別",
   plan:["4 位：05:00 桃園機場第 2 航站出發（CI2130）","09:40 抵達新千歲機場國際線航廈","到 1 樓 World Net Rent-A-Car 櫃檯報到（無人時拿起櫃台電話按 1）","搭免費接駁車到營業所取車 Sienta hybrid 或同級車","開車前往登別","14:00 後入住登別 adex inn"],
   stay:0, checkout:null, flights:[0], split:["✈️ 中華 4 位：桃園 → 新千歲機場 → 登別（CI2130 09:40 抵達）"],
   alerts:["清晨 05:00 起飛，前往桃園機場的交通與集合時間待確認"]},
  {md:"12/26", wd:"六", title:"登別・3 位旅伴加入", area:"登別", transport:"租車期間（當日路線待確認）",
   plan:["3 位：10:20 台中機場出發（JX318）","15:00 抵達新千歲機場","第 2 台車取車：Raize / Yaris Cross 或同級車","開車前往登別，入住 adex inn（第 2 筆訂房，14:00 後可入住）","先到的 4 位：登別行程待確認"], stay:0, checkout:null, flights:[2], split:["✈️ 星宇 3 位：台中 → 新千歲機場 → 登別（JX318 15:00 抵達）"],
   alerts:["15:00 抵達後再取車開往登別，冬季天黑早，開車請放慢、預留時間"]},
  {md:"12/27", wd:"日", title:"登別", area:"登別", transport:"租車期間（當日路線待確認）", plan:[], stay:0, checkout:null},
  {md:"12/28", wd:"一", title:"新千歲機場還車・前往札幌", area:"登別 → 新千歲機場 → 札幌",
   transport:"兩台車在新千歲空港營業所還車（營業所在機場外），搭接駁巴士到機場；機場前往札幌的交通方式待確認",
   plan:["10:00 前退房登別 adex inn","在千歲市內加油站加滿 REGULAR（紅色）並保留收據","用 Map Code 113774672 導航到新千歲空港營業所，兩台車還車","搭營業所接駁巴士到新千歲機場（末班 19:00）","前往札幌","15:00 後入住 APA 札幌薄野站前飯店"],
   stay:1, checkout:0},
  {md:"12/29", wd:"二", title:"旭川一日遊", area:"旭川（從札幌出發）", transport:"參加套裝一日遊，大通站 31 號出口上下車",
   plan:["07:40 前到大通站 31 號出口集合（07:50 出發，遲到不退款）","10:15 旭山動物園（約 2 小時）","12:50 Ken & Mary 之樹（車上看）","13:10 白鬚瀑布（約 20 分）","13:40 白金青池（約 20 分）","15:00 森林精靈露臺（約 30 分，關閉時改去拓真館）","17:30 約到札幌站北口，17:50 約到大通站 31 號出口（看路況）"], cost:"TWD 1,710／每位", stay:1, checkout:null, link:"06",
   alerts:["白鬚瀑布雪天很滑，請穿防滑雪靴","行程可能依交通、天候、人數調整"]},
  {md:"12/30", wd:"三", title:"小樽", area:"小樽", transport:null, plan:[], stay:1, checkout:null, pocket:true},
  {md:"12/31", wd:"四", title:"更換至札幌民宿・跨年夜", area:"札幌", transport:"計程車或市電",
   plan:["10:00 前退房 APA 札幌薄野站前飯店","15:00 後入住札幌民宿"], stay:2, checkout:1, pocket:true},
  {md:"01/01", wd:"五", title:"滑雪・元旦", area:"札幌手稻滑雪場（Olympia）", transport:"MID Travel 專車往返",
   plan:["08:00 專車從札幌民宿出發","滑雪（Olympia 區，5 小時纜車券）","17:30 Olympia Ski Center 前集合，專車返回札幌民宿"], stay:2, checkout:null, link:"06",
   alerts:["司機資訊在出發前一天前用 Email 通知，記得確認"]},
  {md:"01/02", wd:"六", title:"札幌市區活動・換宿", area:"札幌", transport:"換宿：計程車或市電",
   plan:["10:00 前退房札幌民宿（7 位）","3 位：前往新千歲機場，16:00 搭 JX319 返回台中（19:55 抵達）","4 位：札幌市區活動","4 位：14:00 後入住 Vessel Hotel Campana Susukino"], stay:3, stayNote:"（中華 4 位）", checkout:2, pocket:true, flights:[3], split:["🏠 星宇 3 位：札幌 → 新千歲機場 → 台中（JX319 16:00 起飛）","🏨 中華 4 位：留在札幌，入住 Vessel Hotel"],
   alerts:["3 位搭 16:00 班機，前往新千歲機場的交通與出發時間待確認"]},
  {md:"01/03", wd:"日", title:"前往新千歲機場・返台", area:"札幌 → 新千歲機場 → 桃園", transport:null,
   plan:["退房 Vessel Hotel（期限 11:00 前）","前往新千歲機場","4 位：10:40 新千歲機場國際線航廈出發（CI2131）","14:15 抵達桃園機場第 2 航站"],
   stay:null, checkout:3, flights:[1], split:["🏠 中華 4 位：札幌 → 新千歲機場 → 桃園（CI2131 10:40 起飛）"],
   alerts:["班機 10:40 起飛，請提早退房出發；出發時間與前往機場的交通待確認"]}
];

export const PLACES = [
  {id:"cts", name:"新千歲機場", x:1090, y:590, lx:1215, ly:760, color:"#5fa8d6", info:"12/25 中華航空 4 位抵達；12/26 星宇航空 3 位抵達；12/28 還車；01/02 星宇 3 位返台中；01/03 中華 4 位返桃園。", days:[0,1,3,8,9], hotels:[]},
  {id:"nob", name:"登別", x:350, y:850, lx:620, ly:975, color:"#e88db4", info:"溫泉住宿 3 晚，住登別 adex inn（12/25 起 4 人，12/26 起加訂 3 人）。", days:[0,1,2,3], hotels:[0]},
  {id:"spk", name:"札幌", x:620, y:500, lx:470, ly:640, color:"#9a7fd6", info:"住宿 6 晚，依序住 APA、札幌民宿、Vessel Hotel。", days:[3,4,5,6,7,8,9], hotels:[1,2,3], link:"07"},
  {id:"asa", name:"旭川", x:1160, y:330, lx:1330, ly:175, color:"#e88db4", info:"12/29 旭川一日遊套裝行程（TWD 1,710／每位），從札幌出發。", days:[4], hotels:[], link:"06"},
  {id:"otr", name:"小樽", x:250, y:320, lx:120, ly:450, color:"#e88db4", info:"12/30 小樽一日遊，從札幌出發，交通待確認。", days:[5], hotels:[], link:"07"},
  {id:"ski", name:"手稻滑雪場", x:790, y:160, lx:990, ly:70, color:"#e9b44a", info:"01/01 滑雪，在札幌手稻滑雪場（サッポロテイネ）Olympia 區，位在札幌市區西北方的手稻區。", days:[7], hotels:[], link:"06"}
];
export const TODAY_PLACE = ["nob","nob","nob","spk","asa","otr","spk","ski","spk","cts"];
/* [起點, 終點, 是否待確認] */
export const ROUTE = [["cts","nob",0],["nob","cts",0],["cts","spk",0],["spk","asa",0],["asa","spk",0],["spk","otr",0],["otr","spk",0],["spk","ski",1],["ski","spk",1],["spk","cts",0]];

export const CHAPTERS = [
  ["01","❄️","北海道 10 日遊總覽與行程地圖","總覽地圖"],["02","✈️","航班資訊與行李規定","航班"],
  ["03","🏨","四間住宿資訊與訂房資料","住宿"],["04","🚗","租車、機場接駁與交通","交通"],
  ["05","🗓️","每日行程與景點導航","每日行程"],["06","🎿","旭川一日遊與滑雪安排","旭川・滑雪"],
  ["07","🍜","美食、購物與口袋名單","口袋名單"],["08","💰","旅費預算與分帳","預算"],["09","🎒","出發前檢查清單","檢查清單"]
];

/* 預設口袋名單：只在沒有共用資料庫時顯示；共用清單的初始資料已寫入資料庫 */
export const POCKET_SEED = [{"address": "", "area": "札幌（薄野）", "cat": "spot", "createdAt": "2026-10-13T00:00:00.000Z", "done": false, "extra": [], "info": {"fee": "—", "hours": "多數店家營業到深夜", "stay": "自由", "tips": "晚上人多，注意隨身物品"}, "name": "薄野鬧區", "note": "APA 與 Vessel 兩間飯店都位在薄野一帶。", "tags": ["市區散步", "夜間活動", "美食"], "transport": ["地下鐵", "步行"], "venue": "戶外", "wantBy": {}, "when": "住宿札幌期間（12/28～01/03）", "id": "susukino"}, {"address": "北海道札幌市中央区南2条～南3条 西1～7丁目", "area": "札幌（大通・狸小路）", "cat": "shop", "createdAt": "2026-10-13T00:00:01.000Z", "done": false, "extra": [], "info": {"buy": "藥妝、伴手禮、零食", "closed": "各店不同", "hours": "各店不同", "taxfree": "待確認"}, "name": "狸小路商店街", "note": "橫跨 7 個街區、有屋頂的商店街，下雪天也好逛。依你提供的資料，從 APA 飯店走路約 3 分鐘；AOAO SAPPORO 就在旁邊。", "tags": ["購物", "藥妝", "伴手禮"], "transport": ["地下鐵", "市電（路面電車）", "步行"], "venue": "室內", "wantBy": {}, "when": null, "id": "tanuki"}, {"address": "北海道札幌市東区北12条東1丁目1-10", "area": "札幌（市區其他）", "cat": "spot", "createdAt": "2026-10-13T00:00:02.000Z", "done": false, "extra": [{"k": "交通說明", "v": "地下鐵東豐線北13條東站步行約 3 分"}], "info": {"fee": "免費", "hours": "24 小時可參拜（社務所約 9:00～17:00）", "stay": "約 20～30 分", "tips": "御守和剪紙御朱印很受歡迎；花手水春～秋最漂亮，冬天也有季節裝飾"}, "name": "札幌諏訪神社", "note": "以「シマエナガ（長尾山雀）」透明御守、透明蕾絲／光雕御守聞名，另有每月更換的剪紙御朱印。可考慮排在 12/30 或 01/02 的札幌市區時間（候選，尚未確認）。", "tags": ["神社參拜", "長尾山雀御守", "蕾絲御守", "拍照"], "transport": ["地下鐵", "步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "suwa"}, {"address": "", "area": "札幌（薄野）", "cat": "food", "createdAt": "2026-10-13T00:00:03.000Z", "done": false, "extra": [], "info": {"reserve": "待確認"}, "name": "成吉思汗烤羊肉達摩（だるま）", "note": "依你提供的資料，從 APA 飯店步行 5 分鐘內。尚未訂位。", "tags": ["成吉思汗烤羊肉", "札幌特色美食"], "transport": ["步行"], "venue": "室內", "wantBy": {}, "when": "住宿札幌期間（12/28～01/03）", "id": "daruma"}, {"address": "", "area": "札幌（市區其他）", "cat": "food", "createdAt": "2026-10-13T00:00:04.000Z", "done": false, "extra": [], "info": {"reserve": "待確認"}, "name": "湯咖哩（待挑選）", "note": "店家尚未決定。想到的候選店家可以另外新增，決定後再修改這張卡片或刪除。", "tags": ["北海道特色料理"], "transport": [], "venue": "室內", "wantBy": {}, "when": null, "id": "curry"}, {"address": "北海道札幌市中央区南4条西5丁目1 東急レストランプラザ 2F", "area": "札幌（薄野）", "cat": "food", "createdAt": "2026-10-14T00:00:01.000Z", "done": false, "extra": [{"k": "⚠️ 注意", "v": "店家年末年始公休，我們在札幌的 12/28～01/03 期間是否營業待確認，訂位前請先向店家確認"}, {"k": "電話", "v": "011-211-1291"}, {"k": "交通說明", "v": "地下鐵南北線薄野站步行約 1～3 分"}], "info": {"branch": "レストランプラザ店", "budget": "套餐約 ¥8,800～9,900（兒童約 ¥6,600）", "closed": "年末年始（實際休息日待確認）", "dish": "毛蟹、松葉蟹、帝王蟹＋和牛涮涮鍋、壽司吃到飽", "hours": "17:00～22:00（L.O. 21:30，最後入店約 20:30）", "queue": "可預訂當天起算 7 天內的座位", "reserve": "需要預約"}, "name": "三大蟹 Buffet 日式涮涮鍋 宮之森 餐廳廣場店", "note": "三種北海道代表螃蟹和和牛涮涮鍋吃到飽。⚠️ 店家年末年始公休，我們在札幌的 12/28～01/03 正好跨年，請先確認營業日再訂位。", "tags": ["⚠️ 年末年始公休", "三大蟹吃到飽", "和牛涮涮鍋"], "transport": ["地下鐵", "步行"], "venue": "室內", "wantBy": {}, "when": null, "id": "kani"}, {"address": "北海道札幌市中央区南2条西3丁目20 moyuk SAPPORO 4～6F", "area": "札幌（大通・狸小路）", "cat": "spot", "createdAt": "2026-10-14T00:00:02.000Z", "done": false, "extra": [{"k": "電話", "v": "011-212-1316"}, {"k": "交通說明", "v": "地下鐵大通站步行約 3 分；市電狸小路站步行約 1 分"}], "info": {"fee": "大人約 ¥2,200（依時期變動）", "hours": "10:00～22:00（最後入館 21:00）", "stay": "約 1.5～2 小時", "tips": "全室內，下雪天也適合；晚上也能去"}, "name": "AOAO SAPPORO", "note": "「美術館型」的都市水族館，以企鵝和水母為主角，設計感很強；館內有吧台，可以邊喝飲料邊欣賞。", "tags": ["水族館", "企鵝", "水母", "雨雪天 OK"], "transport": ["地下鐵", "市電（路面電車）", "步行"], "venue": "室內", "wantBy": {}, "when": null, "id": "aoao"}, {"address": "北海道札幌市中央区大通西1～12丁目", "area": "札幌（大通・狸小路）", "cat": "spot", "createdAt": "2026-10-14T00:00:03.000Z", "done": false, "extra": [], "info": {"fee": "免費", "hours": "全天開放", "stay": "30 分～1 小時", "tips": "冬天積雪路滑，請穿防滑鞋"}, "name": "大通公園", "note": "橫貫札幌市中心的長條公園，東端就是札幌電視塔；冬季燈飾活動的檔期每年不同，出發前可以查一下。", "tags": ["市區散步", "拍照", "電視塔"], "transport": ["地下鐵", "步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "odori"}, {"address": "北海道札幌市中央区宮ヶ丘474", "area": "札幌（圓山・宮之森）", "cat": "spot", "createdAt": "2026-10-14T00:00:04.000Z", "done": false, "extra": [{"k": "電話", "v": "011-611-0261"}, {"k": "交通說明", "v": "地下鐵東西線圓山公園站步行約 15 分"}], "info": {"fee": "免費", "hours": "冬季（11～2 月）約 7:00～16:00；年末年始另有特別開門時間", "stay": "參拜約 30 分，含散步約 1～1.5 小時", "tips": "⚠️ 12/31 深夜～1/3 是札幌最熱門的新年參拜地，人非常多，建議搭地下鐵"}, "name": "北海道神宮", "note": "北海道最具代表性的神社，1869 年創建，緊鄰圓山公園，可以一起排。", "tags": ["神社參拜", "新年參拜"], "transport": ["地下鐵", "步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "jingu"}, {"address": "北海道札幌市西区宮の沢2条2丁目11-36", "area": "札幌（市區其他）", "cat": "spot", "createdAt": "2026-10-14T00:00:05.000Z", "done": false, "extra": [{"k": "電話", "v": "011-666-1481"}, {"k": "交通說明", "v": "地下鐵東西線宮之澤站步行約 7 分"}], "info": {"fee": "免費區域可逛；付費區大人 ¥800", "hours": "約 10:00～18:00（冬季燈飾期可能延長；年末年始有休館日，待確認）", "stay": "約 1.5～2 小時", "tips": "「チョコトピアファクトリー」預定 2026 年 1～7 月整修，部分參觀可能暫停"}, "name": "白色戀人公園（觀光工廠）", "note": "石屋製菓「白色戀人」的觀光工廠，可以看生產線、親手做大愛心白色戀人；冬天英式庭園有燈飾。", "tags": ["觀光工廠", "伴手禮", "甜點", "冬季燈飾"], "transport": ["地下鐵", "步行"], "venue": "園區", "wantBy": {}, "when": null, "id": "shiroi"}, {"address": "北海道札幌市中央区宮ヶ丘", "area": "札幌（圓山・宮之森）", "cat": "spot", "createdAt": "2026-10-14T00:00:06.000Z", "done": false, "extra": [{"k": "交通說明", "v": "地下鐵東西線圓山公園站附近"}], "info": {"fee": "免費", "hours": "全天開放", "stay": "30 分～1 小時", "tips": "冬季步道積雪，注意腳步"}, "name": "圓山公園", "note": "緊鄰北海道神宮和圓山動物園的大公園，適合和神宮安排在同一天。", "tags": ["公園散步", "雪景"], "transport": ["地下鐵", "步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "maruyama"}, {"address": "北海道小樽市港町", "area": "小樽", "cat": "spot", "createdAt": "2026-10-14T00:00:07.000Z", "done": false, "extra": [{"k": "交通說明", "v": "札幌站搭 JR 約 32～34 分到小樽站，再步行約 10 分"}], "info": {"fee": "免費", "hours": "全天開放", "stay": "半天", "tips": "運河周邊石板路結冰很滑；傍晚點燈後最有氣氛"}, "name": "小樽運河", "note": "石造倉庫沿著運河排列的懷舊港町，附近的堺町通可以逛玻璃工藝和甜點店。", "tags": ["港町散步", "夜景", "一日遊"], "transport": ["JR 電車／鐵路", "步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "otaru"}, {"address": "北海道富良野市中御料（新富良野王子大飯店旁）", "area": "富良野", "cat": "shop", "createdAt": "2026-10-14T00:00:08.000Z", "done": false, "extra": [], "info": {"buy": "木雕、蠟燭、玻璃等手作工藝品", "closed": "11 月維護休業；各店公休不一", "hours": "冬季（12～3 月）約 12:00～20:45", "taxfree": "待確認"}, "name": "森林精靈露臺（ニングルテラス）", "note": "森林裡 15 間小木屋組成的工藝小店街，雪夜點燈很夢幻。12/29 旭川一日遊會停留約 30 分（15:00），露臺關閉時改去拓真館。", "tags": ["手作工藝", "雪夜點燈"], "transport": ["租車自駕", "計程車"], "venue": "園區", "wantBy": {}, "when": null, "id": "ningle"}, {"address": "北海道登別市登別温泉町224", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:09.000Z", "done": false, "extra": [{"k": "電話", "v": "0143-84-2225"}, {"k": "交通說明", "v": "登別溫泉巴士總站步行約 5 分到纜車站"}], "info": {"fee": "大人約 ¥3,200（含纜車來回，以官網為準）", "hours": "冬季（10/21～4/20）9:30～16:30（最後入園約 15:50）", "stay": "約 1～2 小時", "tips": "強風纜車停駛時會休園；年末年始照常營業"}, "name": "登別熊牧場", "note": "從溫泉街搭纜車約 7 分鐘上山，可以近距離看棕熊，還能從「人的籠子」裡觀察熊。", "tags": ["棕熊", "纜車", "親子"], "transport": ["步行", "其他"], "venue": "園區", "wantBy": {}, "when": null, "id": "bear"}, {"address": "北海道登別市登別温泉町50", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:10.000Z", "done": false, "extra": [], "info": {"fee": "免費", "hours": "9:00～21:00；「地獄審判」機關秀每天約 6～7 場（10:00、13:00、15:00、17:00、20:00、21:00 等，以現場公告為準）", "stay": "15～30 分", "tips": "每場約 5 分鐘；天候不佳時可能暫停"}, "name": "閻魔堂", "note": "溫泉街上供奉閻魔大王的小堂，時間一到，閻魔大王會瞪眼變臉「審判」。", "tags": ["溫泉街", "機關秀"], "transport": ["步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "enma"}, {"address": "北海道登別市登別温泉町", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:11.000Z", "done": false, "extra": [{"k": "洽詢", "v": "登別觀光協會 0143-84-3311"}], "info": {"fee": "免費", "hours": "自由參觀", "stay": "約 30 分", "tips": "⚠️ 大湯沼停車場冬季關閉，雪季步道也可能封閉，請先向登別觀光協會確認"}, "name": "大湯沼", "note": "火山爆裂口積水形成的溫泉沼，周長約 1 公里，湖面冒著白煙和硫磺味。", "tags": ["火山景觀", "溫泉沼"], "transport": ["步行", "租車自駕"], "venue": "戶外", "wantBy": {}, "when": null, "id": "ooyunuma"}, {"address": "北海道登別市登別温泉町（大湯沼旁）", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:12.000Z", "done": false, "extra": [], "info": {"fee": "免費", "hours": "自由參觀", "stay": "約 15 分（可與大湯沼一起）", "tips": "冬季通路可能封閉，和大湯沼一起先確認"}, "name": "奧之湯", "note": "大湯沼旁的小溫泉沼，冒著硫磺蒸氣，可以順路一起看。", "tags": ["火山景觀", "溫泉沼"], "transport": ["步行", "租車自駕"], "venue": "戶外", "wantBy": {}, "when": null, "id": "okunoyu"}, {"address": "北海道登別市登別温泉町（泉源公園）", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:13.000Z", "done": false, "extra": [], "info": {"fee": "免費", "hours": "自由參觀", "stay": "15～30 分", "tips": "間歇泉約每 3 小時噴發一次，最高約 8 公尺"}, "name": "泉源公園", "note": "溫泉街裡的小公園，有可愛的鬼像和祈願金棒，運氣好能看到間歇泉噴發。", "tags": ["間歇泉", "鬼像", "拍照"], "transport": ["步行"], "venue": "戶外", "wantBy": {}, "when": null, "id": "gensen"}, {"address": "北海道登別市中登別町53-1", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:14.000Z", "done": false, "extra": [{"k": "電話", "v": "0143-83-3311"}], "info": {"fee": "大人 ¥3,300", "hours": "冬季（11/1～3/19）9:00～16:00（最後入村約 15:00）", "stay": "半天", "tips": "冬季有幾天維護休村，出發前先查開村日"}, "name": "登別伊達時代村", "note": "重現江戶時代街景的主題樂園，有忍者秀、花魁表演和手裏劍體驗；村內還有可以參觀的貓咪寺院「おにゃんこ寺」。", "tags": ["江戶主題樂園", "忍者秀", "おにゃんこ寺", "親子"], "transport": ["路線巴士", "租車自駕"], "venue": "園區", "wantBy": {}, "when": null, "id": "jidaimura"}, {"address": "北海道登別市登別東町1-22", "area": "登別", "cat": "spot", "createdAt": "2026-10-14T00:00:15.000Z", "done": false, "extra": [{"k": "電話", "v": "0143-83-3800"}, {"k": "交通說明", "v": "JR 登別站步行約 5 分"}], "info": {"fee": "大人 ¥3,000", "hours": "9:00～17:00（最後入園 16:30）", "stay": "約 2～3 小時", "tips": "有維護休園日，出發前先確認"}, "name": "登別尼克斯海洋公園", "note": "以丹麥古堡為造型的水族館，有企鵝遊行、海豚表演和上萬隻沙丁魚的「銀河水槽」。", "tags": ["水族館", "企鵝遊行", "雨雪天 OK"], "transport": ["JR 電車／鐵路", "步行", "租車自駕"], "venue": "園區", "wantBy": {}, "when": null, "id": "nixe"}, {"address": "北海道登別市登別東町4-15-2", "area": "登別", "cat": "food", "createdAt": "2026-10-14T00:00:16.000Z", "done": false, "extra": [{"k": "電話", "v": "0143-84-4577"}, {"k": "交通說明", "v": "JR 登別站步行約 5 分"}], "info": {"branch": "本店（JR 登別站附近）", "budget": "待確認", "closed": "週一（12/28 是週一）", "dish": "海膽丼、海鮮丼", "hours": "11:00～15:00（L.O. 14:30）", "queue": "待確認", "reserve": "待確認"}, "name": "肴 雲丹 まるひら", "note": "創業 80 多年的登別海膽專門加工商「マルヒラ渡邊水產」直營的海鮮丼店。營業資訊是 2025 年公開資料，請出發前再確認。", "tags": ["海膽", "海鮮丼"], "transport": ["步行", "租車自駕"], "venue": "室內", "wantBy": {}, "when": null, "id": "maruhira"}];

/* 09 安裝到手機說明（steps 是 HTML 片段）與清單底下的小字 */
export const INSTALL_INFO = {
  title:"📲 安裝到手機・離線也能看",
  intro:"用 GitHub 網址打開過一次後，之後在日本沒有網路也能開啟整個網站（天氣會顯示上次更新的資料）。",
  steps:["<b>iPhone（Safari）</b>：點下方「分享」按鈕 →「加入主畫面」","<b>Android（Chrome）</b>：點右上角「⋮」→「安裝應用程式」或「加到主畫面」","出發前請每個人都先打開一次，讓手機把網站存起來。"]
};
export const CHECKLIST_NOTE = "勾選狀態記在你這台裝置的瀏覽器裡。";
/* 09 Visit Japan Web 填寫小抄（值已核對，不可更動；欄位名稱照 VJW 畫面抄，保留簡體字）
   fields 每列：[欄位, 中華組, 星宇組]；contact 每列：[欄位, 要填的值, 補充（— 代表沒有）]；steps、tips 是 HTML 片段 */
export const VJW = {
  title:"📝 Visit Japan Web 填寫小抄", badge:"每位旅客都要登記",
  intro:"出發前在 Visit Japan Web 登記入境資料，完成後會拿到入境審查與海關申報用的 QR code，抵達時出示即可。",
  step1:"① 登记入境/返回日本的预定",
  step1Items:["<b>VISA信息</b>：觀光免簽身份，「引用申请VISA时的信息」<b>不用勾選</b>","選擇<b>「不引用，前往登记」</b>"],
  step2:"② 入境預定資料", step2Note:"旅行名称：自行填寫，例如「北海道冬季旅行」",
  groups:[["✈️ 中華組（4 位）","pink",1],["✈️ 星宇組（3 位）","ice",2]],
  fields:[["旅行名称","自行填寫，例如：北海道冬季旅行",null],
    ["抵达日本预定日期","2026/12/25","2026/12/26"],
    ["航空公司","CHINA AIRLINES (CAL)","STARLUX AIRLINES (SJX)"],
    ["航班号（仅限数字）","2130","318"],
    ["出发地","TAIPEI（桃園）","TAICHUNG（台中）"]],
  step3:"③ 在日本的联络处（填第一間住宿：登別 adex inn）",
  contact:[["住宿名稱","ADEX INN","adex inn"],
    ["邮政编码","0590551","059-0551（輸入時通常不加「-」）"],
    ["都道府县","HOKKAIDO","北海道（通常是下拉選單）"],
    ["市区町村","NOBORIBETSU-SHI","登別市"],
    ["町域・番地","NOBORIBETSUONSEN-CHO 76-2","登別温泉町76-2"],
    ["建筑物名","ADEX INN","—"],
    ["电话号码","0143842205","0143-84-2205"]],
  tipsTitle:"小提醒",
  tips:["欄位名稱以你看到的 Visit Japan Web 畫面為準；輸入郵遞區號後，部分欄位可能會自動帶出。","兩組航班不同，記得各自填自己那一組的日期和航班。","完成後把 QR code 截圖存在手機裡，入境時沒有網路也能出示。"]
};
export const CHECKLIST = [
  ["證件","護照（效期足夠）"],["證件","駕駛：護照＋台灣駕照＋日文譯本（正本，內容一致）"],["租車","加入租車公司中文 LINE，留言訂單號碼"],["租車","12/28 還車前在千歲市內加滿 REGULAR，保留收據"],["證件","電子機票：中華 CI2130／CI2131、星宇 JX318／JX319"],
  ["證件","四間住宿訂房確認信"],["證件","旅遊保險"],["證件","Visit Japan Web 填寫（小抄在本頁最上方）"],
  ["行程","確認 12/25 清晨前往桃園機場的交通（05:00 起飛）"],["行程","確認 01/02 星宇 3 位前往機場的交通（16:00 起飛）"],["行程","確認 01/03 中華 4 位前往新千歲機場的交通（10:40 起飛）"],
  ["行程","手稻滑雪已預訂：出發前一天前確認司機資訊 Email"],
  ["行李","託運每人 1 件、23 公斤以內"],["行李","手提每人 1 件、7 公斤以內"],["行李","預留伴手禮空間"],
  ["保暖","發熱衣、羽絨外套"],["保暖","防水防滑雪靴或冰爪"],["保暖","手套、毛帽、圍巾"],["保暖","暖暖包"],
  ["電子","行動電源（隨身，不可託運）"],["電子","充電線、轉接頭"],["電子","網卡／eSIM"],
  ["金錢","日圓現金"],["金錢","信用卡"],["金錢","決定用 08 記帳或「旅行分帳小幫手」"],
  ["其他","常備藥品"],["其他","保濕乳液、護唇膏"],["其他","泡溫泉用小毛巾（毛巾不可下水）"]
];

/* ---------- 🚕 給司機看的日文地址卡（資料皆已核對） ---------- */
export const DRIVER = [
  {id:"h1", zh:"住宿 1・登別 adex inn", ja:"adex inn（アデックスイン）", sub:"旧「滝本イン」・第一滝本館の向かい", zip:"〒059-0551", addr:"北海道登別市登別温泉町76-2", tel:"0143-84-2205"},
  {id:"h2", zh:"住宿 2・APA 札幌薄野站前飯店", ja:"アパホテル〈札幌すすきの駅前〉", sub:"地下鉄「豊水すすきの駅」3番出口すぐ", zip:"〒064-0804", addr:"北海道札幌市中央区南4条西2丁目2-5", tel:"011-511-4111"},
  {id:"h3", zh:"住宿 3・札幌民宿", ja:"第37松井ビル", sub:"中島公園の近く（民泊）", zip:null, addr:"北海道札幌市中央区南12条西8丁目1-24", tel:null},
  {id:"h4", zh:"住宿 4・Vessel Hotel Campana Susukino", ja:"ベッセルホテルカンパーナすすきの", sub:"地下鉄「すすきの駅」4番出口から徒歩約5分", zip:"〒064-0805", addr:"北海道札幌市中央区南5条西6丁目16-1", tel:"011-531-8111"},
  {id:"cts", zh:"新千歲機場 國際線航廈", ja:"新千歳空港 国際線ターミナル", sub:"国際線（出発）", zip:null, addr:"北海道千歳市美々", tel:null},
  {id:"rent", zh:"租車公司 新千歲空港營業所", ja:"ワールドネットレンタカー 新千歳空港営業所", sub:"レンタカー返却", zip:null, addr:"北海道千歳市美々758-199", tel:"0123-40-8887"},
  {id:"teine", zh:"札幌手稻滑雪場", ja:"サッポロテイネ（スキー場）", sub:"", zip:"〒006-0029", addr:"北海道札幌市手稲区手稲本町593-3", tel:"011-682-6000"}
];
export const HOTEL_DRIVER = ["h1","h2","h3","h4"];

export const TRIP_START = new Date(2026,11,25);   /* 2026/12/25，依手機的當地日期計算 */

export const WX_PLACES = [
  {id:"spk", name:"札幌", lat:43.0555, lon:141.3530},
  {id:"nob", name:"登別溫泉", lat:42.4946, lon:141.1438},
  {id:"asa", name:"旭川", lat:43.7708, lon:142.3650},
  {id:"ski", name:"手稻滑雪場", lat:43.0790, lon:141.1880}
];
