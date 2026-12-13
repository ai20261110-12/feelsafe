/*
 * 1 홈 (03 구현 12차)
 * - 상태 카드 줄: 터치 · 트랙패드 · 키보드는 브라우저가 가로로 넘긴다.
 *   PC 마우스는 스크롤 막대가 숨겨져 넘길 방법이 없어 끌기(H1)와 휠(H2)을 더한다.
 */
(function () {
  'use strict';

  var strip = document.querySelector('.status-strip');
  if (!strip) return;

  var SNAP_CLASS = 'status-strip--free'; // 움직이는 동안 스냅을 끈다

  function canScroll(dir) {
    var max = strip.scrollWidth - strip.clientWidth;
    return dir > 0 ? strip.scrollLeft < max - 1 : strip.scrollLeft > 0;
  }

  /* ---------- H1 마우스 끌기 ---------- */
  var drag = null;

  strip.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, left: strip.scrollLeft, moved: false };
  });

  strip.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 4) return; // 작은 흔들림은 클릭으로 둔다
      drag.moved = true;
      strip.setPointerCapture(drag.id);
      strip.classList.add(SNAP_CLASS, 'status-strip--dragging');
    }
    strip.scrollLeft = drag.left - dx;
  });

  var justDragged = false;

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    justDragged = drag.moved;
    drag = null;
    strip.classList.remove('status-strip--dragging', SNAP_CLASS);
    window.setTimeout(function () { justDragged = false; }, 0);
  }

  // 끈 뒤에 따라오는 클릭은 무시한다
  strip.addEventListener('click', function (e) {
    if (!justDragged) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  strip.addEventListener('pointerup', endDrag);
  strip.addEventListener('pointercancel', endDrag);

  // 그림 · 글자를 끌어 옮기는 기본 동작을 막는다
  strip.addEventListener('dragstart', function (e) { e.preventDefault(); });

  /* ---------- H2 휠: 세로 휠을 가로로. 끝에 닿으면 페이지가 내려간다 ---------- */
  var wheelTimer = 0;

  strip.addEventListener('wheel', function (e) {
    if (e.ctrlKey) return; // 확대 · 축소는 그대로
    if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // 가로 휠 · Shift+휠은 브라우저에 맡김
    var delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? strip.clientWidth : 1);
    if (!canScroll(delta)) return;
    e.preventDefault();
    strip.classList.add(SNAP_CLASS);
    strip.scrollLeft += delta;
    window.clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(function () {
      strip.classList.remove(SNAP_CLASS);
    }, 150);
  }, { passive: false });
})();
