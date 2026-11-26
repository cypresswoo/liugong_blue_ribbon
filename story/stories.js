// 瑠公圳老照片故事：六章。文案依 notes.md 整理改寫；照片授權見 photos.json。
window.STORY = {
  titleHtml: '一條藍飄帶<br>穿過臺北盆地',
  lead: '從新店溪畔的岩壁隧道，到新生南路底下的排水溝。六張老照片，帶你飛越兩百多年的水路。',
  hero: { file: 'photos/s2_liugong_gate_1934.jpg', credit: '瑠公圳水門，1934．《臺北州水利梗概》（公有領域）' },
  chapters: [
    {
      id: 'shikong', short: '石硿', title: '鑿穿岩壁的石硿',
      place: '新店．大坪林圳引水石硿', era: '清乾隆年間',
      center: [121.5405, 24.9512], zoom: 15.6, pitch: 62, bearing: -35, pin: [121.538983, 24.952002],
      overlay: { id: 'JM20K_1904', opacity: 0.7 },
      canals: ['大坪林圳 幹線', '大坪林圳 東幹線', '大坪林圳 西幹線', '大坪林圳 引水石硐', '大坪林圳 大坪林隧道'],
      photos: [
        { file: 'photos/s1_shikong_tunnel.jpg', caption: '新店開天宮下方的引水石硿，岩壁上仍可見人工開鑿的痕跡（現況）', credit: '林高志．Wikimedia Commons', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:%E7%91%A0%E5%85%AC%E5%9C%B3%E5%BC%95%E6%B0%B4%E7%9F%B3%E7%A1%BF112805.jpg', year: '現況' },
        { file: 'photos/xk_shikong_tunnel_now.jpg', caption: '引水石硿內部，燈光照出岩壁上的鑿痕', credit: '《循圳尋城》網站（提供者與授權待確認）', year: '現況' },
        { file: 'photos/s1_qingtan_weir_2023.jpg', caption: '新店溪青潭堰，大坪林圳的取水口在其北側（2023）', credit: 'Taiwankengo．Wikimedia Commons', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:2023_Qingtan_Weir_J1.jpg', year: '2023' }
      ],
      text: [
        '郭錫瑠原本在今天信義、松山一帶耕作，苦於水源不足，於是沿新店溪往上游找水。乾隆初年，他集資從青潭溪口開圳，最難的一段是要靠人力鑿穿岩壁，打出引水隧道「石硿」。',
        '工程進度一拖十多年。乾隆十八年（1753），郭錫瑠與大坪林五庄的墾首合作，石硿鑿通後兩方共用水源：一路成為灌溉新店平地的大坪林圳，另一路北上，就是後來的瑠公圳。',
        '開工與鑿通的年份，文獻有幾種不同說法，仍待考證。'
      ],
      sources: [ { t: '維基百科：大坪林圳', u: 'https://zh.wikipedia.org/wiki/%E5%A4%A7%E5%9D%AA%E6%9E%97%E5%9C%B3' }, { t: '維基百科：郭錫瑠', u: 'https://zh.wikipedia.org/wiki/%E9%83%AD%E9%8C%AB%E7%91%A0' } ]
    },
    {
      id: 'bitan', short: '碧潭取水口', title: '碧潭邊的水門', compareId: 'lm05',
      place: '新店．瑠公圳取水口', era: '1773 年遷至碧潭',
      center: [121.5378, 24.9598], zoom: 16, pitch: 58, bearing: 18, pin: [121.536969, 24.958632],
      overlay: { id: 'liugong_1939', opacity: 0.75 },
      canals: ['瑠公圳幹線', '瑠公圳幹線 原始路線', '瑠公圳取水口'],
      photos: [
        { file: 'photos/s2_liugong_gate_1934.jpg', caption: '刻有「瑠公圳」字樣的水門，推定為碧潭取水口（1934）', credit: '《臺北州水利梗概》，臺北州，1934', license: '公有領域', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Liugongjun.jpg', source: 'https://commons.wikimedia.org/wiki/File:Liugongjun.jpg', year: '1934', anim: { y: 0.735, h: 0.265, amp: 1.1, dur: 4200 } },
        { file: 'photos/s2_bitan_xindian_river_c1930.jpg', caption: '碧潭一帶的新店溪，有人撐著竹筏（約 1920–30 年代）', credit: '典藏：中央研究院．開放博物館', license: '公眾領域標章', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', source: 'https://openmuseum.tw/muse/digi_object/89094e207f9606efc4bd9eff1d79e270', year: '約1930' },
        { file: 'photos/s2_intake_pumphouse_2006.jpg', caption: '碧潭邊的瑠公圳取水口抽水站，後方為國道 3 號碧潭橋（2006）', credit: 'Winertai．Wikimedia Commons', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:PICT0488.JPG', year: '2006' }
      ],
      text: [
        '郭錫瑠在乾隆三十年（1765）過世，兒子郭元芬接手整修。乾隆三十八年（1773），郭元芬把取水口移到碧潭，從此瑠公圳有了自己的水頭。',
        '日治時期，瑠公圳被列為公共埤圳，1907 年起由瑠公水利組合管理。照片裡的水門有厚實的水泥翼牆，門楣刻著圳名。',
        '戰後新店溪水位下降，取水口改用抽水機引水。抽水站如今已停用，作為紀念設施保留在碧潭邊。'
      ],
      sources: [ { t: '維基百科：瑠公圳', u: 'https://zh.wikipedia.org/wiki/%E7%91%A0%E5%85%AC%E5%9C%B3' }, { t: 'Commons：Liugongjun.jpg', u: 'https://commons.wikimedia.org/wiki/File:Liugongjun.jpg' } ]
    },
    {
      id: 'jingmei', short: '景美梘尾', title: '木梘的尾巴，叫做景美', compareId: 'jingmei',
      place: '景美．瑠公圳跨越景美溪處', era: '1908 年改建水泥水橋',
      center: [121.5411, 24.9886], zoom: 16.4, pitch: 56, bearing: -15, pin: [121.541083, 24.987863],
      overlay: { id: 'JM20K_1921', opacity: 0.72 },
      canals: ['瑠公圳幹線', '景美溪「梘」', '霧裡薛圳 景美段'],
      photos: [
        { file: 'photos/s3_wooden_flume_1908.jpg', caption: '橫越景美溪的舊木梘，後方是景尾街的屋舍（1908）', credit: '《臺灣寫真帖》，臺灣總督府，1908．日本國立國會圖書館', license: '公有領域', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', source: 'https://dl.ndl.go.jp/pid/992907/1/34', year: '1908', pos: 'center 60%' },
        { file: 'photos/s3_concrete_flume_1908.jpg', caption: '同年施工中的水泥水橋，取代了舊木梘（1908）', credit: '《臺灣寫真帖》，臺灣總督府，1908．日本國立國會圖書館', license: '公有領域', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', source: 'https://dl.ndl.go.jp/pid/992907/1/34', year: '1908' },
        { file: 'photos/s3_jingwei_stele.jpg', caption: '景尾街開道碑，立於 1909 年，就在景美橋旁（現況）', credit: '氏子．Wikimedia Commons', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:%E6%99%AF%E5%B0%BE%E9%96%8B%E9%81%93%E7%A2%91.jpg', year: '現況', pos: 'center 30%' }
      ],
      text: [
        '瑠公圳要進入臺北平原，得先跨過景美溪。郭錫瑠架起木製的水槽「梘」，讓圳水凌空過溪。木梘一度被居民當成橋來走，踩壞了；後來改成尖底，人就走不上去了。',
        '「景美」這個地名，就來自「梘尾」，也就是大木梘的尾端，後來寫成同音的「景尾」，1950 年才改成「景美」。臺語至今仍唸作「景尾」。',
        '1908 年，木梘改建為水泥水橋。同一本寫真帖裡，新舊兩座水橋的照片並排刊出，是難得的對照。'
      ],
      sources: [ { t: '維基百科：景美區', u: 'https://zh.wikipedia.org/wiki/%E6%99%AF%E7%BE%8E%E5%8D%80' }, { t: '《臺灣寫真帖》（1908）', u: 'https://dl.ndl.go.jp/pid/992907/1/34' } ]
    },
    {
      id: 'gongguan', short: '公館臺大', title: '校園裡重現的水路', compareId: 'lm06',
      place: '公館．臺大瑠公圳水源池', era: '2003 年復育',
      center: [121.5378, 25.0178], zoom: 15.7, pitch: 55, bearing: 12, pin: [121.539731, 25.016057],
      overlay: { id: 'liugong_1957', opacity: 0.72 },
      canals: ['第一幹線', '第二幹線', '大安支線', '大安支線 改線', '大安支線 原始路線', '第一霧裡薛支線'],
      photos: [
        { file: 'photos/s4_ntu_liugong_pool.jpg', caption: '臺大校園內的瑠公圳水源池，後方為綜合體育館（2016）', credit: 'lienyuan lee．Wikimedia Commons', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Liugongjun_Pool_and_Gymnasium_20160316.jpg', year: '2016' },
        { file: 'photos/s4_taihoku_waterworks_1911.jpg', caption: '同在公館取用新店溪水的臺北水道水源地（1911）。這是自來水設施，不屬於灌溉水圳', credit: '葛西虎次郎《台湾風景写真帖》，1911．Wikimedia Commons', license: '公有領域', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Taihoku_water_source_Meiji_era.jpg', source: 'https://commons.wikimedia.org/wiki/File:Taihoku_water_source_Meiji_era.jpg', year: '1911' }
      ],
      text: [
        '瑠公圳幹線從景美沿著今天的羅斯福路北上，到了公館一分為二：第一幹線往東繞過蟾蜍山，流向六張犁、松山；原本霧裡薛圳的後段，則成了往北的第二幹線。',
        '臺大校內原有大安支線等水路流過，後來陸續填平。2001 年臺大通過瑠公圳復育計畫，2003 年前後完成農場旁的水源池，讓水路重新回到校園。'
      ],
      sources: [ { t: '維基百科：瑠公圳', u: 'https://zh.wikipedia.org/wiki/%E7%91%A0%E5%85%AC%E5%9C%B3' }, { t: 'Taipei Times（2025-03-10）', u: 'https://www.taipeitimes.com/News/lang/archives/2025/03/10/2003833143' } ]
    },
    {
      id: 'jiubiantou', short: '九汴頭', title: '九汴頭與霧裡薛圳',
      place: '溫州街．霧裡薛圳第二支線明渠', era: '2025 年列市定古蹟',
      center: [121.5338, 25.0212], zoom: 16.8, pitch: 50, bearing: -20, pin: [121.533519, 25.020992],
      overlay: { id: 'TPE_all', opacity: 0.7 },
      canals: ['九汴頭', '第一霧裡薛支線', '第二霧裡薛支線', '第三霧裡薛支線', '第二幹線'],
      photos: [
        { file: 'photos/s5_wulixue_canal_2026.jpg', caption: '溫州街一帶殘存的霧裡薛圳第二支線明渠（現況）', credit: '阿道．Wikimedia Commons', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Wulixue_Canel_02_20261020.jpg', year: '現況' }
      ],
      text: [
        '霧裡薛圳比瑠公圳更早開鑿，水源取自當時稱為霧裡薛溪的景美溪，是臺北盆地內有紀錄最早的水圳之一，灌溉範圍一路延伸到古亭、艋舺。',
        '圳水流到溫州街附近的「九汴頭」，在這裡分成數條支流。「汴」是分水的設施。1907 年霧裡薛圳併入瑠公水利組合，公館以北的後段成了瑠公圳的第二幹線。',
        '溫州街巷弄裡還留著一小段沒有加蓋的明渠，2025 年經臺北市列為市定古蹟。'
      ],
      sources: [ { t: '維基百科：霧裡薛圳', u: 'https://zh.wikipedia.org/wiki/%E9%9C%A7%E8%A3%A1%E8%96%9B%E5%9C%B3' }, { t: '公視新聞網', u: 'https://news.pts.org.tw/article/753050' } ]
    },
    {
      id: 'horikawa', short: '新生南路', title: '被誤認的瑠公圳',
      place: '新生南路．堀川（特一號排水）', era: '1972 年加蓋',
      center: [121.5334, 25.0245], zoom: 15.3, pitch: 55, bearing: -5, pin: [121.533600, 25.016950],
      overlay: { id: 'Image_1956', opacity: 0.8 },
      canals: ['堀川 (特一號排水)', '堀川 (特一號排水) 原始路線'],
      photos: [
        { file: 'photos/s6_liugong_site_stele.jpg', caption: '1983 年立於新生南路臺大側人行道的「瑠公圳原址」碑（現況）', credit: 'Solomon203．Wikimedia Commons', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Former_Site_of_Liugongjun_memorial_stele_20161211a.jpg', year: '現況' }
      ],
      text: [
        '很多臺北人以為新生南路底下就是瑠公圳。其實那是日治時期為都市排水開闢的「特一號排水」，日本人稱為「堀川」，戰後俗稱新生大排，1972 年改為箱涵並加蓋。',
        '1983 年，市府在臺大校門旁立了「瑠公圳原址」碑。學者比對古地圖後指出，這裡流過的其實是霧裡薛圳。今天我們口中的「瑠公圳」，其實混合了瑠公圳、霧裡薛圳、大坪林圳和都市排水溝的記憶。',
        '這塊碑，就是藍飄帶集章的第一站。'
      ],
      sources: [ { t: '維基百科：瑠公圳（誤用）', u: 'https://zh.wikipedia.org/wiki/%E7%91%A0%E5%85%AC%E5%9C%B3' }, { t: 'Taipei Times（2025-03-10）', u: 'https://www.taipeitimes.com/News/lang/archives/2025/03/10/2003833143' } ]
    }
  ]
};
