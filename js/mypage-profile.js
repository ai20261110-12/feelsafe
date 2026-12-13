/*
 * 6-2 나의 안전 프로필 (02 설계 6차)
 * - 보기 칩 전면/후면: 라디오 그룹 (전면 그림은 03 구현 13차)
 * - 부위 버튼: 누르면 주의 부위로 고르거나 뺀다 (L6). 여러 개 고를 수 있다
 * - 전면 · 후면에 같이 있는 부위(손 · 팔 · 다리 등)는 같은 몸이라 함께 바뀐다
 */
(function () {
  'use strict';

  /* ---------- 부위 고르기 ---------- */
  var parts = Array.prototype.slice.call(document.querySelectorAll('.figure__body--select .part'));

  parts.forEach(function (part) {
    part.addEventListener('click', function () {
      var next = part.getAttribute('aria-pressed') === 'true' ? 'false' : 'true';
      parts.forEach(function (p) {
        if (p.dataset.part === part.dataset.part) p.setAttribute('aria-pressed', next);
      });
    });
  });

  /* ---------- 보기 칩 (화살표 · Home · End, 고른 칩만 Tab 순서에) ---------- */
  var group = document.querySelector('[data-group="view"]');
  var chips = Array.prototype.slice.call(group.querySelectorAll('[role="radio"]'));
  var back = document.getElementById('figure-back');
  var front = document.getElementById('figure-front');

  function select(chip, focus) {
    chips.forEach(function (c) {
      var on = c === chip;
      c.setAttribute('aria-checked', on ? 'true' : 'false');
      c.tabIndex = on ? 0 : -1;
    });
    if (focus) chip.focus();
    var isFront = chip.getAttribute('data-value') === 'front';
    back.hidden = isFront;
    front.hidden = !isFront;
  }

  chips.forEach(function (chip, i) {
    chip.addEventListener('click', function () { select(chip, false); });
    chip.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = chips[(i + 1) % chips.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = chips[(i - 1 + chips.length) % chips.length];
      else if (e.key === 'Home') next = chips[0];
      else if (e.key === 'End') next = chips[chips.length - 1];
      if (next) {
        e.preventDefault();
        select(next, true);
      }
    });
  });
})();
