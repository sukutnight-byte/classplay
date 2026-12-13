/* ClassPlay Core v2.0 — هسته‌ی کلاینت
 * ثبت بازی‌ها، ارتباط با توابع امن Supabase، ذخیره‌ی توکن جدا برای هر مسابقه، صدا، موتور چهارگزینه‌ای.
 * قانون: امتیاز، درستی پاسخ و جریمه فقط در سرور تعیین می‌شود.
 * تغییر نسبت به v1: توکن هر مسابقه جدا ذخیره می‌شود (کد مسابقه ← توکن)؛ کلید قدیمی دست‌نخورده می‌ماند؛ تابع عمومی call برای توابع آینده.
 */
(function (root) {
  'use strict';
  var CP = root.ClassPlay = root.ClassPlay || {};
  CP.coreVersion = '2.0.0';

  /* ---------- ثبت بازی‌ها ---------- */
  var games = {};
  CP.registerGame = function (def) {
    if (!def || !def.id || typeof def.create !== 'function') throw new Error('تعریف بازی ناقص است');
    games[def.id] = def;
  };
  CP.getGame = function (id) { return games[id] || null; };

  /* ---------- پیکربندی ---------- */
  CP.parseLaunch = function (hash) {
    var out = {};
    String(hash || '').replace(/^#/, '').split('&').forEach(function (p) {
      var i = p.indexOf('=');
      if (i > 0) { try { out[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); } catch (e) {} }
    });
    return out;
  };
  function jwtRole(key) {
    try {
      var p = key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      return JSON.parse(atob(p)).role || '';
    } catch (e) { return ''; }
  }
  CP.checkConfig = function (url, key) {
    url = String(url || '').trim(); key = String(key || '').trim();
    var u;
    try { u = new URL(url); } catch (e) { return { error: 'آدرس پروژه معتبر نیست.' }; }
    if (u.protocol !== 'https:') return { error: 'آدرس پروژه باید با https شروع شود.' };
    if (!key || /\s/.test(key)) return { error: 'کلید معتبر نیست.' };
    if (/^sb_secret_/i.test(key) || jwtRole(key) === 'service_role') return { error: 'کلید محرمانه مجاز نیست.', secret: true };
    return { url: u.origin, key: key };
  };

  /* ---------- ذخیره‌سازی محلی ---------- */
  var KEY_CFG = 'classplay_config_v1', KEY_OLD = 'classplay_student_v1', KEY_STU = 'classplay_students_v2', KEY_MIG = 'classplay_migrated_v2', KEY_SND = 'classplay_sound_v1';
  function lsGet(k) { try { return JSON.parse(root.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lsSet(k, v) { try { root.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { root.localStorage.removeItem(k); } catch (e) {} }
  function allStudents() {
    var m = lsGet(KEY_STU); if (!m || typeof m !== 'object') m = {};
    // انتقال یک‌باره از ساختار قدیمی (یک توکن کلی). کلید قدیمی پاک نمی‌شود تا نسخه‌ی منتشرشده‌ی فعلی روی همین مرورگر دست‌نخورده بماند.
    if (!lsGet(KEY_MIG)) {
      var old = lsGet(KEY_OLD);
      if (old && old.token && old.contestCode && !m[old.contestCode]) { m[old.contestCode] = old; lsSet(KEY_STU, m); }
      lsSet(KEY_MIG, 1);
    }
    return m;
  }
  CP.store = {
    getConfig: function () { return lsGet(KEY_CFG); },
    setConfig: function (c) { lsSet(KEY_CFG, c); },
    getStudent: function (code) { var m = allStudents(); return code ? (m[code] || null) : null; },
    setStudent: function (code, s) { var m = allStudents(); m[code] = s; lsSet(KEY_STU, m); },
    clearStudent: function (code) { var m = allStudents(); delete m[code]; lsSet(KEY_STU, m); },
    lastCode: function () { var m = allStudents(), best = null; Object.keys(m).forEach(function (c) { if (!best || (m[c].at || 0) > (m[best].at || 0)) best = c; }); return best; }
  };

  /* ---------- ارتباط با سرور ---------- */
  CP.createApi = function (cfg, fetchFn) {
    var f = fetchFn || function () { return root.fetch.apply(root, arguments); };
    function rpc(name, body) {
      return f(cfg.url + '/rest/v1/rpc/' + name, {
        method: 'POST', headers: { 'apikey': cfg.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      }).then(function (res) {
        return res.text().then(function (t) { var d = null; try { d = t ? JSON.parse(t) : null; } catch (e) {} return { ok: res.ok, status: res.status, data: d }; });
      }).catch(function () { return { ok: false, network: true }; });
    }
    function norm(r) {
      if (r.network) return { ok: false, error: 'network' };
      if (r.ok && r.data && typeof r.data === 'object') return r.data;
      return { ok: false, error: 'server_' + r.status, detail: r.data };
    }
    return {
      join: function (code, name) { return rpc('join_contest', { p_code: code, p_name: name }).then(norm); },
      session: function (token) { return rpc('get_session', { p_token: token }).then(norm); },
      submit: function (token, qid, sel, ms) { return rpc('submit_answer', { p_token: token, p_question_id: qid, p_selected: sel, p_time_ms: ms }).then(norm); },
      call: function (name, body) { return rpc(name, body).then(norm); } // برای توابع بازی‌های جدید
    };
  };

  var ERR = {
    bad_code: 'کد مسابقه درست نیست یا مسابقه تمام شده. کد را دوباره از معلمت بپرس.',
    bad_name: 'نامت باید بین ۲ تا ۳۰ حرف باشد.',
    name_taken: 'این نام قبلاً در این مسابقه استفاده شده. نام کامل‌تری بنویس (مثلاً با حرف اول فامیلی).',
    full: 'ظرفیت این مسابقه پر شده است.',
    too_many: 'تلاش‌های اشتباه زیاد بود. چند دقیقه صبر کن و دوباره امتحان کن.',
    bad_token: 'ورودت منقضی شده. دوباره وارد شو.',
    not_active: 'مسابقه هنوز شروع نشده یا متوقف شده است.',
    bad_question: 'این سؤال در مسابقه پیدا نشد.',
    bad_choice: 'گزینه‌ی انتخاب‌شده معتبر نبود.',
    network: 'اینترنت وصل نیست. بعد از وصل شدن دوباره تلاش کن.'
  };
  CP.errorText = function (code) { return ERR[code] || 'مشکلی پیش آمد (' + code + '). دوباره امتحان کن.'; };

  /* ---------- صدا (WebAudio، بدون فایل) ---------- */
  CP.createSound = function () {
    var ac = null, on = (lsGet(KEY_SND) !== false);
    function ctx() {
      if (!ac) { var AC = root.AudioContext || root.webkitAudioContext; if (AC) { try { ac = new AC(); } catch (e) {} } }
      if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
      return ac;
    }
    function tone(fr, dur, type, delay, vol, slide) {
      var c = ctx(); if (!c) return;
      var t0 = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(fr, t0);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.05);
    }
    function noise(dur, vol) {
      var c = ctx(); if (!c) return;
      var n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      var s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; g.gain.value = vol || 0.25; s.connect(g); g.connect(c.destination); s.start();
    }
    var fx = {
      click: function () { tone(520, 0.07, 'sine', 0, 0.12); },
      correct: function () { tone(660, 0.14, 'triangle', 0, 0.2); tone(880, 0.14, 'triangle', 0.12, 0.2); tone(1175, 0.28, 'triangle', 0.24, 0.2); },
      partial: function () { tone(660, 0.14, 'triangle', 0, 0.18); tone(880, 0.22, 'triangle', 0.12, 0.18); },
      wrong: function () { tone(260, 0.28, 'square', 0, 0.12, 150); },
      timeout: function () { tone(330, 0.2, 'sawtooth', 0, 0.1, 220); tone(220, 0.3, 'sawtooth', 0.2, 0.1, 140); },
      pop: function () { noise(0.14, 0.28); },
      finish: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, 'triangle', i * 0.13, 0.2); }); }
    };
    return {
      isOn: function () { return on; },
      setOn: function (v) { on = !!v; lsSet(KEY_SND, on); },
      unlock: function () { ctx(); },
      play: function (n) { if (!on) return; try { if (fx[n]) fx[n](); } catch (e) {} }
    };
  };

  /* ---------- موتور مسابقه‌ی چهارگزینه‌ای (بدون تغییر رفتار نسبت به v1) ---------- */
  CP.createPlayEngine = function (o) {
    var qs = o.questions || [], idx = 0, cur = null, shownAt = 0, startedAt = 0, left = 0;
    var timerId = null, busy = false, dead = false, tried = null;
    function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
    function startTimer() {
      stopTimer();
      timerId = setInterval(function () {
        if (dead || !cur) return;
        left = Math.max(0, cur.seconds - (Date.now() - startedAt) / 1000);
        o.game.tick(left, cur.seconds);
        if (left <= 0) { stopTimer(); submit(-1); }
      }, 200);
    }
    function nextIndex() { while (idx < qs.length && qs[idx].state === 'done') idx++; return idx < qs.length ? idx : -1; }
    function show() {
      if (dead) return;
      var i = nextIndex();
      if (i < 0) { cur = null; stopTimer(); o.onDone(); return; }
      cur = qs[i]; busy = false;
      tried = (cur.state === 'retry' && typeof cur.tried_display === 'number') ? cur.tried_display : null;
      shownAt = startedAt = Date.now(); left = cur.seconds;
      o.game.showQuestion(cur, { attempt: cur.state === 'retry' ? 2 : 1, triedDisplay: tried, index: i, total: qs.length, seconds: cur.seconds });
      o.game.tick(left, cur.seconds);
      startTimer();
    }
    function submit(sel) {
      if (dead || !cur || busy) return;
      busy = true; stopTimer();
      var q = cur, ms = Date.now() - shownAt;
      o.api.submit(o.token, q.id, sel, ms).then(function (r) {
        if (dead) return;
        if (r.ok === false) {
          if (r.error === 'network' || /^server_/.test(r.error || '')) {
            startedAt = Date.now() - (q.seconds - left) * 1000;
            return o.onNetworkError(function () { busy = false; submit(sel); });
          }
          if (r.error === 'not_active') return o.onNotActive();
          if (r.error === 'bad_token') return o.onBadToken();
          busy = false; return o.onNetworkError(function () { submit(sel); });
        }
        if (typeof r.score === 'number') o.onScore(r.score);
        if (r.result === 'wrong_retry') {
          q.state = 'retry'; q.attempts = 1; tried = sel;
          return o.game.showResult(r, { chosen: sel, question: q }).then(function () {
            if (dead) return; busy = false; startedAt = Date.now() - (q.seconds - left) * 1000; startTimer();
          });
        }
        q.state = 'done'; q.correct = (r.result === 'correct'); q.points_earned = r.points_earned || 0;
        return o.game.showResult(r, { chosen: sel, question: q }).then(function () { if (dead) return; idx++; show(); });
      });
    }
    o.game.onChoose(function (d) { if (!busy && cur) submit(d); });
    return { start: function () { show(); }, destroy: function () { dead = true; stopTimer(); } };
  };
})(typeof window !== 'undefined' ? window : globalThis);
