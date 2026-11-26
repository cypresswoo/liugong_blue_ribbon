// 今昔對照資料。路徑相對於網站根目錄；故事頁使用時會自動加上 ../
// 地標五、地標六照片取自《循圳尋城》瑠公圳歷史網站（含照片完整版），提供者與授權待確認，正式公開前須補齊。
(function(){
const XK = '照片來源：《循圳尋城》網站（提供者與授權待確認）';
window.COMPARES = [
  {
    id: 'lm05', code: '地標五', title: '瑠公圳源頭：碧潭牌樓與引水石硿',
    place: '新北市新店區．碧潭與開天宮下方', lat: 24.952002, lng: 121.538983,
    text: '碧潭邊的瑠公圳取水口，過去立著一座寫著「瑠公圳」的大牌樓，後來因興建國道 3 號而拆除。往上游不遠的開天宮下方，就是人工鑿穿岩壁的引水石硿，岩壁上至今看得到開鑿痕跡。',
    ratio: '16/10',
    past: { src: 'story/photos/xk_bitan_arch_past.jpg', label: '昔．碧潭瑠公圳牌樓', cap: '兩個孩子在「瑠公圳」牌樓前留影，牌樓後已拆除（拍攝年代待確認）', credit: XK, pos: 'center 40%' },
    now: { src: 'story/photos/xk_shikong_tunnel_now.jpg', label: '今．引水石硿', cap: '開天宮下方的引水石硿內部', credit: XK }
  },
  {
    id: 'bitan-gate', code: '碧潭', title: '碧潭取水口：水門與抽水站',
    place: '新北市新店區．瑠公圳取水口', lat: 24.958632, lng: 121.536969,
    text: '1934 年的水門有厚實的水泥翼牆，門楣刻著圳名。戰後新店溪水位下降，取水口改用抽水機引水，抽水站如今作為紀念設施保留。兩張照片不是同一角度，可對照取水方式的改變。',
    ratio: '16/10',
    past: { src: 'story/photos/s2_liugong_gate_1934.jpg', label: '昔．1934 水門', cap: '刻有「瑠公圳」字樣的水門，推定為碧潭取水口', credit: '《臺北州水利梗概》，1934．公有領域' },
    now: { src: 'story/photos/s2_intake_pumphouse_2006.jpg', label: '今．2006 抽水站', cap: '碧潭邊的取水口抽水站，後方為國道 3 號碧潭橋', credit: 'Winertai．CC BY-SA 3.0' }
  },
  {
    id: 'jingmei', code: '景美', title: '景美梘尾：舊木梘與新水橋',
    place: '臺北市文山區．瑠公圳跨越景美溪處', lat: 24.987863, lng: 121.541083,
    text: '1908 年，跨越景美溪的木梘改建為水泥水橋。同一本《臺灣寫真帖》把新舊兩座水橋的照片並排刊出，是少數能看見改建前後的影像。「景美」的地名，就來自木梘的尾端「梘尾」。',
    ratio: '16/9',
    past: { src: 'story/photos/s3_wooden_flume_1908.jpg', label: '舊．木梘', cap: '橫越景美溪的舊木梘，後方是景尾街屋舍', credit: '《臺灣寫真帖》，1908．公有領域', pos: 'center 60%' },
    now: { src: 'story/photos/s3_concrete_flume_1908.jpg', label: '新．水泥水橋', cap: '同年施工中的水泥水橋，取代了舊木梘', credit: '《臺灣寫真帖》，1908．公有領域' }
  },
  {
    id: 'lm06', code: '地標六', title: '臺大：圳路水門與今日校門',
    place: '臺北市大安區．國立臺灣大學', lat: 25.016900, lng: 121.533810,
    text: '老照片裡，一群年輕人坐在圳路的水門上合影，四周是開闊的田地。臺大校地在日治時期曾有多條支線流過，校內至今仍保留重現的瑠公圳水源池。今日校門旁立著「瑠公圳原址」碑，也是藍飄帶集章的第一站。',
    ratio: '4/3',
    past: { src: 'story/photos/xk_ntu_sluice_past.jpg', label: '昔．圳路水門合影', cap: '坐在圳路水門上的合影（拍攝地點與年代待確認）', credit: XK },
    now: { src: 'story/photos/xk_ntu_gate_now.jpg', label: '今．臺大校門', cap: '1931 年建造的臺大校門，市定古蹟', credit: XK }
  }
];
})();
