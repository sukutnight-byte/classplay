/* ClassPlay Themes v1.0 — پس‌زمینه‌های مراحل
 * نوع پیش‌فرض: {type:"preset", preset:"fantasy"}  |  تصویر اختصاصی: {type:"image", preset, url, fit, x, y, dim}
 * وضعیت: فقط «fantasy» نهایی است. underwater و forest هنوز طراحی نهایی ندارند و موقتاً fantasy نمایش داده می‌شوند.
 * رندر هیچ انیمیشنی روی تصویر اختصاصی ندارد؛ بادکنک‌ها جدا و فقط با transform حرکت می‌کنند.
 */
(function (root) {
  'use strict';
  var CP = root.ClassPlay = root.ClassPlay || {};
  var SVG = {
    fantasy: `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice"><defs>
<linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#1f7be0"/><stop offset=".45" stop-color="#6cc6ff"/><stop offset=".8" stop-color="#c8ecff"/><stop offset="1" stop-color="#fff2cf"/></linearGradient>
<radialGradient id="sun"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#fff3a8" stop-opacity=".6"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient>
<linearGradient id="cl" x2="0" y2="1"><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#b9d3f2"/></linearGradient>
<linearGradient id="mt" x2="0" y2="1"><stop offset="0" stop-color="#b6c8ff"/><stop offset="1" stop-color="#8aa6e8"/></linearGradient>
<linearGradient id="wl" x2="1"><stop offset="0" stop-color="#fff8ec"/><stop offset=".6" stop-color="#f0dcc0"/><stop offset="1" stop-color="#b89a7c"/></linearGradient>
<linearGradient id="rf" x2="1"><stop offset="0" stop-color="#c79bff"/><stop offset=".5" stop-color="#7b3fe4"/><stop offset="1" stop-color="#46178f"/></linearGradient>
<linearGradient id="wf" x2="1"><stop offset="0" stop-color="#bff3ff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#8fdcf5"/></linearGradient>
<linearGradient id="h1" x2="0" y2="1"><stop offset="0" stop-color="#a6ef6e"/><stop offset="1" stop-color="#3f9e37"/></linearGradient>
<linearGradient id="h2" x2="0" y2="1"><stop offset="0" stop-color="#7fdc4f"/><stop offset="1" stop-color="#23722a"/></linearGradient>
<radialGradient id="tr" cx=".35" cy=".3"><stop offset="0" stop-color="#b8f27a"/><stop offset=".6" stop-color="#4cae3a"/><stop offset="1" stop-color="#22712a"/></radialGradient>
<linearGradient id="rk" x2="0" y2="1"><stop offset="0" stop-color="#c9a37a"/><stop offset="1" stop-color="#7a5236"/></linearGradient>
<g id="cloud"><ellipse cx="0" cy="18" rx="70" ry="22" fill="#a9c5ea" opacity=".6"/><circle cx="-35" cy="5" r="26" fill="url(#cl)"/><circle cx="0" cy="-8" r="34" fill="url(#cl)"/><circle cx="36" cy="4" r="25" fill="url(#cl)"/><ellipse cx="0" cy="14" rx="62" ry="16" fill="url(#cl)"/></g>
<g id="tree"><circle cx="0" cy="0" r="20" fill="url(#tr)"/><circle cx="-15" cy="10" r="15" fill="url(#tr)"/><circle cx="15" cy="10" r="15" fill="url(#tr)"/></g>
</defs>
<rect width="400" height="800" fill="url(#sky)"/><circle cx="300" cy="150" r="170" fill="url(#sun)"/>
<g fill="none" stroke-width="10" opacity=".5" stroke-linecap="round"><path d="M80 560 A220 220 0 0 1 520 560" stroke="#ff5f8f"/><path d="M90 560 A210 210 0 0 1 510 560" stroke="#ffa53a"/><path d="M100 560 A200 200 0 0 1 500 560" stroke="#ffe14a"/><path d="M110 560 A190 190 0 0 1 490 560" stroke="#6ee07a"/><path d="M120 560 A180 180 0 0 1 480 560" stroke="#55b8ff"/><path d="M130 560 A170 170 0 0 1 470 560" stroke="#a678ff"/></g>
<g class="drift"><use href="#cloud" x="70" y="230"/><use href="#cloud" x="290" y="330" transform="scale(.8)" transform-origin="290 330"/></g>
<path d="M-20 540 C40 440 110 450 150 520 C190 450 260 430 330 500 C360 470 400 470 420 500 V800 H-20Z" fill="url(#mt)" opacity=".8"/>
<g class="bob"><ellipse cx="330" cy="420" rx="52" ry="15" fill="#5cc04a"/><path d="M280 422 C300 470 320 500 330 510 C342 498 362 470 380 422Z" fill="url(#rk)"/><use href="#tree" x="345" y="400" transform="scale(.7)" transform-origin="345 400"/><path d="M308 420 v-18 a10 10 0 0 1 20 0 v18Z" fill="url(#wl)"/><path d="M304 404 C312 392 316 384 318 376 C320 384 324 392 332 404Z" fill="url(#rf)"/></g>
<g><path d="M30 600 V470 C30 455 150 455 150 470 V600Z" fill="url(#wl)"/><rect x="14" y="440" width="38" height="160" rx="6" fill="url(#wl)"/><rect x="128" y="440" width="38" height="160" rx="6" fill="url(#wl)"/><rect x="70" y="405" width="40" height="90" rx="6" fill="url(#wl)"/>
<path d="M8 446 C20 420 28 400 33 376 C38 400 46 420 58 446Z" fill="url(#rf)"/><path d="M122 446 C134 420 142 400 147 376 C152 400 160 420 172 446Z" fill="url(#rf)"/><path d="M64 411 C78 380 86 360 90 336 C94 360 102 380 116 411Z" fill="url(#rf)"/>
<path d="M90 336 v-20 l16 7 -16 7" fill="#ffd862"/><g fill="#5a3fa0"><rect x="26" y="470" width="12" height="18" rx="6"/><rect x="140" y="470" width="12" height="18" rx="6"/><rect x="84" y="430" width="12" height="18" rx="6"/></g>
<path d="M76 600 v-38 a14 14 0 0 1 28 0 v38Z" fill="#6b4532"/></g>
<path d="M160 620 C165 560 180 540 200 540 C220 540 232 560 236 620Z" fill="url(#rk)"/><rect x="186" y="545" width="26" height="110" rx="10" fill="url(#wf)"/><path class="fall" d="M199 548 V650" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>
<path d="M-10 630 C70 570 150 590 210 625 C270 590 340 570 410 600 V800 H-10Z" fill="url(#h1)"/>
<path d="M-10 630 C70 570 150 590 210 625 C270 590 340 570 410 600" fill="none" stroke="#d8ff9e" stroke-width="4" opacity=".8"/>
<ellipse cx="200" cy="660" rx="60" ry="14" fill="#7fe0ff" opacity=".85"/>
<use href="#tree" x="40" y="610"/><use href="#tree" x="350" y="600"/><use href="#tree" x="270" y="630" transform="scale(.8)" transform-origin="270 630"/>
<path d="M-10 700 C80 660 170 680 230 700 C300 670 360 665 410 680 V800 H-10Z" fill="url(#h2)"/>
<g><circle cx="40" cy="735" r="8" fill="#ff5fa2"/><circle cx="120" cy="760" r="7" fill="#ffb02e"/><circle cx="300" cy="745" r="8" fill="#b06bff"/><circle cx="360" cy="770" r="7" fill="#ff5fa2"/><g fill="#fff59a"><circle cx="40" cy="735" r="3"/><circle cx="120" cy="760" r="3"/><circle cx="300" cy="745" r="3"/><circle cx="360" cy="770" r="3"/></g></g>
</svg>`
  };
  var PENDING = { underwater: 1, forest: 1 };
  CP.themes = { list: ['fantasy', 'underwater', 'forest'], pending: PENDING };
  function presetEl(name) {
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;inset:0';
    d.innerHTML = SVG[name] || SVG.fantasy;
    return d;
  }
  /* container: عنصر پس‌زمینه؛ bg: تنظیم مرحله؛ onReady: وقتی آماده شد */
  CP.renderBackground = function (container, bg, onReady) {
    bg = bg || { type: 'preset', preset: 'fantasy' };
    container.textContent = '';
    container.appendChild(presetEl(bg.preset));
    var done = function () { if (onReady) onReady(); };
    if (bg.type !== 'image' || !bg.url) return done();
    var img = new Image(), finished = false;
    var t = setTimeout(function () { if (!finished) { finished = true; done(); } }, 4000); // اگر دیر شد، پیش‌فرض می‌ماند
    img.onload = function () {
      if (finished) return; finished = true; clearTimeout(t);
      var l = document.createElement('div'), fit = bg.fit === 'contain' ? 'contain' : 'cover';
      var x = Math.max(0, Math.min(100, Number(bg.x) || 50)), y = Math.max(0, Math.min(100, Number(bg.y) || 50));
      l.style.cssText = 'position:absolute;inset:0;background:url("' + String(bg.url).replace(/"/g, '%22') + '") ' + x + '% ' + y + '%/' + fit + ' no-repeat';
      container.appendChild(l);
      var dim = Math.max(0, Math.min(40, Number(bg.dim) || 0));
      if (dim) { var o = document.createElement('div'); o.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,' + dim / 100 + ')'; container.appendChild(o); }
      done();
    };
    img.onerror = function () { if (!finished) { finished = true; clearTimeout(t); done(); } };
    img.src = bg.url;
  };
})(typeof window !== 'undefined' ? window : globalThis);
