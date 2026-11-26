/* 今昔比對元件：拖曳捲簾／並排兩種模式。
   用法：COMPARE.mount(元素, { past:{src,label,cap}, now:{src,label,cap}, ratio:'4/3', start:50 })
   不需外部程式庫；支援滑鼠、觸控與鍵盤（左右方向鍵）。 */
(function(){
'use strict';
const CSS = `
.cmp{position:relative}
.cmp-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap}
.cmp-modes{display:inline-flex;background:#eef1f5;border-radius:99px;padding:3px}
.cmp-modes button{border:0;background:none;border-radius:99px;padding:3px 12px;font:600 13px/1.4 inherit;color:#4a5566;cursor:pointer}
.cmp-modes button[aria-pressed="true"]{background:#173f6b;color:#fff}
.cmp-hint{font-size:12.5px;color:#8a93a3}
.cmp-stage{position:relative;overflow:hidden;border-radius:12px;background:#2b2620;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:ew-resize}
.cmp-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.cmp-stage .cmp-past{clip-path:inset(0 calc(100% - var(--x,50%)) 0 0)}
.cmp-stage .cmp-past.gray{filter:sepia(.15)}
.cmp-line{position:absolute;top:0;bottom:0;left:var(--x,50%);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.cmp-knob{position:absolute;top:50%;left:var(--x,50%);width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;color:#173f6b;font-size:15px;font-weight:700;letter-spacing:-1px;outline:none}
.cmp-knob:focus-visible{box-shadow:0 0 0 3px #3d8fd6,0 2px 10px rgba(0,0,0,.35)}
.cmp-tag{position:absolute;top:10px;padding:2px 10px;border-radius:6px;font:700 12.5px/1.6 inherit;color:#fff;pointer-events:none;max-width:45%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cmp-tag.l{left:10px;background:rgba(124,92,46,.92)}
.cmp-tag.r{right:10px;background:rgba(23,63,107,.92)}
.cmp-side{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cmp-side figure{margin:0;position:relative;border-radius:12px;overflow:hidden;background:#2b2620}
.cmp-side img{width:100%;height:100%;object-fit:cover;display:block}
.cmp-caps{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px;font-size:13px;line-height:1.55;color:#5a6474}
.cmp-caps b{color:#1d2430}
@media (max-width:560px){.cmp-side{grid-template-columns:1fr}.cmp-caps{grid-template-columns:1fr;gap:4px}}
@media (prefers-reduced-motion:reduce){.cmp-stage{scroll-behavior:auto}}
`;
let styled = false;
function style(){ if(styled) return; const s=document.createElement('style'); s.textContent=CSS; document.head.appendChild(s); styled=true; }
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function mount(el, o){
  style();
  const ratio = o.ratio || '4/3';
  let mode = 'slide', x = o.start != null ? o.start : 50;
  el.classList.add('cmp');
  function render(){
    const pastLbl = esc(o.past.label || '昔'), nowLbl = esc(o.now.label || '今');
    el.innerHTML =
      '<div class="cmp-bar"><div class="cmp-modes" role="group" aria-label="比對方式">' +
        '<button type="button" data-m="slide" aria-pressed="'+(mode==='slide')+'">拖曳比對</button>' +
        '<button type="button" data-m="side" aria-pressed="'+(mode==='side')+'">並排</button></div>' +
        '<span class="cmp-hint">'+(mode==='slide'?'左右拖曳中間圓鈕':'左昔右今')+'</span></div>' +
      (mode==='slide'
        ? '<div class="cmp-stage" style="aspect-ratio:'+ratio+';--x:'+x+'%">' +
            '<img class="cmp-now" src="'+esc(o.now.src)+'" alt="'+esc(o.now.alt||o.now.cap||'今')+'"'+(o.now.pos?' style="object-position:'+esc(o.now.pos)+'"':'')+'>' +
            '<img class="cmp-past" src="'+esc(o.past.src)+'" alt="'+esc(o.past.alt||o.past.cap||'昔')+'"'+(o.past.pos?' style="object-position:'+esc(o.past.pos)+'"':'')+'>' +
            '<span class="cmp-tag l">'+pastLbl+'</span><span class="cmp-tag r">'+nowLbl+'</span>' +
            '<span class="cmp-line"></span>' +
            '<span class="cmp-knob" role="slider" tabindex="0" aria-label="今昔比對位置" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(x)+'">◀▶</span>' +
          '</div>'
        : '<div class="cmp-side">' +
            '<figure style="aspect-ratio:'+ratio+'"><img src="'+esc(o.past.src)+'" alt="'+esc(o.past.alt||o.past.cap||'昔')+'"'+(o.past.pos?' style="object-position:'+esc(o.past.pos)+'"':'')+'><span class="cmp-tag l">'+pastLbl+'</span></figure>' +
            '<figure style="aspect-ratio:'+ratio+'"><img src="'+esc(o.now.src)+'" alt="'+esc(o.now.alt||o.now.cap||'今')+'"'+(o.now.pos?' style="object-position:'+esc(o.now.pos)+'"':'')+'><span class="cmp-tag r">'+nowLbl+'</span></figure>' +
          '</div>') +
      ((o.past.cap||o.now.cap)?'<div class="cmp-caps"><div><b>昔</b>　'+esc(o.past.cap||'')+(o.past.credit?'<br>'+esc(o.past.credit):'')+'</div><div><b>今</b>　'+esc(o.now.cap||'')+(o.now.credit?'<br>'+esc(o.now.credit):'')+'</div></div>':'');
    el.querySelectorAll('.cmp-modes button').forEach(b=>b.onclick=()=>{ mode=b.dataset.m; render(); });
    if(mode==='slide') bind();
  }
  function bind(){
    const st=el.querySelector('.cmp-stage'), knob=el.querySelector('.cmp-knob');
    const set=v=>{ x=Math.max(0,Math.min(100,v)); st.style.setProperty('--x',x+'%'); knob.setAttribute('aria-valuenow',Math.round(x)); };
    const at=e=>{ const r=st.getBoundingClientRect(); return (e.clientX-r.left)/r.width*100; };
    let drag=false;
    st.addEventListener('pointerdown',e=>{ drag=true; st.setPointerCapture(e.pointerId); set(at(e)); });
    st.addEventListener('pointermove',e=>{ if(drag) set(at(e)); });
    const up=()=>{ drag=false; };
    st.addEventListener('pointerup',up); st.addEventListener('pointercancel',up);
    knob.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'){ set(x-5); e.preventDefault(); }
      else if(e.key==='ArrowRight'){ set(x+5); e.preventDefault(); }
      else if(e.key==='Home'){ set(0); e.preventDefault(); }
      else if(e.key==='End'){ set(100); e.preventDefault(); }
    });
  }
  render();
  return { destroy(){ el.innerHTML=''; el.classList.remove('cmp'); } };
}
window.COMPARE = { mount };
})();
