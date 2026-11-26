/* 瑠公藍飄帶：共用頁首、頁尾、小工具 */
(function(){
'use strict';
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#173f6b"/><path d="M5 25c6-8 11 3 17-4s10-8 13-5" stroke="#7cc0f5" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M5 31c6-6 11 2 17-3s10-6 13-4" stroke="#3d8fd6" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/></svg>';
const PAGES = [['index.html','首頁'],['story/index.html','老照片故事'],['compare.html','今昔對照'],['tours.html','水圳遊程'],['stamps.html','藍飄帶集章'],['howto.html','玩法說明'],['map.html','水系圖']];
const root = document.body.dataset.root || '';
const here = document.body.dataset.page || '';
const top = document.getElementById('site-top');
if (top) {
  top.outerHTML = '<div class="demo-bar"><b>概念示範版</b>　集章兌換與遊程預訂尚未正式開放，內容僅供展示與討論</div>' +
    '<header class="top"><div class="wrap"><a class="brand" href="' + root + 'index.html">' + LOGO + '<span><b>瑠公藍飄帶</b><small>農業部農田水利署瑠公管理處</small></span></a>' +
    '<nav class="nav" aria-label="主選單">' + PAGES.map(([h, t]) => '<a href="' + root + h + '"' + (h === here ? ' class="on" aria-current="page"' : '') + '>' + t + '</a>').join('') + '</nav></div></header>';
  const on = document.querySelector('.nav a.on'); if (on && on.scrollIntoView) on.scrollIntoView({block:'nearest', inline:'center'});
}
const foot = document.getElementById('site-foot');
if (foot) {
  foot.outerHTML = '<footer class="foot"><div class="wrap"><div class="row"><div><b>瑠公藍飄帶</b><div>大臺北僅存的水圳記憶．文化路徑</div><div>主辦：農業部農田水利署瑠公管理處（示範）</div></div>' +
    '<div>' + PAGES.map(([h, t]) => '<a href="' + root + h + '">' + t + '</a>').join('　') + '</div></div>' +
    '<div class="credits">' + (document.body.dataset.credits || '') + '底圖：內政部國土測繪中心。古地圖：中央研究院人社中心 GIS 專題中心、臺北市政府都市發展局。照片與文字來源見各頁標註。本網站為概念示範版。</div></div></footer>';
}
window.SITE = {
  logo: LOGO,
  toast(msg){ let t=document.querySelector('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t);} t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),2400); },
  store:{ get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v);}catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true;}catch(e){ return false; } } },
  esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  sv(lat,lng){ return 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+(+lat).toFixed(6)+','+(+lng).toFixed(6); },
  nav(lat,lng){ return 'https://www.google.com/maps/dir/?api=1&destination='+(+lat).toFixed(6)+','+(+lng).toFixed(6)+'&travelmode=walking'; },
  dist(a,b){ const R=6371000, r=x=>x*Math.PI/180; const dl=r(b[0]-a[0]), dn=r(b[1]-a[1]); const h=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dn/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
};
})();
