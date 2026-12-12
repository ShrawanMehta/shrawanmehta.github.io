/* ==========================================================
   3d.js – additive 3D / modern layer for shrawanmehta.com
   - rotating 3D globe + particle network (fixed background canvas)
   - 3D tilt on cards and profile picture
   - scroll reveal and scroll progress bar
   Add to any page with ONE line before </body>:
     <script src="js/3d.js" defer></script>
   (it loads css/3d.css by itself if the page does not link it)
   It never changes layout, text, links or the social media icons.
   ========================================================== */
(function () {
  'use strict';
  if (window.__sm3d) return;
  window.__sm3d = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- make sure css/3d.css is loaded ---------- */
  var base = '';
  try {
    var cs = document.currentScript;
    if (cs) base = (cs.getAttribute('src') || '').replace(/js\/3d\.js.*$/, '');
  } catch (e) {}
  if (!document.querySelector('link[href$="css/3d.css"]')) {
    var lk = document.createElement('link');
    lk.rel = 'stylesheet';
    lk.href = base + 'css/3d.css';
    document.head.appendChild(lk);
  }

  /* ---------- scroll progress bar ---------- */
  var bar = document.createElement('div');
  bar.id = 'fx-progress';
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  }
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();

  /* ---------- scroll reveal ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('fx-in');
        io.unobserve(el);
        el.addEventListener('transitionend', function clear(ev) {
          if (ev.propertyName === 'opacity') {
            el.style.removeProperty('--fx-d');
            el.removeEventListener('transitionend', clear);
          }
        });
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.wrap:not(.top)').forEach(function (el, i) {
      el.classList.add('fx-rv');
      el.style.setProperty('--fx-d', (i % 4) * 70 + 'ms');
      io.observe(el);
    });
  }

  /* ---------- 3D tilt ---------- */
  function tilt(el, max, scale) {
    el.addEventListener('pointermove', function (e) {
      if (reduce || e.pointerType === 'touch') return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transform = 'perspective(1000px) rotateY(' + ((x - 0.5) * max * 2) + 'deg) rotateX(' +
        ((0.5 - y) * max * 2) + 'deg) scale(' + scale + ')';
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  }
  document.querySelectorAll('.card').forEach(function (c) { tilt(c, 9, 1.03); });
  document.querySelectorAll('.t').forEach(function (c) { tilt(c, 4, 1.01); });
  var ph = document.querySelector('.ph');
  if (ph) tilt(ph, 14, 1.04);

  /* ---------- background: particle network + rotating 3D globe ---------- */
  var cv = document.createElement('canvas');
  cv.id = 'fx3d';
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext('2d');
  if (!ctx) return;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, pts = [], mouse = { x: -999, y: -999 }, yaw = 0.9, tiltX = 0.35, sy = 0, t = 0;

  function size() {
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    var n = Math.min(70, Math.floor(W * H / 20000));
    for (var i = 0; i < n; i++) {
      pts.push({ x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, z: Math.random() * 1.3 + 0.5 });
    }
  }
  size();
  addEventListener('resize', size);
  addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  addEventListener('scroll', function () { sy = scrollY; }, { passive: true });

  /* globe geometry */
  var N = 1100, dots = [];
  for (var i = 0; i < N; i++) {
    var yy = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(1 - yy * yy), th = i * 2.399963;
    dots.push([Math.cos(th) * rr, yy, Math.sin(th) * rr]);
  }
  function ll(a, o) {
    a *= Math.PI / 180; o *= Math.PI / 180;
    return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)];
  }
  var P = { de: ll(49, 8.4), np: ll(26.5, 87.3), us: ll(40.7, -74), br: ll(-23.5, -46.6), za: ll(-26.2, 28),
    au: ll(-33.9, 151.2), cn: ll(31.2, 121.5), ae: ll(25.2, 55.3), 'in': ll(28.6, 77.2) };
  var arcs = [['de', 'np'], ['de', 'us'], ['de', 'br'], ['de', 'za'], ['de', 'cn'], ['np', 'au'], ['de', 'ae'], ['np', 'in']];

  function rot(p) {
    var cy = Math.cos(yaw), s = Math.sin(yaw), ct = Math.cos(tiltX), st = Math.sin(tiltX);
    var x = p[0] * cy + p[2] * s, z = -p[0] * s + p[2] * cy, y = p[1];
    return [x, y * ct - z * st, y * st + z * ct];
  }

  function draw() {
    t += 0.016;
    ctx.clearRect(0, 0, W, H);
    var i, j, a, b, d;

    /* cursor glow */
    if (mouse.x > -900) {
      var mg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
      mg.addColorStop(0, 'rgba(124,92,255,.10)'); mg.addColorStop(1, 'rgba(124,92,255,0)');
      ctx.fillStyle = mg; ctx.fillRect(mouse.x - 220, mouse.y - 220, 440, 440);
    }

    /* particles */
    pts.forEach(function (p) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.z, 0, 6.283); ctx.fillStyle = 'rgba(160,180,255,.5)'; ctx.fill();
    });
    for (i = 0; i < pts.length; i++) for (j = i + 1; j < pts.length; j++) {
      a = pts[i]; b = pts[j]; d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = 'rgba(124,92,255,' + (0.2 * (1 - d / 120)) + ')';
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    pts.forEach(function (p) {
      var dd = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dd < 150) {
        ctx.strokeStyle = 'rgba(34,211,238,' + (0.35 * (1 - dd / 150)) + ')';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    });

    /* globe: right side on desktop, top centre on phones, drifts with scroll */
    var R = Math.min(W, H) * (W < 800 ? 0.26 : 0.3);
    var cx = W < 800 ? W / 2 : W * 0.78;
    var cy = (W < 800 ? H * 0.2 : H * 0.42) - sy * 0.18;
    if (cy > -R * 1.5) {
      var g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.4);
      g.addColorStop(0, 'rgba(124,92,255,.20)'); g.addColorStop(0.7, 'rgba(34,211,238,.06)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.4, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fillStyle = 'rgba(10,14,36,.4)'; ctx.fill();
      ctx.strokeStyle = 'rgba(124,92,255,.45)'; ctx.lineWidth = 1.2; ctx.stroke();

      ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(120,150,255,.16)';
      var la, lo, p, q, on, X, Y;
      for (la = -60; la <= 60; la += 30) {
        ctx.beginPath(); on = false;
        for (lo = 0; lo <= 360; lo += 6) {
          p = ll(la, lo); q = rot(p);
          if (q[2] > 0) { X = cx + q[0] * R; Y = cy - q[1] * R; if (on) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); on = true; } else on = false;
        }
        ctx.stroke();
      }
      for (lo = 0; lo < 360; lo += 30) {
        ctx.beginPath(); on = false;
        for (la = -90; la <= 90; la += 6) {
          p = ll(la, lo); q = rot(p);
          if (q[2] > 0) { X = cx + q[0] * R; Y = cy - q[1] * R; if (on) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); on = true; } else on = false;
        }
        ctx.stroke();
      }
      for (var k = 0; k < N; k++) {
        var qd = rot(dots[k]);
        if (qd[2] > 0) { ctx.fillStyle = 'rgba(150,190,255,' + (0.12 + 0.55 * qd[2]) + ')'; ctx.fillRect(cx + qd[0] * R, cy - qd[1] * R, 1.3, 1.3); }
      }
      arcs.forEach(function (ar, idx) {
        var A = P[ar[0]], B = P[ar[1]];
        var dt = A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
        var om = Math.acos(Math.max(-1, Math.min(1, dt))), so = Math.sin(om) || 1, seg = [];
        for (var u = 0; u <= 40; u++) {
          var f = u / 40, s1 = Math.sin((1 - f) * om) / so, s2 = Math.sin(f * om) / so;
          var v = [A[0] * s1 + B[0] * s2, A[1] * s1 + B[1] * s2, A[2] * s1 + B[2] * s2];
          var lift = 1 + 0.28 * Math.sin(Math.PI * f) * Math.min(1, om / 1.5), qv = rot(v);
          seg.push([cx + qv[0] * R * lift, cy - qv[1] * R * lift, qv[2]]);
        }
        ctx.beginPath(); var o = false;
        seg.forEach(function (s) {
          if (s[2] > -0.05) { if (o) ctx.lineTo(s[0], s[1]); else ctx.moveTo(s[0], s[1]); o = true; } else o = false;
        });
        ctx.strokeStyle = idx % 2 ? 'rgba(34,211,238,.7)' : 'rgba(255,95,162,.65)'; ctx.lineWidth = 1.2; ctx.stroke();
        var pk = seg[Math.floor(((t * 0.35 + idx * 0.17) % 1) * 40)];
        if (pk && pk[2] > 0) { ctx.beginPath(); ctx.arc(pk[0], pk[1], 2.2, 0, 6.283); ctx.fillStyle = '#fff'; ctx.fill(); }
      });
      Object.keys(P).forEach(function (key) {
        var qm = rot(P[key]);
        if (qm[2] > 0) {
          var big = (key === 'de' || key === 'np'), pl = Math.sin(t * 3 + qm[0] * 4) * 0.5 + 0.5;
          var MX = cx + qm[0] * R, MY = cy - qm[1] * R;
          ctx.beginPath(); ctx.arc(MX, MY, big ? 4 : 2.6, 0, 6.283); ctx.fillStyle = big ? '#22d3ee' : '#b9a9ff'; ctx.fill();
          ctx.beginPath(); ctx.arc(MX, MY, (big ? 6 : 4) + pl * 6, 0, 6.283);
          ctx.strokeStyle = 'rgba(34,211,238,' + (0.5 * (1 - pl)) + ')'; ctx.lineWidth = 1; ctx.stroke();
        }
      });
    }
    yaw += 0.0028;
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
})();
