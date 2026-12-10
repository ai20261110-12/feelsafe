/*
 * 모든 화면 공용 (03 구현 7차, 02 설계 7차 P5 · P8 · P9 · P10)
 * 페이지 JS보다 먼저 불러온다. 페이지 JS는 window.FeelSafe를 쓴다.
 * - 뒤로 가기: 이전 화면, 없으면 data-back (02 설계 B9)
 * - 안내 문구: 같은 문구를 다시 알릴 수 있게 비웠다가 채운다
 * - 스위치 상태: 같은 탭 안에서만 화면끼리 공유 (sessionStorage, P9). 개인정보 · 입력 글자는 담지 않는다
 * - Header 알림 버튼: "준비 중" 안내 (P8)
 * - [data-fit="너비"]: 시안 좌표로 그린 그림을 좁은 화면에서 비율대로 줄인다 (P5)
 */
(function () {
  'use strict';

  var FS = window.FeelSafe = {};

  /* ---------- 안내 문구 ---------- */
  FS.announce = function (status, text) {
    if (!status) return;
    status.textContent = '';
    window.setTimeout(function () { status.textContent = text; }, 50);
  };

  // 누른 요소가 속한 카드 · 버튼 줄의 안내 줄
  FS.statusNear = function (from) {
    var box = from.closest('.set-card, .set__actions');
    return box && box.querySelector('.set-status');
  };

  /* ---------- 뒤로 가기 ---------- */
  var back = document.querySelector('[data-back]');
  if (back) {
    back.addEventListener('click', function () {
      if (window.history.length > 1) window.history.back();
      else window.location.href = back.getAttribute('data-back');
    });
  }

  /* ---------- 스위치 상태 (P9) ----------
   * data-switch 이름이 같으면 같은 설정이다 (5-1 보호자 알림 = 6-6 긴급 상황 공유 = "emergency")
   */
  var KEY = 'feelsafe.switches';

  function readState() {
    try { return JSON.parse(window.sessionStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }

  function writeState(state) {
    try { window.sessionStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { /* 저장할 수 없으면 이 화면에서만 바뀐다 */ }
  }

  var switches = document.querySelectorAll('[role="switch"][data-switch]');
  var saved = readState();
  switches.forEach(function (sw) {
    var name = sw.getAttribute('data-switch');
    if (typeof saved[name] === 'boolean') sw.setAttribute('aria-checked', saved[name] ? 'true' : 'false');
  });

  if (switches.length && window.MutationObserver) {
    new MutationObserver(function (records) {
      var state = readState();
      records.forEach(function (r) {
        if (!r.target.hasAttribute('data-switch')) return; // 라디오 칩 등은 담지 않는다
        state[r.target.getAttribute('data-switch')] = r.target.getAttribute('aria-checked') === 'true';
      });
      writeState(state);
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-checked'] });
  }

  FS.isSwitchOn = function (name) {
    var sw = document.querySelector('[role="switch"][data-switch="' + name + '"]');
    return sw ? sw.getAttribute('aria-checked') === 'true' : readState()[name] === true;
  };

  /* ---------- Header 알림 버튼 (P8) ---------- */
  var bell = document.querySelector('.app-header [data-bell]');
  if (bell) {
    var notice = document.createElement('p');
    notice.className = 'app-notice';
    notice.setAttribute('role', 'status');
    document.querySelector('.app').appendChild(notice);
    var timer = null;
    bell.addEventListener('click', function () {
      FS.announce(notice, '알림 화면은 아직 준비 중입니다.');
      window.clearTimeout(timer);
      timer = window.setTimeout(function () { notice.textContent = ''; }, 4000);
    });
  }

  /* ---------- 좁은 화면 맞춤 (P5) ----------
   * 그래프 · 인체 그림은 시안 좌표(원시값)로 그려서 너비만 줄이면 어긋난다. 통째로 비율대로 줄인다
   */
  var fits = document.querySelectorAll('[data-fit]');
  function fit() {
    fits.forEach(function (el) {
      el.style.zoom = '';
      var parent = el.parentElement;
      var cs = window.getComputedStyle(parent);
      var room = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var natural = parseFloat(el.getAttribute('data-fit'));
      if (room > 0 && room < natural) el.style.zoom = String(room / natural);
    });
  }
  FS.fit = fit; // 숨겨 둔 그래프를 보여 준 뒤 다시 부른다 (sensor.js)
  if (fits.length) {
    fit();
    window.addEventListener('resize', fit);
  }
})();
