function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// 올해의 말씀 v1.3 (2026-12-18) — 아주 오래된 폰까지: 옛 문법으로 바꿔 올림(올릴 때 자동), 로그인 도구는 되는 폰에서만 불러옴, 난수 · 그림 저장 · 글자 크기 · 밝기를 옛 방식으로도,
//   글 상자 규격 통일(요약 칸 · 목록), 이 기기 정보 표시
// v1.2 (2026-12-17) — 구형 폰 대비: 묻는 창을 직접 만든 창으로, webp 를 못 읽으면 jpg, 저장이 안 되면 길게 눌러 저장, 오류를 화면에 표시
// v1.1 (2026-12-17) — 파일을 한 폴더에 모음(올리기 쉽게), 앱 전용 아이콘
// 무엇을: 성경 전체에서 한 해 말씀 한 절을 뽑고, 문맥과 함께 보고, 수묵화 말씀 카드로 저장한다.
// 로그인 없이도 쓰고, 구글로 로그인하면 내 말씀이 계정에 남고 함께하는 사람의 말씀도 뽑아 줄 수 있다.
(function () {
  'use strict';

  var $ = function $(id) {
    return document.getElementById(id);
  };
  var esc = function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
      }[c];
    });
  };
  var KEY = 'olhae-malsseum-v1';
  var BOOKS = [],
    PARA = [],
    TOTAL = 0;
  var textCache = {};
  var _st = load();
  var user = null,
    db = null,
    auth = null;
  var cur = null; // {pid, year}
  var saveT = null,
    pick = null;
  var OLD = !!window.__OLD; // index.html 이 옛 폰인지 살펴 정함 (주소 끝에 ?old=1 을 붙이면 새 폰에서도 옛 폰 방식)
  // 로그인 도구(Firebase)는 2017년 이후 브라우저에서만 돌아감 → 그보다 옛 폰은 로그인 없이 쓰기
  var FB_OK = !OLD && 'noModule' in document.createElement('script');
  function load() {
    try {
      return Object.assign({
        people: {
          me: {
            name: '',
            draws: {}
          }
        },
        set: {
          fs: '1',
          theme: 'auto'
        }
      }, JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch (e) {
      return {
        people: {
          me: {
            name: '',
            draws: {}
          }
        },
        set: {
          fs: '1',
          theme: 'auto'
        }
      };
    }
  }
  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(_st));
    } catch (e) {}
  }
  function targetYear() {
    var d = new Date();
    return d.getMonth() >= 10 ? d.getFullYear() + 1 : d.getFullYear();
  }
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(function () {
      return t.hidden = true;
    }, 2600);
  }
  function fbConfigured() {
    var c = window.FIREBASE_CONFIG;
    return !!(c && c.apiKey && !/여기에/.test(c.apiKey));
  }
  function fbReady() {
    return fbConfigured() && FB_OK;
  }
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = res;
      s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function loadFirebase() {
    return _loadFirebase.apply(this, arguments);
  }
  function _loadFirebase() {
    _loadFirebase = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var v;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            v = 'https://www.gstatic.com/firebasejs/10.12.5/';
            _context3.n = 1;
            return loadScript(v + 'firebase-app-compat.js');
          case 1:
            _context3.n = 2;
            return loadScript(v + 'firebase-auth-compat.js');
          case 2:
            _context3.n = 3;
            return loadScript(v + 'firebase-firestore-compat.js');
          case 3:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return _loadFirebase.apply(this, arguments);
  }
  var OLD_MSG = '이 폰은 오래되어 구글 로그인을 쓸 수 없어요. 뽑기와 카드 저장은 그대로 됩니다.';

  // ── 성경 자료
  function loadData() {
    return _loadData.apply(this, arguments);
  }
  function _loadData() {
    _loadData = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var _yield$Promise$all, _yield$Promise$all2, b, p;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return Promise.all([fetch('d-books.json').then(function (r) {
              return r.json();
            }), fetch('d-para.json').then(function (r) {
              return r.json();
            })]);
          case 1:
            _yield$Promise$all = _context4.v;
            _yield$Promise$all2 = _slicedToArray(_yield$Promise$all, 2);
            b = _yield$Promise$all2[0];
            p = _yield$Promise$all2[1];
            BOOKS = b;
            PARA = p;
            TOTAL = 0;
            BOOKS.forEach(function (x) {
              return x.c.forEach(function (n) {
                return TOTAL += n;
              });
            });
          case 2:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return _loadData.apply(this, arguments);
  }
  function bookText(_x) {
    return _bookText.apply(this, arguments);
  }
  function _bookText() {
    _bookText = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(b) {
      var _t, _t2;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            if (textCache[b]) {
              _context5.n = 2;
              break;
            }
            _t = textCache;
            _t2 = b;
            _context5.n = 1;
            return fetch('krv-' + String(b + 1).padStart(2, '0') + '.json').then(function (r) {
              return r.json();
            });
          case 1:
            _t[_t2] = _context5.v;
          case 2:
            return _context5.a(2, textCache[b]);
        }
      }, _callee5);
    }));
    return _bookText.apply(this, arguments);
  }
  function randomVerse() {
    var a = new Uint32Array(1);
    var n;
    var cr = window.crypto || window.msCrypto;
    do {
      if (cr && cr.getRandomValues) {
        cr.getRandomValues(a);
        n = a[0];
      } else n = Math.floor(Math.random() * 4294967296);
    } while (n >= Math.floor(4294967296 / TOTAL) * TOTAL);
    n %= TOTAL;
    for (var b = 0; b < BOOKS.length; b++) for (var c = 0; c < BOOKS[b].c.length; c++) {
      var k = BOOKS[b].c[c];
      if (n < k) return {
        b: b,
        c: c + 1,
        v: n + 1
      };
      n -= k;
    }
  }
  function addrOf(d) {
    return BOOKS[d.b].n + ' ' + d.c + (BOOKS[d.b].n === '시편' ? '편 ' : ':') + d.v + (BOOKS[d.b].n === '시편' ? '절' : '');
  }
  function ctxRange(d) {
    var bp = PARA[d.b][d.c - 1] || [1],
      n = BOOKS[d.b].c[d.c - 1];
    var s = 1,
      e = n;
    for (var i = 0; i < bp.length; i++) {
      if (bp[i] <= d.v) {
        s = bp[i];
        e = (bp[i + 1] || n + 1) - 1;
      }
    }
    if (e - s + 1 > 9) {
      s = Math.max(s, d.v - 3);
      e = Math.min(e, d.v + 3);
    }
    return [s, e];
  }

  // ── 사람 · 저장
  function person(pid) {
    return _st.people[pid];
  }
  function drawOf(pid, year) {
    var p = person(pid);
    return p && p.draws && p.draws[year];
  }
  function savePerson(pid) {
    persist();
    if (user && db) {
      var p = person(pid);
      db.collection('users').doc(user.uid).collection('people').doc(pid).set({
        name: p.name || '',
        draws: p.draws || {},
        at: Date.now()
      }).catch(function () {
        return toast('계정에 저장하지 못했어요. 이 기기에는 남아 있어요.');
      });
    }
  }
  function saveSettings() {
    persist();
    if (user && db) db.collection('users').doc(user.uid).set({
      set: _st.set
    }, {
      merge: true
    }).catch(function () {});
  }

  // ── 화면 이동
  function go(name) {
    ['home', 'word', 'mine', 'friends'].forEach(function (v) {
      return $('v-' + v).hidden = v !== name;
    });
    document.querySelectorAll('.tabs button').forEach(function (b) {
      return b.classList.toggle('on', b.dataset.go === name || name === 'word' && b.dataset.go === (cur && cur.pid !== 'me' ? 'friends' : cur && cur.from || 'home'));
    });
    window.scrollTo(0, 0);
    if (name === 'home') renderHome();
    if (name === 'mine') renderMine();
    if (name === 'friends') renderFriends();
  }
  var EMPTY = '<svg viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 50c12-14 20-20 30-20s14 10 24 10 16-8 30-18"/><path d="M14 56h68"/><circle cx="72" cy="14" r="6"/></svg>';
  function renderHome() {
    var y = targetYear(),
      d = drawOf('me', y),
      el = $('home-body');
    $('home-year').textContent = y + '년';
    if (d) {
      el.innerHTML = "<div class=\"cardbox\"><p class=\"eyebrow\">".concat(y, "\uB144\uC5D0 \uBC1B\uC740 \uB9D0\uC500</p><p class=\"addr\">").concat(esc(addrOf(d)), "</p>\n      <p class=\"pray\">").concat(esc((d.text || '').slice(0, 80)), "</p>\n      <button class=\"btn primary wide\" id=\"h-open\"><span class=\"ic\" aria-hidden=\"true\"><svg focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -960 960 960\"><path d=\"M248-300q53.57 0 104.28 12.5Q403-275 452-250v-427q-45-30-97.62-46.5Q301.76-740 248-740q-38 0-74.5 9.5T100-707v434q31-14 70.5-20.5T248-300Zm264 50q50-25 98-37.5T712-300q38 0 78.5 6t69.5 16v-429q-34-17-71.82-25-37.82-8-76.18-8-54 0-104.5 16.5T512-677v427Zm-44.5 77.5Q461-174 456-178q-47-29-99.85-45-52.84-16-108.15-16-36.54 0-71.77 9T106-208q-23.1 11-44.55-3Q40-225 40-251v-463q0-15 7-27.5T68-761q42-20 87.39-29.5 45.4-9.5 92.61-9.5 63 0 122.5 17T482-731q51-35 109.5-52T712-800q46.87 0 91.93 9.5Q849-781 891-761q14 7 21.5 19.5T920-714v463q0 27.89-22.5 42.45Q875-194 853-208q-34-14-69.23-22.5Q748.54-239 712-239q-54.27 0-106.14 16Q554-207 508-178q-5 4-11.5 5.5T482-171q-8 0-14.5-1.5ZM276-489Zm284-119q0-5.52 4.02-11.34 4.03-5.82 8.98-7.66 30-11 61.34-17 31.33-6 65.91-6 21.61 0 42.68 2.5T784-640q6 2 11 7.4 5 5.39 5 12.13 0 11.47-7.5 17.47-7.5 6-18.5 3-16.8-5-35.4-7.5Q720-610 700-610q-29 0-56 5.5T591-588q-14 5-22.5-.5T560-608Zm0 220q0-5.81 4.02-11.94 4.03-6.12 8.98-8.06 30-11 61.34-16.5 31.33-5.5 65.91-5.5 21.61 0 42.68 2.5T784-420q6 2 11 7.4 5 5.39 5 12.13 0 11.47-7.5 17.47-7.5 6-18.5 3-16.8-5-35.4-7.5Q720-390 700-390q-29 0-56 5t-53 16q-14 5-22.5 0t-8.5-19Zm0-110q0-5.52 4.02-11.34 4.03-5.82 8.98-7.66 30-11 61.34-17 31.33-6 65.91-6 21.61 0 42.68 2.5T784-530q6 2 11 7.4 5 5.39 5 12.13 0 11.47-7.5 17.47-7.5 6-18.5 3-16.8-5-35.4-7.5Q720-500 700-500q-29 0-56 5.5T591-478q-14 5-22.5-.5T560-498Z\"/></svg></span>\uB9D0\uC500\uACFC \uCE74\uB4DC \uBCF4\uAE30</button></div>");
      $('h-open').onclick = function () {
        return openWord('me', y, 'home');
      };
    } else {
      el.innerHTML = "<div class=\"cardbox\"><h3>\uBF51\uAE30 \uC804\uC5D0</h3>\n      <p class=\"pray\">\uC7A0\uC2DC \uB208\uC744 \uAC10\uACE0 \uAE30\uB3C4\uD574 \uC8FC\uC138\uC694.<br>\u201C\uC8FC\uB2D8, ".concat(y, "\uB144\uC5D0 \uBD99\uB4E4 \uB9D0\uC500\uC744 \uC8FC\uC635\uC18C\uC11C.<br>\uC5B4\uB5A4 \uB9D0\uC500\uC774\uB4E0 \uC8FC\uC2E0 \uADF8\uB300\uB85C \uBC1B\uACA0\uC2B5\uB2C8\uB2E4.\u201D</p>\n      <button class=\"btn red wide draw-btn\" id=\"h-draw\"><span class=\"ic\" aria-hidden=\"true\"><svg focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -960 960 960\"><path d=\"M467-172.5q-6-1.5-11-5.5-44-29-93.57-45.5Q312.87-240 260-240q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740v506q51-33 107-49.5T700-300q36 0 78.5 7t81.5 29v-505q9.89 3.75 19.44 7.87Q889-757 898-752q10 6 16 15.68 6 9.67 6 20.32v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-52.87 0-102.43 16.5Q548-207 504-178q-5 4-11 5.5t-13 1.5q-7 0-13-1.5ZM565-349q-8 6-16.5 2.5T540-360v-314q0-2.86 1-5.36 1-2.5 3-4.64l230-230q7-7 16.5-3.46T800-904v344q0 3-1.43 5.8T795-549L565-349Zm-145 85v-439q-34-19-79-28t-81-9q-47 0-87.5 10T100-704.47V-264q35-17 75.5-26.5t85-9.5q44.5 0 84.5 9.5t75 26.5Zm0 0v-439 439Z\"/></svg></span>\uAE30\uB3C4\uD588\uC5B4\uC694, \uB9D0\uC500\uC744 \uBC1B\uC744\uAC8C\uC694</button>\n      <p class=\"hint center\">\uC5B4\uB5A4 \uB9D0\uC500\uC774 \uB098\uC640\uB3C4 \uB2E4\uC2DC \uBF51\uC744 \uC218 \uC5C6\uC5B4\uC694. \uBB38\uB9E5\uACFC \uD568\uAED8 \uC77D\uACE0 \uD568\uAED8 \uB098\uB220\uC694.</p></div>");
      $('h-draw').onclick = function () {
        return doDraw('me', y, 'home');
      };
    }
  }
  function doDraw(_x2, _x3, _x4) {
    return _doDraw.apply(this, arguments);
  }
  function _doDraw() {
    _doDraw = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(pid, year, from) {
      var who, ok, host, v, t, text, words, d;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            if (!drawOf(pid, year)) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2, openWord(pid, year, from));
          case 1:
            who = pid === 'me' ? '' : person(pid).name + ' 님의 ';
            _context6.n = 2;
            return ask({
              title: who + year + '년 말씀 뽑기',
              msg: '한 번만 뽑을 수 있어요. 기도하셨다면 뽑을게요.',
              ok: '뽑기'
            });
          case 2:
            ok = _context6.v;
            if (ok) {
              _context6.n = 3;
              break;
            }
            return _context6.a(2);
          case 3:
            host = pid === 'me' ? $('home-body') : $('friends-body');
            host.innerHTML = '<div class="cardbox"><div class="ink-wait"><div class="ink-dot"></div></div><p class="hint center">말씀을 펼치는 중이에요</p></div>';
            v = randomVerse();
            _context6.n = 4;
            return bookText(v.b);
          case 4:
            t = _context6.v;
            text = t[v.c - 1][v.v - 1] || '';
            words = text.split(/\s+/).filter(Boolean);
            d = {
              b: v.b,
              c: v.c,
              v: v.v,
              ts: Date.now(),
              text: text,
              emph: words.length > 3 ? [0, Math.min(1, words.length - 1)] : [0, words.length - 1],
              bg: window.BGS[Math.floor(Math.random() * window.BGS.length)].id,
              layout: 'flow',
              shape: 'tall'
            };
            person(pid).draws = person(pid).draws || {};
            person(pid).draws[year] = d;
            savePerson(pid);
            _context6.n = 5;
            return new Promise(function (r) {
              return setTimeout(r, 1500);
            });
          case 5:
            openWord(pid, year, from, true);
          case 6:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return _doDraw.apply(this, arguments);
  } // ── 말씀 화면
  function openWord(_x5, _x6, _x7, _x8) {
    return _openWord.apply(this, arguments);
  }
  function _openWord() {
    _openWord = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(pid, year, from, fresh) {
      var d, _ctxRange, _ctxRange2, s, e, t, ch, h, v, line;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            cur = {
              pid: pid,
              year: year,
              from: from
            };
            d = drawOf(pid, year);
            if (d) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2, go('home'));
          case 1:
            go('word');
            pick = null;
            $('v-word').classList.toggle('unroll', !!fresh);
            $('w-eyebrow').textContent = year + '년, ' + (pid === 'me' ? person('me').name ? person('me').name + ' 님에게' : '나에게' : person(pid).name + ' 님에게') + ' 주신 말씀';
            $('w-addr').textContent = addrOf(d);
            _ctxRange = ctxRange(d), _ctxRange2 = _slicedToArray(_ctxRange, 2), s = _ctxRange2[0], e = _ctxRange2[1];
            $('w-ctx').textContent = '이 말씀의 문맥 · ' + BOOKS[d.b].n + ' ' + d.c + ':' + s + '–' + e;
            $('d-ctx-state').textContent = d.c + ':' + s + '–' + e;
            $('q-year').textContent = year;
            $('w-text').value = d.text || '';
            $('w-saved').textContent = '';
            _context7.n = 2;
            return bookText(d.b);
          case 2:
            t = _context7.v;
            ch = t[d.c - 1];
            h = '';
            for (v = s; v <= e; v++) {
              line = esc(ch[v - 1] || '');
              h += "<sup>".concat(v, "</sup>") + (v === d.v ? "<mark>".concat(line, "</mark> ") : line + ' ');
            }
            $('w-para').innerHTML = h;
            $('d-text-state').textContent = d.text === ch[d.v - 1] ? '개역한글' : '직접 고쳐 적음';
            setSeg('seg-shape', d.shape || 'tall');
            setSeg('seg-layout', d.layout || 'flow');
            renderWords();
            renderStrip();
            drawCard();
          case 3:
            return _context7.a(2);
        }
      }, _callee7);
    }));
    return _openWord.apply(this, arguments);
  }
  function words() {
    var d = drawOf(cur.pid, cur.year);
    return (d.text || '').split(/\s+/).filter(Boolean);
  }
  function renderWords() {
    var d = drawOf(cur.pid, cur.year),
      w = words();
    var em = d.emph;
    $('w-words').innerHTML = w.map(function (x, i) {
      return "<button data-i=\"".concat(i, "\" class=\"").concat(em && i >= em[0] && i <= em[1] ? 'on' : '', "\" aria-pressed=\"").concat(!!(em && i >= em[0] && i <= em[1]), "\">").concat(esc(x), "</button>");
    }).join('');
  }
  function renderStrip() {
    var d = drawOf(cur.pid, cur.year);
    $('bg-strip').innerHTML = window.BGS.map(function (b) {
      return "<button data-id=\"".concat(b.id, "\" class=\"").concat(b.id === d.bg ? 'on' : '', "\" aria-label=\"").concat(esc(b.name), " \uBC14\uD0D5\"><img src=\"").concat(b.src, "\" alt=\"\" loading=\"lazy\"></button>");
    }).join('');
    var b = window.BGS.find(function (x) {
      return x.id === d.bg;
    }) || window.BGS[0];
    $('bg-name').textContent = '· ' + b.name;
  }
  function setSeg(id, v) {
    document.querySelectorAll('#' + id + ' button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.v === String(v));
      b.setAttribute('aria-pressed', b.dataset.v === String(v));
    });
  }
  function cardOpts() {
    var d = drawOf(cur.pid, cur.year),
      w = words();
    var em = d.emph;
    if (em && em[0] >= w.length) em = null;
    if (em) em = [em[0], Math.min(em[1], w.length - 1)];
    var bg = window.BGS.find(function (x) {
      return x.id === d.bg;
    }) || window.BGS[0];
    return {
      shape: d.shape || 'tall',
      layout: d.layout || 'flow',
      words: w,
      emph: em,
      addr: addrOf(d),
      year: cur.year,
      bg: bg
    };
  }
  function drawCard() {
    return _drawCard.apply(this, arguments);
  }
  function _drawCard() {
    _drawCard = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var o, c;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            o = cardOpts();
            c = $('card');
            c.classList.toggle('square', o.shape === 'square');
            $('d-card-state').textContent = (o.shape === 'square' ? '정방형' : '세로형') + ' · ' + {
              flow: '가로 흘림',
              vertical: '세로쓰기',
              big: '한 구절 크게'
            }[o.layout];
            _context8.n = 1;
            return window.Card.render(c, o);
          case 1:
            return _context8.a(2);
        }
      }, _callee8);
    }));
    return _drawCard.apply(this, arguments);
  }
  function touch() {
    savePersonSoon();
  }
  function savePersonSoon() {
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      savePerson(cur.pid);
      $('w-saved').textContent = '저장했어요';
    }, 600);
  }
  function saveImage() {
    return _saveImage.apply(this, arguments);
  }
  function _saveImage() {
    _saveImage = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
      var o, who, name, cv, showShot;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _context0.n = 1;
            return drawCard();
          case 1:
            o = cardOpts();
            who = cur.pid === 'me' ? person('me').name || '나' : person(cur.pid).name;
            name = "\uC62C\uD574\uC758\uB9D0\uC500_".concat(cur.year, "_").concat(who, "_").concat(o.shape === 'square' ? '정방형' : '세로형', ".png");
            cv = $('card');
            showShot = function showShot() {
              try {
                $('shot-img').src = cv.toDataURL('image/jpeg', .92);
                $('shot').hidden = false;
              } catch (e) {
                toast('그림을 만들지 못했어요.');
              }
            };
            if (!(OLD || !cv.toBlob)) {
              _context0.n = 2;
              break;
            }
            return _context0.a(2, showShot());
          case 2:
            // 옛 폰: 그림을 띄워 길게 눌러 저장
            cv.toBlob(/*#__PURE__*/function () {
              var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(blob) {
                var file, a, ios, _t3;
                return _regenerator().w(function (_context9) {
                  while (1) switch (_context9.p = _context9.n) {
                    case 0:
                      if (blob) {
                        _context9.n = 1;
                        break;
                      }
                      return _context9.a(2, showShot());
                    case 1:
                      file = null;
                      try {
                        file = new File([blob], name, {
                          type: 'image/png'
                        });
                      } catch (e) {}
                      if (!(file && window.matchMedia && matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({
                        files: [file]
                      }))) {
                        _context9.n = 5;
                        break;
                      }
                      _context9.p = 2;
                      _context9.n = 3;
                      return navigator.share({
                        files: [file],
                        title: '올해의 말씀'
                      });
                    case 3:
                      return _context9.a(2);
                    case 4:
                      _context9.p = 4;
                      _t3 = _context9.v;
                      if (!(_t3 && _t3.name === 'AbortError')) {
                        _context9.n = 5;
                        break;
                      }
                      return _context9.a(2);
                    case 5:
                      a = document.createElement('a');
                      ios = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
                      if (!(ios || !('download' in a) || !window.URL || !URL.createObjectURL)) {
                        _context9.n = 6;
                        break;
                      }
                      return _context9.a(2, showShot());
                    case 6:
                      a.href = URL.createObjectURL(blob);
                      a.download = name;
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                      setTimeout(function () {
                        return URL.revokeObjectURL(a.href);
                      }, 4000);
                      toast('그림을 저장했어요.');
                    case 7:
                      return _context9.a(2);
                  }
                }, _callee9, null, [[2, 4]]);
              }));
              return function (_x1) {
                return _ref4.apply(this, arguments);
              };
            }(), 'image/png');
          case 3:
            return _context0.a(2);
        }
      }, _callee0);
    }));
    return _saveImage.apply(this, arguments);
  } // ── 내 말씀
  function renderMine() {
    var p = person('me'),
      ys = Object.keys(p.draws || {}).sort(function (a, b) {
        return b - a;
      }),
      el = $('mine-body');
    if (!ys.length) {
      el.innerHTML = "<div class=\"empty\">".concat(EMPTY, "<p>\uC544\uC9C1 \uBC1B\uC740 \uB9D0\uC500\uC774 \uC5C6\uC5B4\uC694.</p><button class=\"btn primary\" id=\"m-go\">\uB9D0\uC500 \uBF51\uC73C\uB7EC \uAC00\uAE30</button></div>");
      $('m-go').onclick = function () {
        return go('home');
      };
      return;
    }
    var ot = ys.filter(function (y) {
      return p.draws[y].b < 39;
    }).length;
    el.innerHTML = "<div class=\"sum\"><div class=\"sum-tile\"><b>".concat(ys.length, "</b><span>\uBC1B\uC740 \uB9D0\uC500</span></div><div class=\"sum-tile\"><b>").concat(ot, "</b><span>\uAD6C\uC57D</span></div><div class=\"sum-tile\"><b>").concat(ys.length - ot, "</b><span>\uC2E0\uC57D</span></div></div>\n    <div class=\"list\">") + ys.map(function (y) {
      var d = p.draws[y];
      return "<div class=\"item\"><div class=\"grow\"><p class=\"t1\">".concat(y, "\uB144</p><p class=\"t2\">").concat(esc(addrOf(d)), "</p><p class=\"t3\">").concat(esc(d.text || ''), "</p></div><button class=\"btn sm\" data-y=\"").concat(y, "\">\uBCF4\uAE30</button></div>");
    }).join('') + "</div>" + (user ? '' : '<p class="hint center after-note">' + (fbReady() ? '지금은 이 기기에만 저장돼요. 설정에서 구글로 로그인하면 계정에 남아요.' : '지금은 이 기기에만 저장돼요.') + '</p>');
    el.querySelectorAll('button[data-y]').forEach(function (b) {
      return b.onclick = function () {
        return openWord('me', +b.dataset.y, 'mine');
      };
    });
  }

  // ── 함께하는 사람들
  function friendIds() {
    return Object.keys(_st.people).filter(function (k) {
      return k !== 'me';
    }).sort(function (a, b) {
      return (person(a).order || 0) - (person(b).order || 0);
    });
  }
  function renderFriends() {
    var el = $('friends-body'),
      y = targetYear();
    if (!user) {
      el.innerHTML = "<div class=\"empty\">".concat(EMPTY, "<p>").concat(fbReady() ? '구글로 로그인하면 함께하는 사람의 말씀을 뽑아 주고 한곳에 모아 볼 수 있어요.' : fbConfigured() ? OLD_MSG : '로그인 기능은 준비 중이에요. 연결이 끝나면 여기서 함께하는 사람의 말씀을 뽑아 줄 수 있어요.', "</p>\n      ").concat(fbReady() ? '<button class="btn primary" id="f-login"><span class="ic" aria-hidden="true"><svg focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M511-120q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h269v-600H511q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h269q24 0 42 18t18 42v600q0 24-18 42t-42 18H511Zm-26-330H150q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h333l-81-81q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l133 133q9 9 9 21t-9 21L447-326q-8.8 9-20.9 8.5-12.1-.5-21.49-9.5-8.61-9-8.61-21.5t9-21.5l80-80Z"/></svg></span>구글로 로그인</button>' : '', "</div>");
      if ($('f-login')) $('f-login').onclick = login;
      return;
    }
    var ids = friendIds(),
      done = ids.filter(function (i) {
        return drawOf(i, y);
      }).length;
    el.innerHTML = "<div class=\"sum\"><div class=\"sum-tile\"><b>".concat(ids.length, "</b><span>\uB4F1\uB85D\uD55C \uC0AC\uB78C</span></div><div class=\"sum-tile\"><b>").concat(done, "</b><span>").concat(y, "\uB144 \uBC1B\uC74C</span></div><div class=\"sum-tile\"><b>").concat(ids.length - done, "</b><span>\uC544\uC9C1</span></div></div>\n    <div class=\"bar\" aria-hidden=\"true\"><i style=\"width:").concat(ids.length ? Math.round(done / ids.length * 100) : 0, "%\"></i></div>\n    <div class=\"row tools\"><button class=\"btn primary\" id=\"f-add\"><span class=\"ic\" aria-hidden=\"true\"><svg focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -960 960 960\"><path d=\"M730-530H630q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h100v-100q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v100h100q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H790v100q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-100Zm-478 7q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM40-220v-34q0-35 17.5-63.5T108-360q75-33 133.34-46.5t118.5-13.5Q420-420 478-406.5T611-360q33 15 51 43t18 63v34q0 24.75-17.62 42.37Q644.75-160 620-160H100q-24.75 0-42.37-17.63Q40-195.25 40-220Zm60 0h520v-34q0-16-9-30.5T587-306q-71-33-120-43.5T360-360q-58 0-107.5 10.5T132-306q-15 7-23.5 21.5T100-254v34Zm324.5-346.5Q450-592 450-631t-25.5-64.5Q399-721 360-721t-64.5 25.5Q270-670 270-631t25.5 64.5Q321-541 360-541t64.5-25.5ZM360-631Zm0 411Z\"/></svg></span>\uC0AC\uB78C \uB4F1\uB85D</button>\n    ").concat(ids.length ? '<button class="btn" id="f-print"><span class="ic" aria-hidden="true"><svg focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M302-120q-24.75 0-42.37-17.63Q242-155.25 242-180v-116H140q-24.75 0-42.37-17.63Q80-331.25 80-356v-186q0-45.05 30.5-75.53Q141-648 186-648h588q45.05 0 75.53 30.47Q880-587.05 880-542v186q0 24.75-17.62 42.37Q844.75-296 820-296H718v116q0 24.75-17.62 42.37Q682.75-120 658-120H302ZM140-356h102v-16q0-24.75 17.63-42.38Q277.25-432 302-432h356q24.75 0 42.38 17.62Q718-396.75 718-372v16h102v-186.21Q820-562 806.78-575q-13.23-13-32.78-13H186q-19.55 0-32.77 13.22Q140-561.55 140-542v186Zm518-292v-132H302v132h-60v-132q0-24.75 17.63-42.38Q277.25-840 302-840h356q24.75 0 42.38 17.62Q718-804.75 718-780v132h-60Zm81 155q12 0 21-9t9-21q0-12-9-21t-21-9q-12 0-21 9t-9 21q0 12 9 21t21 9Zm-81 313v-192H302v192h356ZM140-588h680-680Z"/></svg></span>말씀판 인쇄</button>' : '', "</div>\n    <div class=\"list\">") + (ids.length ? ids.map(function (i) {
      var p = person(i),
        d = drawOf(i, y);
      return "<div class=\"item\"><div class=\"grow\"><p class=\"t1\">".concat(esc(p.name), "</p>").concat(d ? "<p class=\"t2\">".concat(esc(addrOf(d)), "</p><p class=\"t3\">").concat(esc(d.text || ''), "</p>") : "<span class=\"chip\">".concat(y, "\uB144 \uB9D0\uC500 \uC544\uC9C1</span>"), "</div>\n        <button class=\"btn sm ").concat(d ? '' : 'primary', "\" data-p=\"").concat(i, "\">").concat(d ? '보기' : '뽑기', "</button><button class=\"icon-btn\" data-del=\"").concat(i, "\" aria-label=\"").concat(esc(p.name), " \uC9C0\uC6B0\uAE30\"><span class=\"ic\" aria-hidden=\"true\"><svg focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 -960 960 960\"><path d=\"M261-120q-24.75 0-42.37-17.63Q201-155.25 201-180v-570h-11q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h158q0-13 8.63-21.5 8.62-8.5 21.37-8.5h204q12.75 0 21.38 8.62Q612-822.75 612-810h158q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-11v570q0 24.75-17.62 42.37Q723.75-120 699-120H261Zm438-630H261v570h438v-570ZM418.5-274.63q8.5-8.62 8.5-21.37v-339q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v339q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63Zm166 0q8.5-8.62 8.5-21.37v-339q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v339q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63ZM261-750v570-570Z\"/></svg></span></button></div>");
    }).join('') : "<div class=\"empty\">".concat(EMPTY, "<p>\uC544\uC9C1 \uB4F1\uB85D\uD55C \uC0AC\uB78C\uC774 \uC5C6\uC5B4\uC694.</p></div>")) + "</div>";
    $('f-add').onclick = addFriend;
    if ($('f-print')) $('f-print').onclick = function () {
      return window.print();
    };
    el.querySelectorAll('button[data-p]').forEach(function (b) {
      return b.onclick = function () {
        var i = b.dataset.p;
        drawOf(i, y) ? openWord(i, y, 'friends') : doDraw(i, y, 'friends');
      };
    });
    el.querySelectorAll('button[data-del]').forEach(function (b) {
      return b.onclick = function () {
        return delFriend(b.dataset.del);
      };
    });
  }
  function addFriend() {
    return _addFriend.apply(this, arguments);
  }
  function _addFriend() {
    _addFriend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var name, id;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            _context1.n = 1;
            return ask({
              title: '사람 등록',
              msg: '말씀을 뽑아 줄 분의 이름을 적어 주세요.',
              label: '이름',
              input: true,
              ok: '등록'
            });
          case 1:
            name = _context1.v;
            if (name) {
              _context1.n = 2;
              break;
            }
            return _context1.a(2);
          case 2:
            id = 'p' + Date.now().toString(36);
            _st.people[id] = {
              name: name.trim().slice(0, 20),
              draws: {},
              order: Date.now()
            };
            savePerson(id);
            renderFriends();
          case 3:
            return _context1.a(2);
        }
      }, _callee1);
    }));
    return _addFriend.apply(this, arguments);
  }
  function delFriend(_x9) {
    return _delFriend.apply(this, arguments);
  }
  function _delFriend() {
    _delFriend = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(id) {
      var ok;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.n) {
          case 0:
            _context10.n = 1;
            return ask({
              title: person(id).name + ' 님 지우기',
              msg: '받은 말씀도 함께 지워져요. 되돌릴 수 없어요.',
              ok: '지우기'
            });
          case 1:
            ok = _context10.v;
            if (ok) {
              _context10.n = 2;
              break;
            }
            return _context10.a(2);
          case 2:
            delete _st.people[id];
            persist();
            if (user && db) db.collection('users').doc(user.uid).collection('people').doc(id).delete().catch(function () {});
            renderFriends();
          case 3:
            return _context10.a(2);
        }
      }, _callee10);
    }));
    return _delFriend.apply(this, arguments);
  } // ── 묻는 창
  function ask(_ref) {
    var title = _ref.title,
      msg = _ref.msg,
      label = _ref.label,
      input = _ref.input,
      ok = _ref.ok,
      value = _ref.value;
    return new Promise(function (res) {
      var d = $('dlg');
      $('dlg-title').textContent = title;
      $('dlg-msg').textContent = msg || '';
      $('dlg-ok').textContent = ok || '확인';
      $('dlg-lbl').hidden = $('dlg-in').hidden = !input;
      $('dlg-lbl').textContent = label || '';
      $('dlg-in').value = value || '';
      var done = function done(yes) {
        d.hidden = true;
        res(input ? yes && $('dlg-in').value.trim() ? $('dlg-in').value.trim() : null : yes);
      };
      $('dlg-ok').onclick = function () {
        return done(true);
      };
      $('dlg-cancel').onclick = function () {
        return done(false);
      };
      $('dlg-in').onkeydown = function (e) {
        if (e.key === 'Enter' || e.keyCode === 13) done(true);
      };
      d.hidden = false;
      if (input) try {
        $('dlg-in').focus();
      } catch (e) {}
    });
  }

  // ── 로그인 (구글) · 간단 가입
  function renderAcct() {
    var el = $('acct');
    if (!fbReady()) {
      el.innerHTML = '<p class="hint">' + (fbConfigured() ? OLD_MSG : '로그인 기능은 준비 중이에요. 지금은 이 기기에 저장돼요.') + '</p>';
      return;
    }
    if (user) {
      el.innerHTML = "<p><b>".concat(esc(person('me').name || user.displayName || ''), "</b> <span class=\"hint\">").concat(esc(user.email || ''), "</span></p><div class=\"row\"><button class=\"btn sm\" id=\"a-name\">\uC774\uB984 \uBC14\uAFB8\uAE30</button><button class=\"btn sm\" id=\"a-out\">\uB85C\uADF8\uC544\uC6C3</button></div>");
      $('a-out').onclick = function () {
        return auth.signOut();
      };
      $('a-name').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var n;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return ask({
                title: '이름 바꾸기',
                label: '이름',
                input: true,
                value: person('me').name
              });
            case 1:
              n = _context.v;
              if (n) {
                person('me').name = n.slice(0, 20);
                savePerson('me');
                renderAcct();
              }
            case 2:
              return _context.a(2);
          }
        }, _callee);
      }));
    } else {
      el.innerHTML = '<p class="hint">로그인하면 내 말씀이 계정에 남고, 함께하는 사람의 말씀도 뽑아 줄 수 있어요.</p><button class="btn primary" id="a-in"><span class="ic" aria-hidden="true"><svg focusable="false" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M511-120q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h269v-600H511q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h269q24 0 42 18t18 42v600q0 24-18 42t-42 18H511Zm-26-330H150q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h333l-81-81q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l133 133q9 9 9 21t-9 21L447-326q-8.8 9-20.9 8.5-12.1-.5-21.49-9.5-8.61-9-8.61-21.5t9-21.5l80-80Z"/></svg></span>구글로 로그인</button>';
      $('a-in').onclick = login;
    }
  }
  function login() {
    if (!auth) return toast('로그인 기능은 준비 중이에요.');
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) {
      if (e && e.code !== 'auth/popup-closed-by-user') toast('로그인하지 못했어요. 다시 해 주세요.');
    });
  }
  function onUser(_x0) {
    return _onUser.apply(this, arguments);
  }
  function _onUser() {
    _onUser = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(u) {
      var ref, snap, n, ps, cloud, localMe, me, v, _t4;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            user = u;
            if (!u) {
              _context11.n = 10;
              break;
            }
            _context11.p = 1;
            ref = db.collection('users').doc(u.uid);
            _context11.n = 2;
            return ref.get();
          case 2:
            snap = _context11.v;
            if (snap.exists) {
              _context11.n = 5;
              break;
            }
            _context11.n = 3;
            return ask({
              title: '처음 오셨네요',
              msg: '카드와 말씀판에 쓸 이름만 정하면 가입이 끝나요.',
              label: '이름',
              input: true,
              value: person('me').name || u.displayName || '',
              ok: '시작하기'
            });
          case 3:
            n = _context11.v;
            person('me').name = (n || u.displayName || '').slice(0, 20);
            _context11.n = 4;
            return ref.set({
              email: u.email || '',
              joined: Date.now(),
              set: _st.set
            });
          case 4:
            _context11.n = 6;
            break;
          case 5:
            if (snap.data().set) {
              _st.set = Object.assign(_st.set, snap.data().set);
              applySettings();
            }
          case 6:
            _context11.n = 7;
            return ref.collection('people').get();
          case 7:
            ps = _context11.v;
            cloud = {};
            ps.forEach(function (d) {
              return cloud[d.id] = d.data();
            });
            // 합치기: 계정에 있는 것이 먼저, 이 기기에서 뽑은 내 말씀은 계정에 없을 때만 올림
            localMe = person('me');
            me = cloud.me || {
              name: localMe.name,
              draws: {}
            };
            me.name = me.name || localMe.name || '';
            me.draws = me.draws || {};
            Object.keys(localMe.draws || {}).forEach(function (y) {
              if (!me.draws[y]) me.draws[y] = localMe.draws[y];
            });
            _st.people = Object.assign({}, cloud, {
              me: me
            });
            savePerson('me');
            _context11.n = 9;
            break;
          case 8:
            _context11.p = 8;
            _t4 = _context11.v;
            toast('계정 자료를 불러오지 못했어요.');
          case 9:
            _context11.n = 11;
            break;
          case 10:
            Object.keys(_st.people).forEach(function (k) {
              if (k !== 'me') delete _st.people[k];
            });
            persist();
          case 11:
            renderAcct();
            v = ['home', 'mine', 'friends'].find(function (x) {
              return !$('v-' + x).hidden;
            });
            if (v) go(v);
          case 12:
            return _context11.a(2);
        }
      }, _callee11, null, [[1, 8]]);
    }));
    return _onUser.apply(this, arguments);
  } // ── 보기 설정
  function applySettings() {
    document.documentElement.style.fontSize = Math.round(16 * parseFloat(_st.set.fs || '1')) + 'px';
    // 옛 폰은 색 바꾸기(어둡게)를 못 해서 밝게만
    var canTheme = !!(window.CSS && CSS.supports && CSS.supports('color', 'var(--x)'));
    $('sec-theme').hidden = !canTheme;
    var dark = canTheme && (_st.set.theme === 'dark' || _st.set.theme !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.querySelector('meta[name=theme-color]').content = dark ? '#1C1915' : '#F4EFE4';
    setSeg('seg-font', _st.set.fs || '1');
    setSeg('seg-theme', _st.set.theme || 'auto');
  }

  // ── 시작
  function bind() {
    document.querySelectorAll('.tabs button').forEach(function (b) {
      return b.onclick = function () {
        return go(b.dataset.go);
      };
    });
    $('word-back').onclick = function () {
      return go(cur && cur.from || 'home');
    };
    $('btn-set').onclick = function () {
      $('sheet').hidden = $('sheet-bg').hidden = false;
      renderAcct();
    };
    $('btn-set-x').onclick = $('sheet-bg').onclick = function () {
      $('sheet').hidden = $('sheet-bg').hidden = true;
    };
    $('seg-font').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      _st.set.fs = b.dataset.v;
      applySettings();
      saveSettings();
    };
    $('seg-theme').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      _st.set.theme = b.dataset.v;
      applySettings();
      saveSettings();
    };
    $('seg-shape').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      drawOf(cur.pid, cur.year).shape = b.dataset.v;
      setSeg('seg-shape', b.dataset.v);
      drawCard();
      touch();
    };
    $('seg-layout').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      drawOf(cur.pid, cur.year).layout = b.dataset.v;
      setSeg('seg-layout', b.dataset.v);
      drawCard();
      touch();
    };
    $('bg-strip').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      drawOf(cur.pid, cur.year).bg = b.dataset.id;
      renderStrip();
      drawCard();
      touch();
    };
    $('w-words').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var i = +b.dataset.i,
        d = drawOf(cur.pid, cur.year);
      if (pick === null) {
        d.emph = [i, i];
        pick = i;
      } else {
        d.emph = [Math.min(pick, i), Math.max(pick, i)];
        pick = null;
      }
      renderWords();
      drawCard();
      touch();
    };
    $('w-text').oninput = function () {
      var d = drawOf(cur.pid, cur.year);
      d.text = $('w-text').value.replace(/\s+/g, ' ').trim();
      var w = words();
      d.emph = w.length > 3 ? [0, 1] : w.length ? [0, w.length - 1] : null;
      pick = null;
      $('d-text-state').textContent = '직접 고쳐 적음';
      renderWords();
      clearTimeout(drawCard.t);
      drawCard.t = setTimeout(drawCard, 300);
      touch();
    };
    $('w-reset').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var d, t;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            d = drawOf(cur.pid, cur.year);
            _context2.n = 1;
            return bookText(d.b);
          case 1:
            t = _context2.v;
            d.text = t[d.c - 1][d.v - 1];
            savePerson(cur.pid);
            openWord(cur.pid, cur.year, cur.from);
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    $('btn-save').onclick = saveImage;
    $('shot-x').onclick = function () {
      $('shot').hidden = true;
      $('shot-img').removeAttribute('src');
    };
    try {
      var mq = matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', applySettings);else if (mq.addListener) mq.addListener(applySettings);
    } catch (e) {}
    // <details> 를 모르는 브라우저: 누르면 열고 닫기
    if (!('open' in document.createElement('details'))) {
      document.querySelectorAll('details>summary').forEach(function (s) {
        s.onclick = function (e) {
          e.preventDefault();
          var d = s.parentNode;
          if (d.hasAttribute('open')) d.removeAttribute('open');else d.setAttribute('open', '');
        };
      });
    }
  }
  // ── 구형 폰 살피기: 간격(gap) · webp 그림을 아는지 확인하고, 모르면 다른 방법으로
  function showErr(m) {
    if (window.__showErr) window.__showErr(m);
  }
  // 이 기기 정보 (설정 서랍에 보여 줌 · 문제가 생겼을 때 화면을 찍어 보내면 바로 알 수 있게)
  function deviceInfo() {
    var u = navigator.userAgent;
    var m;
    var os = (m = u.match(/OS (\d+)_(\d+)/)) && /iP(hone|ad|od)/.test(u) ? 'iOS ' + m[1] + '.' + m[2] : (m = u.match(/Android ([\d.]+)/)) ? '안드로이드 ' + m[1] : /Mac OS X/.test(u) ? '맥' : /Windows/.test(u) ? '윈도우' : '기타';
    var br = (m = u.match(/SamsungBrowser\/([\d.]+)/)) ? '삼성 인터넷 ' + m[1] : (m = u.match(/KAKAOTALK/)) ? '카카오톡' : (m = u.match(/NAVER/)) ? '네이버' : (m = u.match(/(?:Chrome|CriOS)\/(\d+)/)) ? '크롬 ' + m[1] : (m = u.match(/Version\/([\d.]+).*Safari/)) ? '사파리 ' + m[1] : '기타';
    return os + ' · ' + br + ' · 화면 ' + window.innerWidth + '×' + window.innerHeight + ' · ' + (OLD ? '옛 폰 방식' : '일반 방식');
  }
  function checkWebp() {
    return new Promise(function (res) {
      var i = new Image();
      i.onload = function () {
        return res(i.width === 1);
      };
      i.onerror = function () {
        return res(false);
      };
      i.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';
      setTimeout(function () {
        return res(false);
      }, 1500);
    });
  }
  function start() {
    return _start.apply(this, arguments);
  }
  function _start() {
    _start = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
      var _t5, _t6, _t7;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            window.addEventListener('unhandledrejection', function (e) {
              return showErr(String(e.reason && e.reason.message || e.reason || ''));
            });
            if (window.__pendErr) showErr(window.__pendErr);
            _t5 = OLD;
            if (_t5) {
              _context12.n = 2;
              break;
            }
            _context12.n = 1;
            return checkWebp();
          case 1:
            _t5 = !_context12.v;
          case 2:
            if (!_t5) {
              _context12.n = 3;
              break;
            }
            window.BGS.forEach(function (b) {
              return b.src = b.src.replace('.webp', '.jpg');
            });
          case 3:
            try {
              $('dev-info').textContent = deviceInfo();
            } catch (e) {}
            applySettings();
            bind();
            _context12.p = 4;
            _context12.n = 5;
            return loadData();
          case 5:
            _context12.n = 7;
            break;
          case 6:
            _context12.p = 6;
            _t6 = _context12.v;
            $('home-body').innerHTML = '<div class="empty"><p>성경 자료를 불러오지 못했어요. 인터넷을 확인하고 다시 열어 주세요.</p></div>';
            return _context12.a(2);
          case 7:
            go('home');
            renderAcct();
            if (!fbReady()) {
              _context12.n = 11;
              break;
            }
            _context12.p = 8;
            _context12.n = 9;
            return loadFirebase();
          case 9:
            firebase.initializeApp(window.FIREBASE_CONFIG);
            auth = firebase.auth();
            db = firebase.firestore();
            auth.onAuthStateChanged(onUser);
            _context12.n = 11;
            break;
          case 10:
            _context12.p = 10;
            _t7 = _context12.v;
          case 11:
            if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
          case 12:
            return _context12.a(2);
        }
      }, _callee12, null, [[8, 10], [4, 6]]);
    }));
    return _start.apply(this, arguments);
  }
  window.__app = {
    st: function st() {
      return _st;
    },
    go: go,
    openWord: openWord,
    randomVerse: randomVerse,
    targetYear: targetYear,
    ctxRange: ctxRange
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);else start();
})();
