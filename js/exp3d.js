/* exp3d.js – movable 3D ring for the experience cards on about.html.
   Drag (mouse / finger) to rotate in any direction, use the arrow buttons or
   the keyboard arrows. Without JavaScript the cards simply stay a list. */
(function () {
  'use strict';
  var root = document.querySelector('.x3');
  if (!root) return;
  var stage = root.querySelector('.x3-stage'), ring = root.querySelector('.x3-ring');
  var cards = [].slice.call(root.querySelectorAll('.x3-card'));
  var n = cards.length;
  if (!n || !stage || !ring) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  var step = 360 / n, rotY = 0, rotX = -8, vY = 0, target = null, drag = null, hover = false, visible = true;
  var R = 300;
  function size() {
    var w = Math.min(300, Math.max(240, stage.clientWidth - 70));
    cards.forEach(function (c) { c.style.width = w + 'px'; c.style.left = (-w / 2) + 'px'; });
    R = Math.max(260, (w / 2 + 16) / Math.tan(Math.PI / n));
    cards.forEach(function (c, i) { c.style.transform = 'rotateY(' + i * step + 'deg) translateZ(' + R + 'px)'; });
  }
  function norm(a) { a = ((a + 180) % 360 + 360) % 360 - 180; return a; }
  function paint() {
    ring.style.transform = 'translateZ(' + (-R) + 'px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
    cards.forEach(function (c, i) {
      var a = Math.abs(norm(i * step + rotY));
      c.style.opacity = Math.max(0.12, Math.min(1, 1 - (a - 50) / 110));
      c.style.pointerEvents = a < 75 ? 'auto' : 'none';
      c.style.zIndex = a < 30 ? 2 : 1;
    });
  }
  function nearest() { return Math.round(rotY / step) * step; }
  function go(dir) { target = (target === null ? nearest() : target) + dir * -step; vY = 0; }

  root.classList.add('x3-on');
  size(); paint();
  addEventListener('resize', function () { size(); paint(); });

  stage.setAttribute('tabindex', '0');
  stage.setAttribute('role', 'group');
  stage.addEventListener('pointerdown', function (e) {
    if (e.target.closest('a')) return;
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
    target = null; vY = 0;
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    if (!drag.moved) { drag.moved = true; try { stage.setPointerCapture(e.pointerId); } catch (x) {} }
    rotY += dx * 0.35; vY = dx * 0.35;
    rotX = Math.max(-35, Math.min(25, rotX - dy * 0.2));
    drag.x = e.clientX; drag.y = e.clientY;
    paint();
  });
  function end() { if (drag) { drag = null; } }
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('mouseenter', function () { hover = true; });
  stage.addEventListener('mouseleave', function () { hover = false; });
  stage.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
  });
  var prev = root.querySelector('.x3-prev'), next = root.querySelector('.x3-next');
  if (prev) prev.addEventListener('click', function () { go(-1); });
  if (next) next.addEventListener('click', function () { go(1); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0.05 }).observe(stage);
  }
  function tick() {
    if (visible && !drag) {
      if (target !== null) {
        var d = target - rotY;
        if (Math.abs(d) < 0.15) { rotY = target; target = null; } else rotY += d * 0.12;
        paint();
      } else if (Math.abs(vY) > 0.02) {
        rotY += vY; vY *= 0.94; paint();
      } else if (!hover && !reduce) {
        rotY -= 0.12; paint();   /* slow auto-rotation, stops while the mouse is over the ring */
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
