/* ==========================================================
   عوج OUJ — كود متجر سلة
   الصقه في: تصميم المتجر > تخصيص النسخة > تخصيص متقدم > JS
   عدّل القسم الأول فقط.
   ========================================================== */
(function () {
  'use strict';
  var OUJ = {
    // رابط مجلد الصور بعد رفعه (لازم ينتهي بـ /)
    assets: 'https://cdn.jsdelivr.net/gh/mv-d/ouj-assets@7e8c883937544dbfef42a9d7af731090e4e33be7/assets/',
    // رقم منتج «صمّم مسباحك» ورابطه في متجرك
    designId: '784248058', designUrl: '/صمم-مسباحك/p784248058',
    // رابط منتج صندوق DIY (اتركه فاضي = زر «اسألنا عن الصندوق»)
    kitUrl: '',
    // رابط كل المنتجات، ومصدر المنتجات المعروضة: categories مع رقم القسم، أو latest
    shopUrl: '/FTR/c1626316789', source: 'categories', sourceValue: '[1626316789]',
    instagram: 'https://www.instagram.com/ouj.ksa',
    loader: true,
    // خلّ soon: true لين تجهز، وبعدها حط url
    kitSoon: true,
    events: [
      { name: 'جلسة إثراء', text: 'نتكلم عن المسباح: تاريخه، خاماته، وكيف تعرف الأصلي.', soon: true, url: '' },
      { name: 'قعدة سبحة في الكافيه', text: 'قهوة وسوالف، وكل واحد يجيب مسباحه معه.', soon: true, url: '' }
    ]
  };

  /* الخيارات. name و label لازم تطابق أسماء خيارات المنتج في سلة */
  var FIELDS = [
    { k: 'mat', name: 'الخامة', v: [['faturan', 'فاتوران']] },
    { k: 'n', name: 'عدد الخرز', v: [['33', '33'], ['45', '45']] },
    { k: 'mm', name: 'حجم الخرزة', v: [['8', '8 مم'], ['10', '10 مم'], ['12', '12 مم']] },
    { k: 'thread', name: 'الخيط', v: [['dhahab', 'ذهبي', '#D0A65A'], ['fiddah', 'فضي', '#C4C8CA'], ['aswad', 'أسود', '#1B1B1D'], ['annabi', 'عنابي', '#7A1829']] },
    { k: 'sp', name: 'الفواصل', v: [['same', 'من نفس الخامة'], ['dhahab', 'ذهبية', '#D9AC55'], ['fiddah', 'فضية', '#CBD0D2']] },
    { k: 'tas', name: 'الكركوشة', v: [['dhahab', 'ذهبية', '#D0A65A'], ['fiddah', 'فضية', '#C4C8CA'], ['aswad', 'سوداء', '#1B1B1D'], ['annabi', 'عنابية', '#7A1829'], ['zaiti', 'زيتية', '#46593F']] }
  ];
  var DEF = { mat: 'faturan', n: '33', mm: '10', thread: 'dhahab', sp: 'dhahab', tas: 'dhahab' };
  var KEYS = FIELDS.map(function (f) { return f.k; });
  var cfg = window.OUJ_CONFIG || {};
  for (var c in cfg) OUJ[c] = cfg[c];
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function A(f) { return OUJ.assets + f; }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return document.importNode(t.content, true).firstChild; }
  function field(k) { return FIELDS[KEYS.indexOf(k)]; }
  function label(k, v) { var r = field(k).v.filter(function (x) { return x[0] === v; })[0]; return r ? r[1] : ''; }
  function norm(s) { return (s || '').replace(/[\u064B-\u0652\u0640*:]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\s+/g, ' ').trim(); }
  function encode(s) { return 'ouj=' + KEYS.map(function (k) { return s[k]; }).join('.'); }
  function decode() {
    var s = Object.assign({}, DEF), m = /[?&#]ouj=([\w.]+)/.exec(location.href);
    if (m) m[1].split('.').forEach(function (v, i) { if (FIELDS[i] && label(KEYS[i], v)) s[KEYS[i]] = v; });
    return s;
  }
  function designLink(s) { return OUJ.designUrl ? OUJ.designUrl + (OUJ.designUrl.indexOf('?') < 0 ? '?' : '&') + encode(s) : OUJ.shopUrl; }

  /* ---------- مسرح السبحة ---------- */
  function Stage(box, zoomable) {
    var z = el('<div class="oj-zoom"></div>'), turn = 0, cur; box.appendChild(z);
    this.show = function (s) {
      var id = ++turn, L = ['base_' + s.mat + '_' + s.n];
      if (s.thread !== 'dhahab') L.push('thread_' + s.thread + '_' + s.n);
      if (s.sp !== 'same') L.push('sp_' + s.sp + '_' + s.n);
      if (s.tas !== 'dhahab') L.push('tas_' + s.tas + '_' + s.n);
      var set = el('<div class="oj-set oj-out"></div>');
      var k = { 8: .85, 10: .92, 12: .98 }[s.mm] || .92; set.style.transform = 'scale(' + k + ')';
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', 'مسباح ' + label('mat', s.mat) + '، ' + s.n + ' خرزة، كركوشة ' + label('tas', s.tas));
      Promise.all(L.map(function (n) {
        var i = new Image(); i.alt = ''; i.src = A(n + '.webp'); set.appendChild(i);
        return new Promise(function (ok) { if (i.complete && i.naturalWidth) ok(); i.onload = ok; i.onerror = function () { i.remove(); ok(); }; });
      })).then(function () {
        if (id !== turn) return;
        var old = cur; cur = set; z.appendChild(set); set.offsetWidth; set.classList.remove('oj-out');
        if (old) setTimeout(function () { old.classList.add('oj-out'); setTimeout(function () { old.remove(); }, 380); }, 160);
      });
    };
    if (zoomable) {
      box.classList.add('oj-can'); var on = false;
      var at = function (e) { var r = box.getBoundingClientRect(); z.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; };
      box.addEventListener('click', function (e) { on = !on; at(e); z.style.transform = on ? 'scale(2.3)' : ''; box.classList.toggle('oj-in', on); });
      box.addEventListener('pointermove', function (e) { if (on) at(e); });
      box.addEventListener('pointerleave', function (e) { if (on && e.pointerType === 'mouse') { on = false; z.style.transform = ''; box.classList.remove('oj-in'); } });
    }
  }

  /* ---------- أزرار الاختيار ---------- */
  function Picker(k, state, change) {
    var f = field(k), root = el('<div class="oj-f"><p class="oj-l">' + f.name + '<span></span></p><div class="oj-c" role="group" aria-label="' + f.name + '"></div></div>');
    var row = root.querySelector('.oj-c'), out = root.querySelector('span'); if (k === 'mat') row.classList.add('oj-m');
    f.v.forEach(function (o) {
      var b = el('<button type="button"></button>'); b.dataset.v = o[0];
      if (k === 'mat') b.innerHTML = '<img alt="" src="' + A('bead_' + o[0] + '.webp') + '">' + o[1];
      else b.innerHTML = (o[2] ? '<i class="oj-y" style="--y:' + o[2] + '"></i>' : '') + o[1];
      b.addEventListener('click', function () { if (state[k] !== o[0]) { state[k] = o[0]; paint(); change(k); } });
      row.appendChild(b);
    });
    function paint() { [].forEach.call(row.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === state[k])); }); out.textContent = k === 'mat' ? label(k, state[k]) : ''; }
    paint(); root.paint = paint; root.row = row; return root;
  }

  /* ---------- الصفحة الرئيسية ---------- */
  var BAND = "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 230" fill="#C8A76A"><path d="M.5 0v230M45.5 0v230" stroke="#C8A76A" fill="none"/><g transform="translate(23 30)"><ellipse cy="6" rx="8" ry="6.4"/><ellipse cx="-10" cy="-3" rx="3" ry="4.2" transform="rotate(-24 -10 -3)"/><ellipse cx="-4" cy="-8" rx="3" ry="4.6"/><ellipse cx="4" cy="-8" rx="3" ry="4.6"/><ellipse cx="10" cy="-3" rx="3" ry="4.2" transform="rotate(24 10 -3)"/></g><g transform="translate(23 88)"><path d="M-1.6 18C-1 8-1 2-.4-6H1.6C1.6 2 1.6 8 2.6 18z"/><path d="M.5-7C-5-14-12-12-14-5-9-8-5-8 .5-6 6-8 10-8 15-5 13-12 6-14 .5-7zM.5-7C-4-9-11-5-11 3-8-2-4-4 .5-5 5-4 9-2 12 3 12-5 5-9 .5-7zM.5-8C-2-15-7-17-11-15-6-14-3-12 .5-7 4-12 7-14 12-15 8-17 3-15 .5-8z"/></g><path d="M23 128l5 5-5 5-5-5zM12 139l5 5-5 5-5-5zM34 139l5 5-5 5-5-5zM23 150l5 5-5 5-5-5z"/><path d="M8 212v-14h5v-8h5v-8h10v8h5v8h5v14H27v-7a4 4 0 0 0-8 0v7z"/></svg>') + "\")";

  function SOON(on) { return on ? '<span class="oj-soon">قريباً</span>' : ''; }
  function home(main) {
    if (document.getElementById('oj-home')) return;
    var s = decode();
    var small = window.innerWidth <= 800;
    var root = el('<div id="oj-home" class="oj">' +
      '<section class="oj-hero">' + (calm ? '<img src="' + A(small ? 'leopard-m.webp' : 'leopard.webp') + '" alt="النمر العربي">' :
        '<video muted playsinline autoplay preload="auto" poster="' + A(small ? 'leopard-m-first.webp' : 'leopard-first.webp') + '" aria-label="النمر العربي يمشي ثم يقف وينظر إليك" src="' + A(small ? 'leopard-m.mp4' : 'leopard.mp4') + '"></video>') +
      '<div class="oj-w"><div class="oj-hero-t"><h1><span>من العوجا </span><span>استلهمنا الاسم </span><span>ومن النمر العربي </span><span>استلهمنا الهيبة</span></h1>' +
      '<p>مسابيح سعودية تختارها جاهزة، أو تصمّمها بنفسك من أول خرزة إلى الكركوشة.</p>' +
      '<div class="oj-row"><a class="oj-btn" data-design>صمّم مسباحك</a><a class="oj-lnk" href="#oj-shop">شوف المجموعة</a></div></div></div></section>' +

      '<section class="oj-make" id="oj-make"><div class="oj-w"><div class="oj-make-t"><h2>مسباح فاتوران على ذوقك</h2>' +
      '<p>غيّر الخيط والكركوشة وشوفه قدامك. وبعدها كمّل عدد الخرز وحجمه والفواصل.</p>' +
      '<div class="oj-row"><a class="oj-btn oj-dark" data-design>كمّل التصميم</a></div></div><div class="oj-stage"></div></div></section>' +

      '<section class="oj-shop" id="oj-shop"><div class="oj-w"><div class="oj-head"><h2>زينة في المظهر وقيمة في الاقتناء</h2><a class="oj-lnk" href="' + OUJ.shopUrl + '">كل سبح الفاتوران</a></div>' +
      '<salla-products-slider source="' + OUJ.source + '"' + (OUJ.sourceValue ? " source-value='" + OUJ.sourceValue + "'" : '') + ' limit="8" slider-id="oj-products"></salla-products-slider>' +
      '</div></section>' +

      '<section class="oj-duo" id="oj-kit"><img loading="lazy" src="' + A('kit.webp') + '" alt="صندوق فيه خرز وخيط وفواصل وشاهد وكركوشة"><div class="oj-duo-t">' + SOON(OUJ.kitSoon) + '<h2>صندوق تركّب فيه مسباحك بيدك</h2>' +
      '<p>كل القطع مرتّبة في علبة وحدة. لك، أو هدية لشخص يحب يسوي أشياءه بنفسه.</p>' +
      '<ul class="oj-ticks"><li>خرز المسباح</li><li>خيط وفواصل</li><li>شاهد وكركوشة</li></ul>' +
      (OUJ.kitUrl && !OUJ.kitSoon ? '<div class="oj-row"><a class="oj-btn" href="' + OUJ.kitUrl + '">اطلب الصندوق</a></div>' : '') + '</div></section>' +

      '<section class="oj-duo oj-flip" id="oj-meet"><img loading="lazy" src="' + A('cafe.webp') + '" alt="مسباح فاتوران حول فنجال قهوة على طاولة خشب"><div class="oj-duo-t"><h2>المسباح يجمعنا</h2>' +
      '<ul class="oj-ev">' + OUJ.events.map(function (e) { return '<li><h3>' + e.name + SOON(e.soon) + '</h3><p>' + e.text + '</p>' + (e.url && !e.soon ? '<a class="oj-lnk" href="' + e.url + '">احجز مكانك</a>' : '') + '</li>'; }).join('') + '</ul>' +
      '<div class="oj-row"><a class="oj-btn oj-dark" href="' + OUJ.instagram + '">تابع المواعيد في إنستغرام</a></div></div></section>' +

      '<section class="oj-story" id="oj-story"><div class="oj-band"></div><div class="oj-w"><div class="oj-story-t"><h2>جذور سعودية، وهيبة لا تتكلّف</h2>' +
      '<p>عوج علامة سعودية متخصصة في السبح. أخذنا الاسم من العوجا، والهيبة من النمر العربي، ونقدّم المسباح اللي نعرفه من أهلنا بشكل يناسب يومنا.</p></div><img loading="lazy" src="' + A('ouj-art.webp') + '" alt="حروف OUJ مملوءة بمناظر من المملكة ويتقدمها النمر العربي"></div></section></div>');
    root.querySelector('.oj-band').style.backgroundImage = BAND;

    var st = new Stage(root.querySelector('.oj-stage'), false), box = root.querySelector('.oj-make-t');
    function links() { [].forEach.call(root.querySelectorAll('[data-design]'), function (a) { a.href = designLink(s); }); }
    ['thread', 'tas'].forEach(function (k) { box.insertBefore(Picker(k, s, function () { st.show(s); links(); }), box.lastElementChild); });
    links(); st.show(s);
    [].forEach.call(main.children, function (x) { if (x.tagName === 'SECTION') x.style.display = 'none'; }); // أقسام الثيم القديمة
    main.insertBefore(root, main.firstChild); main.classList.add('oj-on');
    var v = root.querySelector('video');
    if (v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () { v.poster = A(small ? 'leopard-m.webp' : 'leopard.webp'); v.load(); }); v.addEventListener('error', function () { v.replaceWith(el('<img src="' + A(small ? 'leopard-m.webp' : 'leopard.webp') + '" alt="النمر العربي">')); }); }
  }

  /* ---------- شاشة التحميل ---------- */
  function loader() {
    try { if (sessionStorage.getItem('oj-seen')) return; sessionStorage.setItem('oj-seen', '1'); } catch (e) { }
    if (!OUJ.loader || calm) return;
    var P = [], N = 33, h = '';
    for (var i = 0; i < 400; i++) { var t = i / 399 * 2 * Math.PI; P.push([50 + 40 * Math.sin(t) * Math.pow(Math.sin(t / 2), .9), 118 - 56 * (1 - Math.cos(t))]); }
    var L = [0]; for (i = 1; i < 400; i++) L[i] = L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    for (var b = 0, j = 0; b < N; b++) { var d = L[399] * (b + 1) / (N + 1); while (L[j] < d) j++; h += '<circle cx="' + P[j][0].toFixed(1) + '" cy="' + P[j][1].toFixed(1) + '" r="3.7" style="animation-delay:' + (b * 32) + 'ms"/>'; }
    h += '<rect x="47" y="119" width="6" height="21" rx="3" fill="#C8A76A"/><path d="M50 141v28M47 142l-2 26M53 142l2 26" stroke="#C8A76A" stroke-width="1.4"/>';
    var o = el('<div class="oj-load" aria-hidden="true"><svg viewBox="0 0 100 172">' + h + '</svg></div>');
    document.body.appendChild(o);
    setTimeout(function () { o.classList.add('oj-out'); setTimeout(function () { o.remove(); }, 480); }, 1350);
  }

  /* ---------- صفحة منتج «صمّم مسباحك» ---------- */
  function product() {
    var opts = document.querySelector('salla-product-options'); if (!opts || document.querySelector('.oj-form')) return !!opts;
    var boxes = opts.querySelectorAll('[data-option-id]'); if (!boxes.length) return false;
    var s = decode(), map = {}, syncing = false;
    FIELDS.forEach(function (f) {
      [].forEach.call(boxes, function (b) {
        var l = b.querySelector('.s-product-options-option-label b') || b.querySelector('label b') || b.querySelector('label'); if (!l || norm(l.textContent) !== norm(f.name)) return;
        var sel = b.querySelector('select'), items = {};
        if (sel) [].forEach.call(sel.options, function (o) { f.v.forEach(function (v) { if (match(o.textContent, v[1])) items[v[0]] = o; }); });
        else [].forEach.call(b.querySelectorAll('input[type=radio]'), function (r) {
          var w = r.parentNode, im = w.querySelector('img[alt]'), tx = w.querySelector('p, label div, label'), t = (im && im.alt) || (tx && tx.textContent) || ''; f.v.forEach(function (v) { if (match(t, v[1])) items[v[0]] = r; });
        });
        if (Object.keys(items).length) map[f.k] = { box: b, sel: sel, items: items };
      });
    });
    function match(text, want) { var a = norm(text).replace(/\(.*$/, '').trim(), w = norm(want); return a === w || a.indexOf(w + ' ') === 0; }
    var frm = opts.closest('form'), note = frm && frm.querySelector('[name=notes]');
    if (frm && !note) { note = el('<input type="hidden" name="notes">'); frm.appendChild(note); }
    // سلة تسمح بـ 100 تركيبة فقط، فالخيط والفواصل والكركوشة تنحفظ في ملاحظة المنتج
    function remember() { if (!note) return; note.value = KEYS.filter(function (k) { return !map[k] && k !== 'mat'; }).map(function (k) { return field(k).name + ': ' + label(k, s[k]); }).join('، '); }
    if (!map.n && !map.tas) return true; // المنتج ما فيه خياراتنا: نترك خيارات سلة كما هي
    function push(k) {
      var m = map[k]; if (!m) return; var it = m.items[s[k]]; if (!it) return; syncing = true;
      if (m.sel) { if (m.sel.value !== it.value) { m.sel.value = it.value; m.sel.dispatchEvent(new Event('change', { bubbles: true })); } }
      else if (!it.checked) it.click();
      syncing = false;
    }
    var stageBox = el('<div class="oj oj-pdp"><div class="oj-stage"></div><p class="oj-tip">اضغط على المسباح وشوفه عن قرب</p></div>');
    var st = new Stage(stageBox.firstChild, true), form = el('<div class="oj oj-form"></div>'), ui = {}, sum = el('<p class="oj-sum" aria-live="polite"></p>');
    function text() { sum.textContent = 'مسباح ' + label('mat', s.mat) + '، ' + s.n + ' خرزة ' + label('mm', s.mm) + '، خيط ' + label('thread', s.thread) + '، فواصل ' + label('sp', s.sp) + '، وكركوشة ' + label('tas', s.tas) + '.'; }
    function stock() { for (var k in map) if (ui[k]) [].forEach.call(ui[k].row.children, function (b) { b.disabled = !!map[k].items[b.dataset.v].disabled; }); }
    function changed(k) { push(k); remember(); st.show(s); text(); setTimeout(stock, 120); }
    KEYS.forEach(function (k) {
      if (field(k).v.length < 2) return;                     // قيمة وحدة: ما تحتاج اختيار
      if (map[k] && !map[k].items[s[k]]) s[k] = Object.keys(map[k].items)[0];
      ui[k] = Picker(k, s, changed); form.appendChild(ui[k]);
      if (!map[k]) return;
      [].slice.call(ui[k].row.children).forEach(function (b) { if (!map[k].items[b.dataset.v]) b.remove(); });
      map[k].box.classList.add('oj-nat');
      [].forEach.call(map[k].box.querySelectorAll('select,input'), function (i) { i.tabIndex = -1; });
      push(k);
    });
    remember();
    if (note && note.tagName === 'TEXTAREA') { note.closest('.collapse-content, div').classList.add('oj-nat'); var nb = frm.querySelector('[data-show^="note_"]'); if (nb) nb.style.display = 'none'; }
    form.appendChild(sum); text(); st.show(s); stock();
    opts.parentNode.insertBefore(form, opts);
    opts.addEventListener('change', function () { // لو تغيّر الخيار من سلة نفسها
      if (syncing) return;
      for (var k in map) for (var v in map[k].items) { var it = map[k].items[v]; if (map[k].sel ? map[k].sel.value === it.value : it.checked) if (s[k] !== v) { s[k] = v; if (ui[k]) ui[k].paint(); st.show(s); text(); } }
    });
    var gal = document.querySelector('.details-slider, .container--product-details salla-slider');
    if (gal) { gal.style.display = 'none'; gal.parentNode.style.overflow = 'visible'; gal.parentNode.insertBefore(stageBox, gal); } else form.parentNode.insertBefore(stageBox, form);
    return true;
  }

  /* ---------- تشغيل ---------- */
  function fonts() { if (!document.getElementById('oj-fonts')) { var l = document.createElement('link'); l.id = 'oj-fonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=El+Messiri:wght@500;600;700&display=swap'; document.head.appendChild(l); } }
  function isHome() { var S = window.salla; try { if (S && S.url && S.url.is_page) return S.url.is_page('index'); } catch (e) { } return document.body.classList.contains('index') || /^\/(ar|en)?\/?$/.test(location.pathname); }
  function isDesign() { if (!OUJ.designId) return false; if (new RegExp('/p' + OUJ.designId + '(\\D|$)').test(location.pathname)) return true; return !!document.getElementById('product-' + OUJ.designId); }
  function wait(fn, n) { if (!fn() && n > 0) setTimeout(function () { wait(fn, n - 1); }, 200); }
  // الهيدر: شعار عوج الذهبي، ورابط «صمّم مسباحك» أول القائمة
  function header() {
    [].forEach.call(document.querySelectorAll('.store-header .navbar-brand img'), function (i) { if (i.src.indexOf('logo.webp') < 0) { i.removeAttribute('srcset'); i.removeAttribute('data-src'); i.src = A('logo.webp'); i.classList.add('oj-logo'); } });
    var m = document.querySelector('.store-header .main-menu');
    if (!m) return false;
    if (OUJ.designUrl && !m.querySelector('.oj-nav')) m.insertBefore(el('<li class="oj-nav root-level"><a href="' + OUJ.designUrl + '"><span>صمّم مسباحك</span></a></li>'), m.firstChild);
    return true;
  }
  // لو المتجر على رابط فرعي (مثل معاينة سلة) نضيفه للروابط
  function base() {
    var a = document.querySelector('.store-header .navbar-brand'), h = a && a.getAttribute('href') || '';
    if (!/^https?:/.test(h)) return;
    var b = new URL(h).pathname.replace(/\/+$/, '');
    if (b) ['designUrl', 'shopUrl', 'kitUrl'].forEach(function (k) { if (OUJ[k].charAt(0) === '/' && OUJ[k].indexOf(b + '/') !== 0) OUJ[k] = b + OUJ[k]; });
  }
  // لين ترفع صورة المنتج في سلة: نعرض صورة المسباح بدل الصورة المكسورة
  function thumbs() {
    var want = norm('صمّم مسباحك');
    function fix(i) { if (i.tagName === 'IMG' && norm(i.alt) === want && !i.dataset.oj) { i.dataset.oj = '1'; i.src = 'https://cdn.jsdelivr.net/gh/mv-d/ouj-assets@a6af991f525a85d84dfab2b9a1bf03817363def9/assets/design.webp'; } }
    document.addEventListener('error', function (e) { if (e.target && e.target.tagName) fix(e.target); }, true);
    [].forEach.call(document.images, function (i) { if (i.complete && !i.naturalWidth && !i.getAttribute('data-src')) fix(i); });
  }
  function run() {
    base(); fonts(); wait(header, 40); thumbs();
    if (isHome()) { loader(); var m = document.getElementById('main-content') || document.querySelector('main'); if (m) home(m); }
    else if (isDesign()) wait(product, 60);
  }
  window.OUJ = { home: home, product: function () { wait(product, 60); }, loader: loader, fonts: fonts };
  if (cfg.manual) return;
  function start() { var S = window.salla; if (S && S.onReady) S.onReady(run); else run(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
