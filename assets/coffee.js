/* Donation button for every page of the site.
   Adds a "Donate" button at the top right (or inside the element named by data-mount on the script tag)
   that opens three coffee sizes. All of them go to the Buy Me a Coffee page below.
   To change the link, sizes or prices, edit URL and SIZES. */
(function () {
  'use strict';
  if (window.__coffeeDonate) return; window.__coffeeDonate = true;
  var URL = 'https://buymeacoffee.com/semion.gengrinovich';
  var script = document.currentScript;
  var mountSel = script && script.getAttribute('data-mount');

  // Three drawings. p is a prefix that keeps gradient ids unique when a drawing is used more than once.
  function cappuccino(p, h) {
    return '<svg width="' + Math.round(h * 1.15) + '" height="' + h + '" viewBox="0 0 92 80" aria-hidden="true">' +
      '<defs><linearGradient id="' + p + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e4d5bf"/></linearGradient>' +
      '<radialGradient id="' + p + 'f" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#f6e3c4"/><stop offset=".6" stop-color="#c98f52"/><stop offset="1" stop-color="#7a4a22"/></radialGradient></defs>' +
      '<g fill="none" stroke="#c9a77c" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M33 4c-5 5 5 8 0 14"/><path d="M45 2c-5 5 5 9 0 15"/><path d="M57 4c-5 5 5 8 0 14"/></g>' +
      '<ellipse cx="44" cy="71" rx="38" ry="7" fill="#d9c7ad"/><ellipse cx="44" cy="69.5" rx="38" ry="6.5" fill="#f4eadb"/>' +
      '<path d="M70 36h7a10 10 0 0 1 0 20h-9" fill="none" stroke="url(#' + p + 'c)" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M14 30h60c0 22-10 38-30 38S14 52 14 30z" fill="url(#' + p + 'c)" stroke="#cdb898" stroke-width="1.2"/>' +
      '<ellipse cx="44" cy="30" rx="30" ry="8.5" fill="#fbf3e6" stroke="#cdb898" stroke-width="1.2"/><ellipse cx="44" cy="30.5" rx="26.5" ry="6.6" fill="url(#' + p + 'f)"/>' +
      '<path d="M44 34.6c-7-3-8.5-7.4-4.4-8 2-.3 3.6.8 4.4 2 .8-1.2 2.4-2.3 4.4-2 4.1.6 2.600 5-4.400 8z" fill="#fff6e6" opacity=".95"/></svg>';
  }
  function latte(p, h) {
    return '<svg width="' + Math.round(h * 0.72) + '" height="' + h + '" viewBox="0 0 58 80" aria-hidden="true">' +
      '<defs><linearGradient id="' + p + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ec"/><stop offset=".22" stop-color="#f1dcbb"/><stop offset=".5" stop-color="#cf9a5e"/><stop offset="1" stop-color="#6f4220"/></linearGradient>' +
      '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient></defs>' +
      '<g fill="none" stroke="#c9a77c" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M22 2c-4 4 4 7 0 12"/><path d="M34 1c-4 4 4 8 0 13"/></g>' +
      '<ellipse cx="29" cy="74" rx="24" ry="4.5" fill="#d9c7ad"/>' +
      '<path d="M9 20h40l-4.500 50a5 5 0 0 1-5 4.500H18.500a5 5 0 0 1-5-4.500z" fill="url(#' + p + 'l)" stroke="#cdb898" stroke-width="1.2"/>' +
      '<path d="M9 20h40l-4.500 50a5 5 0 0 1-5 4.500H18.500a5 5 0 0 1-5-4.500z" fill="url(#' + p + 'g)"/>' +
      '<ellipse cx="29" cy="20" rx="20" ry="5.500" fill="#fffaf1" stroke="#cdb898" stroke-width="1.2"/><ellipse cx="29" cy="20" rx="15" ry="3.400" fill="#f3e2c6"/></svg>';
  }
  function xl(p, h) {
    return '<svg width="' + Math.round(h * 0.72) + '" height="' + h + '" viewBox="0 0 58 80" aria-hidden="true">' +
      '<defs><linearGradient id="' + p + 'x" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf4e8"/><stop offset=".6" stop-color="#fffdf8"/><stop offset="1" stop-color="#e2d2ba"/></linearGradient>' +
      '<linearGradient id="' + p + 's" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5527"/><stop offset=".55" stop-color="#b9783c"/><stop offset="1" stop-color="#6f4220"/></linearGradient></defs>' +
      '<g fill="none" stroke="#c9a77c" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M25 1c-3 3 3 5 0 9"/><path d="M34 0c-3 3 3 6 0 10"/></g>' +
      '<ellipse cx="29" cy="76" rx="20" ry="3.500" fill="#d9c7ad"/>' +
      '<path d="M10 22h38l-5 52a3 3 0 0 1-3 2.500H18a3 3 0 0 1-3-2.500z" fill="url(#' + p + 'x)" stroke="#cdb898" stroke-width="1.2"/>' +
      '<path d="M11.700 38h34.600l-2 21H13.700z" fill="url(#' + p + 's)"/>' +
      '<path d="M29 54.500c-6-2.800-7.200-6.600-3.700-7.200 1.700-.3 3 .7 3.700 1.800.700-1.100 2-2.100 3.700-1.800 3.500.600 2.300 4.400-3.700 7.200z" fill="#fff3df"/>' +
      '<path d="M7 17.500a3 3 0 0 1 3-3h38a3 3 0 0 1 3 3V22H7z" fill="#5b3619"/><path d="M12 14.500l2-5h30l2 5z" fill="#6f4220"/><rect x="24" y="8" width="10" height="2.500" rx="1.200" fill="#3f2410"/></svg>';
  }
  var SIZES = [
    {name: 'Small cappuccino', price: 3, art: cappuccino, h: 46},
    {name: 'Latte', price: 5, art: latte, h: 56},
    {name: 'XL latte', price: 7, art: xl, h: 66}
  ];

  var css =
    ':host{all:initial}' +
    '.w{font:500 14px/1.3 "IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif;position:relative;display:inline-block}' +
    '.b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:7px;padding:4px 14px 4px 8px;border-radius:999px;' +
      'background:linear-gradient(180deg,#f0b34c,#d98f1f);color:#2b1806;font:600 14px/1 "IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif;' +
      'box-shadow:0 1px 0 rgba(255,255,255,.45) inset,0 2px 8px rgba(0,0,0,.28);border:1px solid #b87412;white-space:nowrap}' +
    '.b:hover{background:linear-gradient(180deg,#f6c063,#e19a27)}' +
    '.b:focus-visible,a:focus-visible,.x:focus-visible{outline:2px solid #2b1806;outline-offset:2px}' +
    '.b svg{display:block;margin:-4px 0 -2px}' +
    '.p{position:absolute;right:0;top:calc(100% + 8px);width:min(330px,calc(100vw - 20px));background:#fffaf2;color:#2b1806;border:1px solid #e3cfae;border-radius:14px;' +
      'box-shadow:0 14px 40px rgba(0,0,0,.35);padding:14px 14px 12px;text-align:left;z-index:1}' +
    '.p[hidden]{display:none}' +
    '.h{display:flex;align-items:flex-start;gap:8px}' +
    '.h b{flex:1;font:600 19px/1.2 "Source Serif 4",Georgia,serif}' +
    '.x{all:unset;cursor:pointer;font-size:18px;line-height:1;padding:2px 6px;border-radius:6px;color:#6b4a2a}' +
    '.s{margin:4px 0 10px;color:#6b4a2a;font-size:13.5px;font-weight:400}' +
    '.r{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
    '.r a{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;text-decoration:none;color:#2b1806;background:#fff;border:1px solid #e3cfae;border-radius:10px;padding:10px 4px 8px;text-align:center}' +
    '.r a:hover{border-color:#d98f1f;background:#fff5e2}' +
    '.r em{font-style:normal;font-size:12.5px;line-height:1.2}' +
    '.r strong{font:600 16px/1 "IBM Plex Mono",ui-monospace,Menlo,monospace;color:#a25f08}' +
    '.n{margin:10px 0 0;color:#6b4a2a;font-size:12px;font-weight:400}' +
    '@media print{.w{display:none}}';

  function build() {
    var host = document.createElement('div');
    host.setAttribute('data-coffee-donate', '');
    var mount = mountSel && document.querySelector(mountSel);
    if (mount) { host.style.cssText = 'display:inline-block;vertical-align:middle;margin-left:6px'; mount.appendChild(host); }
    // Default: a slim right-aligned strip at the very top of the page, in normal flow so it never covers page content.
    else { host.style.cssText = 'display:flex;justify-content:flex-end;position:relative;z-index:2147483000;padding:8px max(12px,env(safe-area-inset-right,0px)) 0 12px'; document.body.insertBefore(host, document.body.firstChild); }
    var root = host.attachShadow ? host.attachShadow({mode: 'open'}) : host;
    var rows = SIZES.map(function (s, i) {
      return '<a href="' + URL + '" target="_blank" rel="noopener" aria-label="Donate a ' + s.name + ', ' + s.price + ' US dollars, on Buy Me a Coffee">' +
        s.art('d' + i, s.h) + '<em>' + s.name + '</em><strong>$' + s.price + '</strong></a>';
    }).join('');
    root.innerHTML = '<style>' + css + '</style><div class="w">' +
      '<button class="b" type="button" aria-expanded="false" aria-haspopup="dialog">' + cappuccino('b', 28) + '<span>Donate</span></button>' +
      '<div class="p" role="dialog" aria-label="Donate a coffee" hidden><div class="h"><b>Donate a coffee</b><button class="x" type="button" aria-label="Close">×</button></div>' +
      '<p class="s">A voluntary donation to support these free tools and posts. Nothing is sold and nothing is unlocked: everything stays free.</p>' +
      '<div class="r">' + rows + '</div>' +
      '<p class="n">Each size opens my Buy Me a Coffee page, where you choose or type the amount (USD) and pay securely.</p></div></div>';
    var btn = root.querySelector('.b'), pop = root.querySelector('.p');
    function set(open) { pop.hidden = !open; btn.setAttribute('aria-expanded', open); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(pop.hidden); });
    root.querySelector('.x').addEventListener('click', function () { set(false); btn.focus(); });
    document.addEventListener('click', function (e) { if (!pop.hidden && e.target !== host) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { set(false); btn.focus(); } });

    // Pages that also carry the wide donation panel above the footer get the same drawings there.
    var links = document.querySelectorAll('.coffee .cups a');
    for (var i = 0; i < links.length && i < SIZES.length; i++) {
      var old = links[i].querySelector('svg');
      if (old) { var t = document.createElement('span'); t.innerHTML = SIZES[i].art('q' + i, SIZES[i].h - 8); old.replaceWith(t.firstChild); }
    }
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
