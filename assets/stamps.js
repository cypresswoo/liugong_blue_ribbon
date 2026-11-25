/* 藍飄帶圖章：以 SVG 繪製，模擬印泥質感 */
(function(){
'use strict';
const MOTIF = {
  // 椰林與水路（臺大）
  palm: '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M-14 8 C-13 -2 -12 -10 -11 -18"/><path d="M-11 -18 c-6 -2 -11 0 -14 4 M-11 -18 c5 -4 11 -4 15 -1 M-11 -18 c-2 -6 -7 -9 -12 -9 M-11 -18 c3 -6 8 -8 13 -7"/>' +
    '<path d="M6 8 C7 0 8 -6 9 -12"/><path d="M9 -12 c-5 -2 -9 0 -11 3 M9 -12 c4 -3 9 -3 12 0 M9 -12 c-1 -5 -5 -7 -9 -7 M9 -12 c3 -5 7 -6 10 -5"/>' +
    '<path d="M-24 14 q6 -4 12 0 t12 0 t12 0 t12 0"/><path d="M-24 21 q6 -4 12 0 t12 0 t12 0 t12 0"/></g>',
  // 水車（瑠公公園）
  wheel: '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
    '<circle cx="0" cy="-4" r="15"/><circle cx="0" cy="-4" r="3.2" fill="currentColor"/>' +
    '<path d="M0 -19 V11 M-15 -4 H15 M-10.6 -14.6 L10.6 6.6 M10.6 -14.6 L-10.6 6.6"/>' +
    '<path d="M-3 -21 h6 M-3 13 h6 M-17 -7 v6 M17 -7 v6"/>' +
    '<path d="M-24 17 q6 -4 12 0 t12 0 t12 0 t12 0"/></g>',
  // 磚砌明渠一小截（文昌街）
  brick: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M-26 -16 H-13 V13 H13 V-16 H26" stroke-width="2.6"/>' +
    '<path d="M-26 -8 H-13 M-26 0 H-13 M-26 8 H-13 M13 -8 H26 M13 0 H26 M13 8 H26" stroke-width="1.5"/>' +
    '<path d="M-20 -16 V-8 M-23 -8 V0 M-18 -8 V0 M-20 0 V8 M-23 8 V13 M-17 8 V13 M20 -16 V-8 M23 -8 V0 M18 -8 V0 M20 0 V8 M23 8 V13 M17 8 V13" stroke-width="1.3"/>' +
    '<path d="M-10 0 q2.5 -2.2 5 0 t5 0 t5 0 t5 0" stroke-width="2"/><path d="M-10 6 q2.5 -2.2 5 0 t5 0 t5 0 t5 0" stroke-width="2"/></g>',
  // 橋與橋名柱（八號橋）
  bridge: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M-27 -2 H27" stroke-width="2.8"/><path d="M-27 3 H27" stroke-width="1.6"/>' +
    '<path d="M-20 -2 V-20 H-13 V-2 M13 -2 V-20 H20 V-2" stroke-width="2.2"/><path d="M-20 -14 H-13 M13 -14 H20" stroke-width="1.2"/>' +
    '<path d="M-9 -8 H9" stroke-width="1.4" stroke-dasharray="2 2.5"/>' +
    '<path d="M-22 3 V9 M22 3 V9" stroke-width="2"/>' +
    '<path d="M-24 13 q6 -4 12 0 t12 0 t12 0 t12 0" stroke-width="2"/><path d="M-18 19 q6 -4 12 0 t12 0 t12 0" stroke-width="1.7"/></g>',
  // 完成章
  ribbon: '<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">' +
    '<path d="M-24 2 c8 -12 16 6 24 -4 s16 -10 24 -2"/><path d="M-24 12 c8 -10 16 6 24 -3 s16 -8 24 -2" stroke-width="1.8"/>' +
    '<path d="M0 -24 l3 6 6.6 1 -4.8 4.6 1.2 6.6 -6 -3.2 -6 3.2 1.2 -6.6 -4.8 -4.6 6.6 -1z" stroke-width="1.8"/></g>'
};
let uid = 0;
function stampSVG(st, o){
  o = o || {};
  const id = 'st' + (++uid);
  const color = o.color || st.ink || '#1f4f8f';
  const top = o.top || '瑠公藍飄帶．' + (st.seg || '第一段');
  const bottom = o.bottom || (o.serial ? 'No. ' + String(o.serial).padStart(3, '0') + ' ／ ' + (st.limit || 300) : (st.en || ''));
  const label = st.short || st.name;
  return '<svg class="stamp-svg" viewBox="-60 -60 120 120" role="img" aria-label="' + label + ' 圖章" style="color:' + color + '">' +
    '<defs>' +
      '<path id="' + id + 't" d="M-40 0 A40 40 0 0 1 40 0"/>' +
      '<path id="' + id + 'b" d="M-41 0 A41 41 0 0 0 41 0"/>' +
      '<filter id="' + id + 'f" x="-10%" y="-10%" width="120%" height="120%">' +
        '<feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="' + (st.seed || 3) + '" result="n"/>' +
        '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.62" result="m"/>' +
        '<feComposite in="SourceGraphic" in2="m" operator="in" result="ink"/>' +
        '<feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="1" seed="' + ((st.seed || 3) + 7) + '" result="w"/>' +
        '<feDisplacementMap in="ink" in2="w" scale="1.6"/>' +
      '</filter>' +
    '</defs>' +
    '<g filter="url(#' + id + 'f)" transform="rotate(' + (o.rot != null ? o.rot : (st.rot || -6)) + ')">' +
      '<circle r="55" fill="none" stroke="currentColor" stroke-width="4"/>' +
      '<circle r="49" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
      '<circle r="35" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 3"/>' +
      '<text font-family="Noto Serif TC,Songti TC,serif" font-weight="700" font-size="10.5" fill="currentColor" letter-spacing="1.4"><textPath href="#' + id + 't" startOffset="50%" text-anchor="middle">' + top + '</textPath></text>' +
      '<text font-family="Noto Serif TC,Songti TC,serif" font-weight="700" font-size="8.6" fill="currentColor" letter-spacing="1"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">' + bottom + '</textPath></text>' +
      '<g transform="translate(0,-6) scale(.95)">' + (MOTIF[st.motif] || MOTIF.ribbon) + '</g>' +
      '<text y="26" text-anchor="middle" font-family="Noto Serif TC,Songti TC,serif" font-weight="700" font-size="10.5" fill="currentColor" letter-spacing="1">' + label + '</text>' +
      '<circle cx="-46" cy="0" r="2" fill="currentColor"/><circle cx="46" cy="0" r="2" fill="currentColor"/>' +
    '</g></svg>';
}
window.STAMP = { svg: stampSVG, motifs: Object.keys(MOTIF) };
})();
