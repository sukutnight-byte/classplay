/* ClassPlay Game: Balloons v2 — بازی بادکنک‌های چهارگزینه‌ای (مسابقه‌ی قبلی)
 * فقط ظاهر و انیمیشن. هیچ قانونی (امتیاز، تلاش، پاسخ صحیح) اینجا نیست؛ همه از نتیجه‌ی سرور می‌آید.
 * تغییر نسبت به نسخه‌ی D: استایل بازی از صفحه جدا و داخل همین فایل آمد؛ برچسب انگلیسی بالای قاب حذف شد؛
 * چیدمان کل ارتفاع قاب را پر می‌کند (بدون اسکرول)؛ متن بلند داخل بادکنک خودکار کوچک می‌شود. رفتار بازی تغییری نکرده است.
 */
(function (root) {
  'use strict';
  var CP = root.ClassPlay;
  if (!CP || !CP.registerGame) throw new Error('ابتدا classplay-core.js را بارگذاری کن');

  var COLORS = [
    { a: '#ffc2d9', b: '#ff6fa3' },   // صورتی
    { a: '#a6f3ea', b: '#38c9b8' },   // فیروزه‌ای
    { a: '#d9ccff', b: '#9577ff' },   // بنفش
    { a: '#ffedb0', b: '#ffc933' }    // زرد
  ];
  var FA = '۰۱۲۳۴۵۶۷۸۹';
  function fa(n) { return String(n).replace(/\d/g, function (d) { return FA[d]; }); }

  // استایل کامل بازی (قبلاً در صفحه‌ی اصلی بود).
  var CSS = `.bl-wrap{max-width:540px;margin:0 auto;padding:15px 12px 27px;font-family:Tahoma,Arial,sans-serif;color:#202342;background:linear-gradient(150deg,rgba(255,255,255,.96),rgba(248,246,255,.92));border:1px solid #fff;border-radius:30px;box-shadow:0 20px 50px rgba(44,37,96,.14),inset 0 1px 0 #fff;position:relative;overflow:hidden}
.bl-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:11px;font-size:13px}.bl-pill{background:linear-gradient(135deg,#fff,#f4f0ff);border:1px solid #e9e4f7;border-radius:15px;padding:9px 13px;font-weight:900;box-shadow:0 5px 14px #4a3b8b12;position:relative}.bl-score b{color:#7354c8;font-size:17px}.bl-float-pts{position:absolute;left:50%;top:-4px;transform:translateX(-50%);font-weight:bold;color:#13836f;opacity:0;pointer-events:none}.bl-float-pts.go{animation:bl-rise 1.2s ease-out}@keyframes bl-rise{0%{opacity:0;transform:translate(-50%,6px)}20%{opacity:1}100%{opacity:0;transform:translate(-50%,-34px)}}
.bl-timer{height:12px;background:#e9e4f7;border-radius:20px;overflow:hidden;margin-bottom:14px;padding:2px;box-shadow:inset 0 1px 3px #44366b16}.bl-timer>i{display:block;height:100%;width:100%;border-radius:20px;background:linear-gradient(90deg,#24bcae,#7b62dc);transition:width .25s linear}.bl-timer.low>i{background:linear-gradient(90deg,#f3bd55,#ed5b91)}
.bl-q{background:radial-gradient(circle at 0% 0%,#f0eaff,transparent 55%),linear-gradient(145deg,#fff,#f8f6ff);border:1px solid #e9e3f6;border-radius:25px;padding:20px 17px;font-size:clamp(17px,4.5vw,21px);line-height:2;font-weight:900;text-align:center;box-shadow:0 10px 25px #493b8b13,inset 0 1px 0 #fff;min-height:105px;display:flex;align-items:center;justify-content:center;position:relative}.bl-hint{min-height:31px;text-align:center;font-size:14px;margin:11px 0 3px;font-weight:900;color:#7354c8}.bl-field{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 17px;margin:12px auto 0;max-width:440px;padding:0 8px}
.bl-balloon{position:relative;border:0;background:none;padding:0;cursor:pointer;font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}.bl-balloon:focus-visible{outline:3px solid #7354c8;outline-offset:4px;border-radius:30px}.bl-balloon:disabled{cursor:default}.bl-float{display:block;animation:bl-bob 3.4s ease-in-out infinite}.bl-balloon:nth-child(2) .bl-float{animation-delay:-.8s}.bl-balloon:nth-child(3) .bl-float{animation-delay:-1.6s}.bl-balloon:nth-child(4) .bl-float{animation-delay:-2.4s}@keyframes bl-bob{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-9px) rotate(1.2deg)}}
.bl-body{display:flex;align-items:center;justify-content:center;aspect-ratio:.84;width:100%;border-radius:50% 50% 47% 47%/56% 56% 44% 44%;background:radial-gradient(circle at 30% 23%,#ffffffd0 0%,var(--a) 23%,var(--b) 100%);box-shadow:inset -10px -14px 22px #00000019,inset 7px 8px 15px #ffffff55,0 14px 21px #4a3b8b28;position:relative;padding:12px 14px 20px;overflow:hidden;border:2px solid #ffffffb8}.bl-body:before{content:"";position:absolute;top:13%;left:20%;width:20%;height:13%;border-radius:50%;background:#ffffffc7;transform:rotate(-30deg)}.bl-text{position:relative;text-align:center;font-weight:900;color:#2a2150;line-height:1.7;word-break:break-word;font-size:16px;text-shadow:0 1px 0 #fff8}.bl-text.m{font-size:14px}.bl-text.s{font-size:12.5px}.bl-text.xs{font-size:11.5px;line-height:1.6}.bl-knot{display:block;width:0;height:0;margin:-3px auto 0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:10px solid var(--b)}.bl-string{display:block;width:2px;height:26px;margin:0 auto;background:#3b2f7a55;border-radius:2px}.bl-balloon.press .bl-float{transform:scale(.94)}.bl-balloon.shake{animation:bl-shake .62s ease}@keyframes bl-shake{0%,100%{transform:translateX(0) rotate(0)}12%{transform:translateX(-12px) rotate(-5deg)}28%{transform:translateX(11px) rotate(4deg)}44%{transform:translateX(-9px) rotate(-3deg)}60%{transform:translateX(7px) rotate(2deg)}78%{transform:translateX(-3px)}}.bl-balloon.wrong .bl-body{filter:grayscale(.85) brightness(1.04);opacity:.55}.bl-balloon.wrong .bl-text{opacity:.2}.bl-balloon.wrong .bl-body:after{content:"✗";position:absolute;font-size:44px;color:#a52c50;font-weight:bold;opacity:.9}.bl-balloon.glow{z-index:2}.bl-balloon.glow .bl-float{animation:bl-glow 1.1s ease-in-out infinite alternate}.bl-balloon.glow .bl-body{box-shadow:inset -9px -12px 20px #00000010,0 0 0 4px #fff,0 0 28px 10px #ffd84d,0 0 56px 18px #ffd84d66}@keyframes bl-glow{from{transform:scale(1.02)}to{transform:scale(1.07)}}.bl-balloon.glow .bl-body:after{content:"✓";position:absolute;top:17%;right:23%;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:#13836f;color:#fff;font-size:16px;font-weight:bold}.bl-balloon.pop{pointer-events:none;animation:bl-pop .38s ease-in forwards}@keyframes bl-pop{0%{transform:scale(1);opacity:1}40%{transform:scale(1.18);opacity:1}100%{transform:scale(.1);opacity:0}}.bl-part{position:absolute;left:50%;top:38%;width:9px;height:9px;border-radius:50%;background:var(--b);pointer-events:none;animation:bl-part .65s ease-out forwards}@keyframes bl-part{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
@media(max-width:420px){.bl-wrap{padding:12px 9px 22px;border-radius:25px}.bl-field{gap:10px 12px;padding:0 4px}.bl-text{font-size:14px}}
/* --- چیدمان بدون اسکرول: بازی کل ارتفاع قاب خود را پر می‌کند --- */
.bl-wrap{display:flex;flex-direction:column;height:100%;min-height:0;max-width:540px;padding:10px 10px 12px;border-radius:24px}
.bl-top{flex:none;margin-bottom:7px}.bl-timer{flex:none;margin-bottom:8px}
.bl-q{flex:none;min-height:56px;max-height:32%;overflow:auto;padding:8px 14px;border-radius:20px;line-height:1.75;font-size:clamp(15px,4.2vw,20px)}
.bl-hint{flex:none;min-height:22px;margin:6px 0 2px;font-size:13px}
.bl-field{flex:1 1 auto;min-height:0;grid-template-rows:repeat(2,minmax(0,1fr));gap:6px 12px;margin:4px auto 0;padding:0 4px;width:100%}
.bl-balloon{min-width:0;min-height:0;width:100%;height:100%}
.bl-float{height:100%;display:flex;flex-direction:column;align-items:center}
.bl-string{height:16px}
@supports (container-type:size){
.bl-balloon{container-type:size}
.bl-body{width:min(100cqw,calc((100cqh - 40px) * .84));flex:none}
}
`;

  function sizeClass(len) { return len <= 14 ? '' : len <= 32 ? 'm' : len <= 64 ? 's' : 'xs'; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  CP.registerGame({
    id: 'balloons',
    title: 'بادکنک‌ها',
    version: 1,
    questionTypes: ['mcq4'],
    create: function (ctx) {
      var sound = ctx.sound || { play: function () {} };
      if (!root.document.getElementById('cp-balloons-css')) {
        var st = root.document.createElement('style'); st.id = 'cp-balloons-css'; st.textContent = CSS;
        root.document.head.appendChild(st);
      }
      var wrap = root.document.createElement('div');
      wrap.className = 'bl-wrap'; wrap.setAttribute('dir', 'rtl');
      wrap.innerHTML =
        '<div class="bl-top"><span class="bl-pill" data-r="prog"></span>' +
        '<span class="bl-pill bl-score">امتیاز: <b data-r="score">۰</b><span class="bl-float-pts" data-r="pts"></span></span></div>' +
        '<div class="bl-timer" data-r="timer"><i></i></div>' +
        '<div class="bl-q" data-r="q"></div>' +
        '<div class="bl-hint" data-r="hint" aria-live="polite"></div>' +
        '<div class="bl-field" data-r="field"></div>';
      ctx.el.innerHTML = ''; ctx.el.appendChild(wrap);
      function R(n) { return wrap.querySelector('[data-r="' + n + '"]'); }

      var chooseHandler = null, balloons = [], locked = true, alive = true, shownScore = 0;

      function setHint(t) { R('hint').textContent = t || ''; }

      // متن بلند داخل بادکنک خودکار کوچک می‌شود تا بریده نشود
      function fit() {
        balloons.forEach(function (b) {
          var body = b.querySelector('.bl-body'), t = b.querySelector('.bl-text');
          if (!body || !t || !body.clientHeight) return;
          t.style.fontSize = '';
          var fs = parseFloat(root.getComputedStyle(t).fontSize) || 14, maxH = body.clientHeight * 0.6;
          while (t.offsetHeight > maxH && fs > 8.5) { fs -= 0.5; t.style.fontSize = fs + 'px'; }
        });
      }
      function onResize() { if (alive) fit(); }
      root.addEventListener('resize', onResize);

      function particles(btn, color) {
        for (var i = 0; i < 9; i++) {
          var p = root.document.createElement('i'), ang = (Math.PI * 2 * i) / 9 + Math.random() * .5, d = 46 + Math.random() * 40;
          p.className = 'bl-part';
          p.style.setProperty('--b', color);
          p.style.setProperty('--dx', Math.round(Math.cos(ang) * d) + 'px');
          p.style.setProperty('--dy', Math.round(Math.sin(ang) * d) + 'px');
          btn.appendChild(p);
        }
        setTimeout(function () { Array.prototype.forEach.call(btn.querySelectorAll('.bl-part'), function (n) { n.remove(); }); }, 800);
      }
      function popBalloon(i) {
        var b = balloons[i]; if (!b || b.classList.contains('pop')) return;
        particles(b, COLORS[i % 4].b); b.classList.add('pop'); b.disabled = true;
      }

      var api = {
        showQuestion: function (q, info) {
          if (!alive) return;
          R('prog').textContent = 'سؤال ' + fa(info.index + 1) + ' از ' + fa(info.total);
          R('q').textContent = q.prompt;
          setHint(info.attempt === 2 ? 'یه فرصت دیگه داری! 💪' : '');
          var field = R('field'); field.innerHTML = ''; balloons = [];
          (q.options || []).forEach(function (txt, i) {
            var c = COLORS[i % 4], b = root.document.createElement('button');
            b.type = 'button'; b.className = 'bl-balloon';
            b.style.setProperty('--a', c.a); b.style.setProperty('--b', c.b);
            b.setAttribute('aria-label', 'گزینه ' + fa(i + 1) + ': ' + txt);
            b.innerHTML = '<span class="bl-float"><span class="bl-body"><span class="bl-text ' + sizeClass(String(txt).length) + '"></span></span>' +
              '<span class="bl-knot"></span><span class="bl-string"></span></span>';
            b.querySelector('.bl-text').textContent = txt;
            b.addEventListener('click', function () {
              if (locked || b.disabled) return;
              locked = true; sound.play('click');
              b.classList.add('press'); setTimeout(function () { b.classList.remove('press'); }, 160);
              if (chooseHandler) chooseHandler(i);
            });
            field.appendChild(b); balloons.push(b);
          });
          if (typeof info.triedDisplay === 'number' && balloons[info.triedDisplay]) {
            balloons[info.triedDisplay].classList.add('wrong'); balloons[info.triedDisplay].disabled = true;
          }
          fit();
          locked = false;
        },
        tick: function (left, total) {
          var bar = R('timer'); bar.firstChild.style.width = Math.max(0, Math.min(100, (left / total) * 100)) + '%';
          bar.classList.toggle('low', left <= 5);
        },
        onChoose: function (h) { chooseHandler = h; },
        setScore: function (n) { R('score').textContent = fa(n); shownScore = n; },
        showResult: function (res, extra) {
          locked = true;
          var chosen = extra && typeof extra.chosen === 'number' ? extra.chosen : -1;
          var timeout = !!res.timeout || chosen < 0;
          if (res.result === 'wrong_retry') {
            sound.play('wrong'); setHint('یه بار دیگه امتحان کن! 💪');
            if (balloons[chosen]) {
              balloons[chosen].classList.add('shake');
              return sleep(640).then(function () {
                if (!alive || !balloons[chosen]) return;
                balloons[chosen].classList.remove('shake'); balloons[chosen].classList.add('wrong'); balloons[chosen].disabled = true;
                locked = false;
              });
            }
            locked = false; return sleep(300);
          }
          var correct = res.result === 'correct';
          var cd = typeof res.correct_display === 'number' ? res.correct_display : (correct ? chosen : -1);
          if (correct) {
            sound.play(res.attempt === 2 ? 'partial' : 'correct');
            setHint(res.attempt === 2 ? 'درسته! (نصف امتیاز) ✨' : 'آفرین! 🎉');
            if (res.points_earned) {
              var pt = R('pts'); pt.textContent = '+' + fa(res.points_earned); pt.classList.remove('go'); void pt.offsetWidth; pt.classList.add('go');
            }
          } else {
            sound.play(timeout ? 'timeout' : 'wrong');
            setHint(timeout ? 'وقت تموم شد ⏰ جواب درست این بود' : 'جواب درست این بود 👀');
            if (balloons[chosen] && chosen !== cd) { balloons[chosen].classList.remove('wrong'); balloons[chosen].classList.add('shake'); }
          }
          balloons.forEach(function (b) { b.disabled = true; });
          return sleep(correct ? 350 : 700).then(function () {
            if (!alive) return;
            var popped = false;
            balloons.forEach(function (b, i) { if (i !== cd) { popBalloon(i); popped = true; } });
            if (popped) sound.play('pop');
            if (balloons[cd]) { balloons[cd].classList.remove('wrong', 'shake'); balloons[cd].classList.add('glow'); }
            return sleep(correct ? 1700 : 2600);
          });
        },
        destroy: function () { alive = false; chooseHandler = null; root.removeEventListener('resize', onResize); if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
      };
      api.setScore(0);
      return api;
    }
  });
})(window);
