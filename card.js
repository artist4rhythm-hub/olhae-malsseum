function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// 올해의 말씀 v1.3 (2026-12-18) — 말씀 카드 그리기 · v1.3: 아주 오래된 폰 대비 (글자 나누기 방식, 그림 크기 줄여 그리기, 글꼴 기다리기)
// v1.2 — (v1.2: 옛 폰에서 도장 모양을 못 그리면 네모 도장만 그림)
// 처음 v1 — (수묵화 윗그림 + 한지 바탕 + 아트 글씨 + 도장)
(function () {
  var INK = '#1F1B16',
    SUB = '#4A433A';
  var SERIF = '"Gowun Batang", serif',
    BRUSH = '"Nanum Brush Script", "Gowun Batang", serif';
  var imgCache = {};
  function loadImg(src) {
    if (imgCache[src]) return imgCache[src];
    return imgCache[src] = new Promise(function (res, rej) {
      var i = new Image();
      i.onload = function () {
        return res(i);
      };
      i.onerror = rej;
      i.src = src;
    });
  }
  // 글꼴을 다 받은 뒤에 그리기. document.fonts 가 없는 옛 폰은 숨은 글자로 글꼴을 부르고 잠시 기다림
  var probeText = '';
  function wait(ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  }
  function fontsReady(_x) {
    return _fontsReady.apply(this, arguments);
  }
  function _fontsReady() {
    _fontsReady = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(sample) {
      var p, t, i, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            if (!(!document.fonts || !document.fonts.load)) {
              _context.n = 2;
              break;
            }
            p = document.getElementById('font-probe');
            if (!p) {
              p = document.createElement('div');
              p.id = 'font-probe';
              p.setAttribute('aria-hidden', 'true');
              p.style.cssText = 'position:absolute;left:-9999px;top:0;font-size:20px;white-space:nowrap;';
              p.innerHTML = '<span style="font-family:\'Nanum Brush Script\'"></span><span style="font-family:\'Gowun Batang\'"></span><b style="font-family:\'Gowun Batang\'"></b>';
              document.body.appendChild(p);
            }
            t = (sample || '말씀') + '0123456789·:올해의말씀';
            if (!(t !== probeText)) {
              _context.n = 1;
              break;
            }
            probeText = t;
            for (i = 0; i < p.childNodes.length; i++) p.childNodes[i].textContent = t;
            _context.n = 1;
            return wait(1600);
          case 1:
            return _context.a(2);
          case 2:
            _context.p = 2;
            _context.n = 3;
            return Promise.all([document.fonts.load('100px "Nanum Brush Script"', sample || '말씀'), document.fonts.load('400 40px "Gowun Batang"', sample || '말씀'), document.fonts.load('700 40px "Gowun Batang"', sample || '말씀')]);
          case 3:
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4]]);
    }));
    return _fontsReady.apply(this, arguments);
  } // 낱말 단위 줄바꿈 (낱말이 너무 길면 글자 단위)
  function wrap(ctx, words, maxW) {
    var lines = [];
    var cur = '';
    var _iterator = _createForOfIteratorHelper(words),
      _step;
    try {
      var _loop = function _loop() {
          var w = _step.value;
          var t = cur ? cur + ' ' + w : w;
          if (ctx.measureText(t).width <= maxW) {
            cur = t;
            return 0; // continue
          }
          if (cur) lines.push(cur);
          if (ctx.measureText(w).width <= maxW) {
            cur = w;
            return 0; // continue
          }
          var part = '';
          w.split('').forEach(function (ch) {
            if (ctx.measureText(part + ch).width > maxW) {
              lines.push(part);
              part = ch;
            } else part += ch;
          });
          cur = part;
        },
        _ret;
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        _ret = _loop();
        if (_ret === 0) continue;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (cur) lines.push(cur);
    return lines;
  }
  function drawSeal(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 100, size / 100);
    ctx.fillStyle = '#B23A2E';
    rr(ctx, 2, 2, 96, 96, 9);
    ctx.fill();
    ctx.strokeStyle = '#FBF3E6';
    ctx.lineWidth = 1.6;
    rr(ctx, 7.5, 7.5, 85, 85, 5);
    ctx.stroke();
    try {
      ctx.fillStyle = '#FBF3E6';
      ctx.fill(new Path2D(window.SEAL_PATH || ''));
    } catch (e) {}
    ctx.restore();
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function grain(ctx, W, H) {
    ctx.save();
    for (var i = 0; i < Math.round(W * H / 900); i++) {
      ctx.fillStyle = Math.random() < .5 ? 'rgba(120,95,60,.035)' : 'rgba(255,255,255,.05)';
      ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    ctx.restore();
  }
  function addrRow(ctx, x, y, s, text) {
    // y = 윗선, 높이 돌려줌
    var seal = 130 * s;
    drawSeal(ctx, x, y, seal);
    ctx.fillStyle = INK;
    ctx.font = "700 ".concat(50 * s, "px ").concat(SERIF);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(text, x + seal + 30 * s, y + seal / 2);
    return seal;
  }
  // ── 가로 흘림 / 한 구절 크게: 블록 목록을 만들어 높이를 재고, 아래에서부터 맞춰 그림
  function planFlow(ctx, o, s, maxW, big) {
    var pre = o.words.slice(0, o.emph ? o.emph[0] : 0),
      em = o.emph ? o.words.slice(o.emph[0], o.emph[1] + 1) : [],
      post = o.emph ? o.words.slice(o.emph[1] + 1) : o.words;
    var blocks = [];
    var gap = 44 * s;
    if (big) {
      if (em.length) {
        var fs = 430 * s;
        var t = em.join(' ');
        ctx.font = "".concat(fs, "px ").concat(BRUSH);
        var w = ctx.measureText(t).width;
        if (w > maxW * .96) fs = fs * maxW * .96 / w;
        blocks.push({
          k: 'em',
          lines: [t],
          fs: fs,
          lh: fs * 1.0,
          rot: [-3],
          ind: [0]
        });
      }
      ctx.font = "400 ".concat(46 * s, "px ").concat(SERIF);
      blocks.push({
        k: 'txt',
        lines: wrap(ctx, o.words, maxW),
        fs: 46 * s,
        lh: 46 * s * 1.85
      });
    } else {
      if (pre.length) {
        ctx.font = "400 ".concat(50 * s, "px ").concat(SERIF);
        blocks.push({
          k: 'txt',
          lines: wrap(ctx, pre, maxW),
          fs: 50 * s,
          lh: 50 * s * 1.7
        });
      }
      if (em.length) {
        var _fs = 250 * s;
        ctx.font = "".concat(_fs, "px ").concat(BRUSH);
        var lines = wrap(ctx, em, maxW * .86);
        blocks.push({
          k: 'em',
          lines: lines,
          fs: _fs,
          lh: _fs * 1.02,
          rot: lines.map(function (_, i) {
            return i % 2 ? 1.5 : -2;
          }),
          ind: lines.map(function (_, i) {
            return [0, 150, 60, 190][i % 4] * s;
          })
        });
      }
      if (post.length) {
        ctx.font = "400 ".concat(48 * s, "px ").concat(SERIF);
        blocks.push({
          k: 'txt',
          lines: wrap(ctx, post, maxW),
          fs: 48 * s,
          lh: 48 * s * 1.85
        });
      }
    }
    var h = 0;
    blocks.forEach(function (b) {
      return h += b.lines.length * b.lh;
    });
    h += gap * blocks.length + 130 * s;
    return {
      blocks: blocks,
      h: h,
      gap: gap
    };
  }
  function drawFlow(ctx, p, x, top, s, maxW, addr) {
    var y = top;
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    var _iterator2 = _createForOfIteratorHelper(p.blocks),
      _step2;
    try {
      var _loop2 = function _loop2() {
        var b = _step2.value;
        if (b.k === 'em') {
          ctx.font = "".concat(b.fs, "px ").concat(BRUSH);
          b.lines.forEach(function (ln, i) {
            ctx.save();
            ctx.translate(x + Math.min(b.ind[i], Math.max(0, maxW - ctx.measureText(ln).width)), y + b.lh * .8);
            ctx.rotate(b.rot[i] * Math.PI / 180);
            ctx.fillText(ln, 0, 0);
            ctx.restore();
            y += b.lh;
          });
        } else {
          ctx.font = "400 ".concat(b.fs, "px ").concat(SERIF);
          b.lines.forEach(function (ln) {
            ctx.fillText(ln, x, y + b.lh * .72);
            y += b.lh;
          });
        }
        y += p.gap;
      };
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        _loop2();
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    addrRow(ctx, x, y, s, addr);
  }
  // ── 세로쓰기: 오른쪽에서 왼쪽으로 줄을 세움
  function planVertical(ctx, o, s, colH) {
    var pre = o.words.slice(0, o.emph ? o.emph[0] : 0),
      em = o.emph ? o.words.slice(o.emph[0], o.emph[1] + 1) : [],
      post = o.emph ? o.words.slice(o.emph[1] + 1) : o.words;
    var cols = [];
    function add(words, fs, font, padTop) {
      var col = {
          chars: [],
          fs: fs,
          font: font,
          pad: padTop || 0
        },
        y = padTop || 0;
      var adv = fs * 1.06,
        sp = fs * .5;
      var _iterator3 = _createForOfIteratorHelper(words),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var _w = _step3.value;
          var chs = _w.split('');
          var need = chs.length * adv;
          if (y > (col.pad || 0) && y + need > colH) {
            cols.push(col);
            col = {
              chars: [],
              fs: fs,
              font: font,
              pad: 0
            };
            y = 0;
          }
          chs.forEach(function (ch) {
            if (y + adv > colH + 1) {
              cols.push(col);
              col = {
                chars: [],
                fs: fs,
                font: font,
                pad: 0
              };
              y = 0;
            }
            col.chars.push([ch, y]);
            y += adv;
          });
          y += sp;
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      if (col.chars.length) cols.push(col);
    }
    if (pre.length) add(pre, 46 * s, "400 ".concat(46 * s, "px ").concat(SERIF), 0);
    if (em.length) add(em, 190 * s, "".concat(190 * s, "px ").concat(BRUSH), 0);
    if (post.length) add(post, 44 * s, "400 ".concat(44 * s, "px ").concat(SERIF), 60 * s);
    var w = 0;
    cols.forEach(function (c) {
      c.w = c.fs * (c.fs > 100 * s ? 1.02 : 1.7);
      w += c.w;
    });
    var maxY = 0;
    cols.forEach(function (c) {
      return c.chars.forEach(function (ch) {
        maxY = Math.max(maxY, ch[1] + c.fs);
      });
    });
    return {
      cols: cols,
      w: w,
      maxY: maxY
    };
  }
  function drawVertical(ctx, p, right, top) {
    var x = right;
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    var _iterator4 = _createForOfIteratorHelper(p.cols),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var c = _step4.value;
        x -= c.w;
        ctx.font = c.font;
        var _iterator5 = _createForOfIteratorHelper(c.chars),
          _step5;
        try {
          for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
            var _step5$value = _slicedToArray(_step5.value, 2),
              ch = _step5$value[0],
              y = _step5$value[1];
            ctx.fillText(ch, x + c.w / 2, top + y);
          }
        } catch (err) {
          _iterator5.e(err);
        } finally {
          _iterator5.f();
        }
      }
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
  }
  function render(_x2, _x3) {
    return _render.apply(this, arguments);
  }
  function _render() {
    _render = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(canvas, o) {
      var tall, W, H, K, ctx, img, ah, off, c2, g, side, bottom, topLimit, maxW, avail, addr, base, s, p, i, _colH, colH, top, _s, _p, _i, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            tall = o.shape !== 'square';
            W = tall ? 1170 : 1080, H = tall ? 2532 : 1080;
            K = window.__OLD ? 0.7 : 1; // 옛 폰은 그림 크기를 줄여 그려야 멈추지 않음
            canvas.width = Math.round(W * K);
            canvas.height = Math.round(H * K);
            ctx = canvas.getContext('2d');
            ctx.setTransform(K, 0, 0, K, 0, 0);
            _context2.n = 1;
            return fontsReady(o.words.join(''));
          case 1:
            ctx.fillStyle = o.bg.paper || '#F6E8D5';
            ctx.fillRect(0, 0, W, H);
            grain(ctx, W, H);
            _context2.p = 2;
            _context2.n = 3;
            return loadImg(o.bg.src);
          case 3:
            img = _context2.v;
            ah = Math.round(W * img.naturalHeight / img.naturalWidth);
            off = document.createElement('canvas');
            off.width = W;
            off.height = ah;
            c2 = off.getContext('2d');
            c2.drawImage(img, 0, 0, W, ah);
            g = c2.createLinearGradient(0, 0, 0, ah);
            if (tall) {
              g.addColorStop(0, '#000');
              g.addColorStop(.72, '#000');
              g.addColorStop(1, 'transparent');
            } else {
              g.addColorStop(0, '#000');
              g.addColorStop(.48, '#000');
              g.addColorStop(.8, 'transparent');
            }
            c2.globalCompositeOperation = 'destination-in';
            c2.fillStyle = g;
            c2.fillRect(0, 0, W, ah);
            ctx.drawImage(off, 0, 0);
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t2 = _context2.v;
          case 5:
            side = tall ? 110 : 88, bottom = tall ? 400 : 78, topLimit = tall ? 840 : o.layout === 'vertical' ? 400 : 470;
            maxW = W - side * 2, avail = H - bottom - topLimit;
            addr = o.addr + ' · ' + o.year;
            base = tall ? 1 : .8;
            if (!(o.layout === 'vertical')) {
              _context2.n = 10;
              break;
            }
            s = tall ? base : .56;
            i = 0;
          case 6:
            if (!(i < 14)) {
              _context2.n = 9;
              break;
            }
            _colH = avail - 190 * s;
            p = planVertical(ctx, o, s, _colH);
            if (!(p.w <= maxW)) {
              _context2.n = 7;
              break;
            }
            return _context2.a(3, 9);
          case 7:
            s *= .92;
          case 8:
            i++;
            _context2.n = 6;
            break;
          case 9:
            colH = avail - 190 * s;
            top = H - bottom - 190 * s - Math.min(colH, p.maxY) - (tall ? 40 : 10);
            drawVertical(ctx, p, W - side, Math.max(topLimit, top));
            addrRow(ctx, side, H - bottom - 130 * s, s, addr);
            _context2.n = 15;
            break;
          case 10:
            _s = base;
            _i = 0;
          case 11:
            if (!(_i < 16)) {
              _context2.n = 14;
              break;
            }
            _p = planFlow(ctx, o, _s, maxW, o.layout === 'big');
            if (!(_p.h <= avail)) {
              _context2.n = 12;
              break;
            }
            return _context2.a(3, 14);
          case 12:
            _s *= .93;
          case 13:
            _i++;
            _context2.n = 11;
            break;
          case 14:
            drawFlow(ctx, _p, side, H - bottom - _p.h, _s, maxW, addr);
          case 15:
            if (tall) {
              ctx.fillStyle = SUB;
              ctx.font = "400 30px \"IBM Plex Sans KR\", sans-serif";
              ctx.textAlign = 'left';
              ctx.textBaseline = 'alphabetic';
              ctx.save();
              ctx.globalAlpha = .75;
              ctx.fillText(o.year + ' 올해의 말씀', side, H - bottom + 70);
              ctx.restore();
            }
          case 16:
            return _context2.a(2);
        }
      }, _callee2, null, [[2, 4]]);
    }));
    return _render.apply(this, arguments);
  }
  window.Card = {
    render: render
  };
})();
