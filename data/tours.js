// 瑠公藍飄帶：水圳遊程（概念示範）。價格為示範價格；行程點位座標取自 canals.js、OSM 及 stations.js。
window.TOURS = [
  {
    id: 'south-city', mode: 'walk', half: true, stamp: true, price: 450,
    cover: 'story/photos/s5_wulixue_canal_2026.jpg',
    area: { zh: '臺北市大安區．中正區', en: 'Da\'an & Zhongzheng, Taipei' },
    title: { zh: '城南水路散步：從臺大校門到八號橋', en: 'Lost Canals of South Taipei: From NTU Gate to No. 8 Bridge' },
    sub: { zh: '走一趟藍飄帶第一段，邊聽故事邊蓋三枚限量圖章', en: 'Walk the first Blue Ribbon segment and collect all three limited stamps' },
    tags: [ { zh: '文化路徑', en: 'Heritage route' }, { zh: '親子友善', en: 'Family friendly' } ],
    dur: { zh: '3.5 小時', en: '3.5 hours' }, langs: ['中文', 'English'], group: { zh: '4–15 人', en: '4–15 guests' },
    intro: { zh: '新生南路底下真的是瑠公圳嗎？大安區的百貨公司為什麼蓋在水利會的土地上？這趟散步從一塊有爭議的紀念碑出發，經過市定古蹟的霧裡薛圳明渠，最後走到一座「路名對不上」的橋，把城南的水圳記憶一次串起來。',
             en: 'Is the Liugong Canal really under Xinsheng South Road? Why does a department store stand on irrigation association land? Starting at a disputed memorial stele and ending at a bridge whose name no longer matches its street, this walk links the hidden waterways of south Taipei.' },
    highlights: { zh: ['站在「瑠公圳原址」碑前，聽懂它和霧裡薛圳的身世之爭', '看見 2025 年列為市定古蹟的霧裡薛圳第二支線明渠', '在瑠公公園的水車意象前，認識「大灣」陂塘與水利會土地的故事', '沿途集滿藍飄帶第一段三枚限量圖章'],
                  en: ['Hear the debate behind the "Former Site of Liugong Canal" stele', 'See the Wulixue Canal open channel, designated a city monument in 2025', 'Learn how a pond called "Dawan" became irrigation land beside Liugong Park', 'Collect all three limited-edition Blue Ribbon stamps along the way'] },
    stops: [
      { name: { zh: '霧裡薛圳第二支線明渠（溫州街）', en: 'Wulixue Canal open channel (Wenzhou St)' }, lat: 25.021453, lng: 121.533311, min: 30,
        text: { zh: '臺北盆地最早的水圳之一，僅存的一小段明渠就藏在巷弄裡。導覽員會帶著日治地籍圖，對照九汴頭分水的位置。', en: 'One of the oldest canals in the Taipei Basin survives as a short open channel hidden in an alley. Your guide compares it with a Japanese-era cadastral map.' } },
      { name: { zh: '臺大校門．瑠公圳原址碑（集章第 1 站）', en: 'NTU Main Gate & canal stele (Stamp 1)' }, lat: 25.016900, lng: 121.533810, min: 30,
        text: { zh: '1931 年的古蹟校門旁，立著 1983 年的「瑠公圳原址」碑。這裡流過的究竟是哪一條圳？', en: 'Next to the 1931 gate stands the 1983 stele. Which canal actually flowed here?' } },
      { name: { zh: '臺大瑠公圳水源池', en: 'NTU Liugong Canal Pond' }, lat: 25.016057, lng: 121.539731, min: 25,
        text: { zh: '2003 年前後復育的水池與水道，是校園裡重新流動的大安支線。', en: 'Restored around 2003, this pond and channel bring the Da\'an Branch back to campus.' } },
      { name: { zh: '瑠公公園．大安路與忠孝東路口（集章第 2 站）', en: 'Liugong Park, Da\'an Rd (Stamp 2)' }, lat: 25.041950, lng: 121.546000, min: 30,
        text: { zh: '搭捷運到忠孝復興站。從前的「大灣」陂塘，如今是瑠公綠廊與百貨公司；館外的奠基紀念文仍記著水利會的土地淵源。', en: 'Take the MRT to Zhongxiao Fuxing. The former "Dawan" pond is now a green corridor and a department store, whose foundation plaque still records the irrigation association\'s land.' } },
      { name: { zh: '信義路八號橋（集章第 3 站）', en: 'Xinyi Road No. 8 Bridge (Stamp 3)' }, lat: 25.032162, lng: 121.556707, min: 25,
        text: { zh: '橋在文昌街，卻叫「信義路」八號橋。1954 年完工時，這段路就叫信義路。', en: 'It stands on Wenchang Street but is named after Xinyi Road—the street\'s name when the bridge was built in 1954.' } }
    ],
    includes: { zh: ['專業文史導覽員', '老照片與古地圖對照手冊', '藍飄帶集章指引'], en: ['Licensed heritage guide', 'Archive photo & historic map booklet', 'Blue Ribbon stamp rally guidance'] },
    excludes: { zh: ['捷運車資', '個人餐飲'], en: ['MRT fares', 'Food and drinks'] },
    meet: { name: { zh: '捷運臺電大樓站', en: 'MRT Taipower Building Station' }, note: { zh: '集合出口於行前通知；請於出發前 10 分鐘集合', en: 'Exit confirmed before the tour; please arrive 10 minutes early' }, lat: 25.020419, lng: 121.528486 },
    notes: { zh: ['全程步行約 4 公里，中段搭乘捷運一站', '八號橋周邊目前為建築工地，實際路線以出發當日公告為準', '請穿著好走的鞋，雨天備雨具'], en: ['About 4 km on foot plus one MRT ride', 'The No. 8 Bridge area is a construction site; the route may change on the day', 'Comfortable shoes recommended; bring rain gear'] },
    sources: [ { t: '維基百科：瑠公圳', u: 'https://zh.wikipedia.org/wiki/%E7%91%A0%E5%85%AC%E5%9C%B3' }, { t: '中央社（2026-01-22）', u: 'https://www.cna.com.tw/news/ahel/202601225003.aspx' } ],
    gallery: [
      { src: 'story/photos/s5_wulixue_canal_2026.jpg', cap: { zh: '霧裡薛圳第二支線明渠', en: 'Wulixue Canal open channel' }, credit: '阿道．CC BY-SA 4.0' },
      { src: 'story/photos/s6_liugong_site_stele.jpg', cap: { zh: '瑠公圳原址碑', en: 'Liugong Canal site stele' }, credit: 'Solomon203．CC BY-SA 4.0' },
      { src: 'story/photos/s4_ntu_liugong_pool.jpg', cap: { zh: '臺大瑠公圳水源池', en: 'NTU Liugong Canal Pond' }, credit: 'lienyuan lee．CC BY 3.0' }
    ]
  },
  {
    id: 'founder-trail', mode: 'walk', half: true, stamp: false, price: 600,
    cover: 'story/photos/s3_wooden_flume_1908.jpg',
    area: { zh: '新北市新店區．臺北市文山區', en: 'Xindian & Wenshan' },
    title: { zh: '郭錫瑠的開圳路：碧潭水門到景美梘尾', en: 'The Founder\'s Trail: From Bitan Water Gate to Jingmei' },
    sub: { zh: '沿著瑠公圳幹線，從水頭走到「景美」地名的由來', en: 'Follow the main canal from its intake to the flume that named a district' },
    tags: [ { zh: '文化路徑', en: 'Heritage route' }, { zh: '老街', en: 'Old street' } ],
    dur: { zh: '4 小時', en: '4 hours' }, langs: ['中文', 'English', '日本語'], group: { zh: '4–12 人', en: '4–12 guests' },
    intro: { zh: '兩百五十年前，郭元芬把瑠公圳的取水口移到碧潭。這趟路線從碧潭邊的水門出發，沿著仍在通水的幹線一路往北，走到當年木梘跨越景美溪的「梘尾」，也就是「景美」這個地名的源頭。',
             en: 'In 1773 the canal\'s intake was moved to Bitan. Starting at the old water gate, this walk follows the still-flowing main channel north to "Jian-wei"—the tail of the wooden flume that once carried water over the Jingmei River and gave Jingmei its name.' },
    highlights: { zh: ['碧潭邊的瑠公圳取水口與抽水站', '新店瑠公公園底下，仍在流動的瑠公圳幹線', '景美橋旁 1909 年的景尾街開道碑', '對照 1908 年新舊水橋老照片，找到當年的拍攝角度'],
                  en: ['The canal intake and pump house at Bitan', 'The main channel still flowing beneath Xindian\'s Liugong Park', 'The 1909 Jingwei Street stele by Jingmei Bridge', 'Match 1908 photos of the old and new flumes to today\'s view'] },
    stops: [
      { name: { zh: '碧潭瑠公圳取水口', en: 'Bitan intake' }, lat: 24.958632, lng: 121.536969, min: 40,
        text: { zh: '1934 年的水門照片裡，門楣刻著圳名。戰後改用抽水機，抽水站如今作為紀念設施保留。', en: 'A 1934 photo shows the canal\'s name carved above the gate. The later pump house is preserved as a memorial.' } },
      { name: { zh: '新店監視所', en: 'Xindian monitoring station' }, lat: 24.96187, lng: 121.53854, min: 20,
        text: { zh: '水圳管理人員看守水量與閘門的地方。', en: 'Where canal keepers once watched the flow and the gates.' } },
      { name: { zh: '新店瑠公公園與幹線露明段', en: 'Liugong Park, Xindian' }, lat: 24.96979, lng: 121.54144, min: 40,
        text: { zh: '瑠公圳幹線以暗渠穿過公園底下，附近還有一段露明的水道。', en: 'The main canal runs in a culvert beneath the park, with an open stretch nearby.' } },
      { name: { zh: '景美梘尾．景尾街開道碑', en: 'Jingmei flume site & 1909 stele' }, lat: 24.987863, lng: 121.541083, min: 50,
        text: { zh: '木梘的尾端就是「梘尾」。1908 年木梘改建為水泥水橋，隔年立碑記錄街道開闢的經過。', en: 'The flume\'s tail gave Jingmei its name. The wooden flume was rebuilt in concrete in 1908; a stele recording the new street was erected the following year.' } }
    ],
    includes: { zh: ['專業文史導覽員', '1908《臺灣寫真帖》新舊水橋對照卡', '景美老街小點心'], en: ['Licensed heritage guide', '1908 then-and-now photo cards', 'Snack on Jingmei Old Street'] },
    excludes: { zh: ['交通費', '午餐'], en: ['Transport', 'Lunch'] },
    meet: { name: { zh: '捷運新店站出口', en: 'MRT Xindian Station exit' }, note: { zh: '步行約 5 分鐘至碧潭', en: '5-minute walk to Bitan' }, lat: 24.958067, lng: 121.537631 },
    notes: { zh: ['新店至景美段搭乘公車或捷運接駁', '全程步行約 3 公里'], en: ['Bus or MRT transfer between Xindian and Jingmei', 'About 3 km on foot'] },
    sources: [ { t: '維基百科：瑠公圳', u: 'https://zh.wikipedia.org/wiki/%E7%91%A0%E5%85%AC%E5%9C%B3' }, { t: '維基百科：景美區', u: 'https://zh.wikipedia.org/wiki/%E6%99%AF%E7%BE%8E%E5%8D%80' } ],
    gallery: [
      { src: 'story/photos/s3_wooden_flume_1908.jpg', cap: { zh: '景尾舊木梘（1908）', en: 'The old wooden flume, 1908' }, credit: '《臺灣寫真帖》．公有領域' },
      { src: 'story/photos/s2_liugong_gate_1934.jpg', cap: { zh: '瑠公圳水門（1934）', en: 'Liugong Canal water gate, 1934' }, credit: '《臺北州水利梗概》．公有領域' },
      { src: 'story/photos/s3_jingwei_stele.jpg', cap: { zh: '景尾街開道碑', en: 'Jingwei Street stele' }, credit: '氏子．CC BY-SA 4.0', pos: 'center 30%' }
    ]
  },
  {
    id: 'tunnel-ride', mode: 'bike', half: true, stamp: false, price: 900,
    cover: 'story/photos/s1_shikong_tunnel.jpg',
    area: { zh: '新北市新店區', en: 'Xindian, New Taipei' },
    title: { zh: '石硿與青潭：大坪林圳單車行', en: 'Rock Tunnels & River Weirs: Dapinglin Canal by Bike' },
    sub: { zh: '騎進郭錫瑠鑿穿岩壁的地方，看水從新店溪流進平原', en: 'Ride to the hand-cut tunnel where the canal story began' },
    tags: [ { zh: '單車', en: 'Cycling' }, { zh: '山水', en: 'Riverside' } ],
    dur: { zh: '3 小時', en: '3 hours' }, langs: ['中文', 'English'], group: { zh: '4–10 人', en: '4–10 guests' },
    intro: { zh: '瑠公圳的故事，從一條鑿穿岩壁的隧道開始。沿著新店溪自行車道，騎到青潭堰與大坪林圳的制水門，再走進開天宮下方的引水石硿，看看兩百多年前的人如何用雙手把水引進平原。',
             en: 'The canal story begins with a tunnel cut through rock by hand. Cycle the Xindian River path to Qingtan Weir and the Dapinglin sluice gates, then visit the intake tunnel beneath Kaitian Temple.' },
    highlights: { zh: ['新店溪畔的青潭堰', '大坪林圳第一、第二制水門', '開天宮下方人工開鑿的引水石硿', '河濱自行車道，適合初學者'],
                  en: ['Qingtan Weir on the Xindian River', 'Dapinglin Canal sluice gates', 'The hand-cut intake tunnel below Kaitian Temple', 'Easy riverside bike path'] },
    stops: [
      { name: { zh: '捷運新店站 YouBike 站', en: 'YouBike at MRT Xindian' }, lat: 24.95861, lng: 121.53866, min: 15, text: { zh: '領車、安全說明。', en: 'Pick up bikes and safety briefing.' } },
      { name: { zh: '大坪林圳引水石硿', en: 'Dapinglin intake tunnel' }, lat: 24.952002, lng: 121.538983, min: 40,
        text: { zh: '石硿鑿通後，兩條水圳共用水源，一路成為大坪林圳，一路北上成為瑠公圳。現場是否開放入內以當日公告為準。', en: 'Once the tunnel was through, two canals shared its water. Entry depends on site conditions on the day.' } },
      { name: { zh: '大坪林圳第一、第二制水門', en: 'Sluice gates' }, lat: 24.950745, lng: 121.545409, min: 30,
        text: { zh: '控制進入大坪林圳水量的閘門。', en: 'Gates controlling water into the Dapinglin Canal.' } },
      { name: { zh: '青潭堰', en: 'Qingtan Weir' }, lat: 24.943573, lng: 121.545817, min: 40,
        text: { zh: '新店溪上的攔河堰，大坪林圳取水口就在旁邊。', en: 'A river weir beside the Dapinglin Canal intake.' } }
    ],
    includes: { zh: ['自行車與安全帽租借', '專業導覽員', '保險'], en: ['Bike & helmet rental', 'Licensed guide', 'Insurance'] },
    excludes: { zh: ['個人餐飲'], en: ['Food and drinks'] },
    meet: { name: { zh: '捷運新店站 YouBike 站', en: 'YouBike station at MRT Xindian' }, note: { zh: '自行車於集合時發放', en: 'Bikes are handed out at the meeting point' }, lat: 24.95861, lng: 121.53866 },
    notes: { zh: ['需會騎腳踏車，12 歲以上', '全程約 12 公里，多為平坦河濱道路', '石硿可能因安全因素暫停開放，將改為外觀解說'], en: ['Must be able to ride; age 12+', 'About 12 km, mostly flat', 'The tunnel may be closed for safety; viewing from outside instead'] },
    sources: [ { t: '維基百科：大坪林圳', u: 'https://zh.wikipedia.org/wiki/%E5%A4%A7%E5%9D%AA%E6%9E%97%E5%9C%B3' } ],
    gallery: [
      { src: 'story/photos/s1_shikong_tunnel.jpg', cap: { zh: '引水石硿', en: 'Intake tunnel' }, credit: '林高志．CC BY-SA 4.0' },
      { src: 'story/photos/s1_qingtan_weir_2023.jpg', cap: { zh: '青潭堰', en: 'Qingtan Weir' }, credit: 'Taiwankengo．CC BY-SA 4.0' },
      { src: 'story/photos/s2_bitan_xindian_river_c1930.jpg', cap: { zh: '碧潭一帶的新店溪（約 1930）', en: 'Xindian River near Bitan, c. 1930' }, credit: '中央研究院．公眾領域' }
    ]
  },
  {
    id: 'ntu-photo-walk', mode: 'walk', half: true, stamp: false, price: 800,
    cover: 'story/photos/s4_ntu_liugong_pool.jpg',
    area: { zh: '國立臺灣大學', en: 'National Taiwan University' },
    title: { zh: 'Then & Now：臺大校園瑠公圳老照片散步', en: 'Then & Now: A Canal Photo Walk on the NTU Campus' },
    sub: { zh: '為國際旅客設計的英語導覽，帶著老照片走校園水路', en: 'An English-led walk with archive photos along the campus waterways' },
    tags: [ { zh: '外語導覽', en: 'English guided' }, { zh: '老照片', en: 'Archive photos' } ],
    dur: { zh: '2 小時', en: '2 hours' }, langs: ['English', '日本語', '中文'], group: { zh: '2–12 人', en: '2–12 guests' },
    intro: { zh: '專為國際旅客設計的輕鬆散步。從 1931 年的古蹟校門出發，走過重現的瑠公圳水道與水源池，用平板上的老照片與航照，看見校園七十年前還是一片稻田與水路的樣子。',
             en: 'An easy walk designed for international visitors. From the 1931 main gate to the restored canal channel and pond, your guide uses archive photos and 1940s aerial images on a tablet to show the campus when it was still rice fields and waterways.' },
    highlights: { zh: ['1931 年古蹟校門與瑠公圳原址碑', '醉月湖南側的瑠公圳原址復舊水道', '臺大瑠公圳水源池與蟾蜍山景觀', '平板對照 1945 年航照與今日校園'],
                  en: ['The 1931 main gate and the canal stele', 'The restored channel south of Drunken Moon Lake', 'The Liugong Canal Pond with views of Toad Mountain', 'Compare 1945 aerial photos with today\'s campus on a tablet'] },
    stops: [
      { name: { zh: '臺大校門．瑠公圳原址碑', en: 'Main Gate & canal stele' }, lat: 25.016900, lng: 121.533810, min: 25,
        text: { zh: '為什麼這塊碑的名字有爭議？從這裡開始認識臺北的水圳。', en: 'Why is this stele\'s name disputed? An introduction to Taipei\'s canals.' } },
      { name: { zh: '醉月湖南側原址復舊水道', en: 'Restored channel by Drunken Moon Lake' }, lat: 25.01906, lng: 121.53754, min: 30,
        text: { zh: '醉月湖原是兩條支線之間的農用埤塘，南側的水道依原址復舊。', en: 'The lake was once a farm pond between two branch canals; the channel to its south follows the original route.' } },
      { name: { zh: '臺大瑠公圳水源池', en: 'Liugong Canal Pond' }, lat: 25.016057, lng: 121.539731, min: 35,
        text: { zh: '水源池旁的解說牌與農場景觀，是校園裡最像「從前」的角落。', en: 'Next to the farm fields, the pond is the campus corner that looks most like the past.' } }
    ],
    includes: { zh: ['英語或日語導覽員', '平板老照片對照', '瑠公圳明信片一張'], en: ['English or Japanese guide', 'Tablet with archive photos', 'Liugong Canal postcard'] },
    excludes: { zh: ['交通費', '個人餐飲'], en: ['Transport', 'Food and drinks'] },
    meet: { name: { zh: '臺大校門口（羅斯福路四段 1 號）', en: 'NTU Main Gate, No. 1 Sec. 4 Roosevelt Rd' }, note: { zh: '捷運公館站 3 號出口步行約 3 分鐘', en: '3-minute walk from MRT Gongguan Exit 3' }, lat: 25.016900, lng: 121.533810 },
    notes: { zh: ['全程約 2 公里，平坦好走', '校園內請遵守臺大校規'], en: ['About 2 km, flat and easy', 'Please follow campus rules'] },
    sources: [ { t: 'NTU History Gallery', u: 'https://historygallery.ntu.edu.tw/' }, { t: 'Taipei Times (2025-03-10)', u: 'https://www.taipeitimes.com/News/lang/archives/2025/03/10/2003833143' } ],
    gallery: [
      { src: 'story/photos/s4_ntu_liugong_pool.jpg', cap: { zh: '臺大瑠公圳水源池', en: 'NTU Liugong Canal Pond' }, credit: 'lienyuan lee．CC BY 3.0' },
      { src: 'story/photos/s6_liugong_site_stele.jpg', cap: { zh: '瑠公圳原址碑', en: 'Canal site stele' }, credit: 'Solomon203．CC BY-SA 4.0' },
      { src: 'story/photos/s4_taihoku_waterworks_1911.jpg', cap: { zh: '公館的臺北水道水源地（1911，自來水設施）', en: 'Taihoku waterworks in Gongguan, 1911 (water supply, not irrigation)' }, credit: '葛西虎次郎．公有領域' }
    ]
  }
];
