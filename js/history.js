/*
 * 4-1 기록 · 목록, 4-4 기록 · 통계·패턴 (02 설계 4차)
 * - 보기 칩: 목록/통계 전환, 주소 #stats로 유지 (F2)
 * - Date Row: 예시 데이터는 12월 8일뿐 (F3)
 * - 기간 칩: 4-1 요약 이름만 바꿈 (F4), 4-4 일별·월별은 예시 없음 (F12)
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var DAYS = ['일', '월', '화', '수', '목', '금', '토'];
  var TODAY = new Date(2026, 11, 8); // 기준일 12월 8일
  var TODAY_WEEKDAY = 2;             // 2026-12-08은 화요일 (02 설계 8차 D2-1, 시안 "(월)"을 고침)
  var state = { offset: 0, period: 'today' };

  /* ---------- 라디오 그룹 공통 (Chip 계약 4-2) ---------- */
  function setupRadioGroup(group, onChange) {
    var radios = Array.prototype.slice.call(group.querySelectorAll('[role="radio"]'));

    function select(radio, moveFocus) {
      radios.forEach(function (r) {
        var on = r === radio;
        r.setAttribute('aria-checked', on ? 'true' : 'false');
        r.tabIndex = on ? 0 : -1;
      });
      if (moveFocus) radio.focus();
      onChange(radio.dataset.value);
    }

    group.addEventListener('click', function (e) {
      var radio = e.target.closest('[role="radio"]');
      if (radio && group.contains(radio)) select(radio, false);
    });

    group.addEventListener('keydown', function (e) {
      var i = radios.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = radios[(i + 1) % radios.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = radios[(i - 1 + radios.length) % radios.length];
      else if (e.key === 'Home') next = radios[0];
      else if (e.key === 'End') next = radios[radios.length - 1];
      if (next) {
        e.preventDefault();
        select(next, true);
      }
    });

    return function (value) {
      radios.forEach(function (r) { if (r.dataset.value === value) select(r, false); });
    };
  }

  /* ---------- 보기: 목록 / 통계 ---------- */
  function showView(value) {
    var stats = value === 'stats';
    $('panel-list').hidden = stats;
    $('panel-stats').hidden = !stats;
    var url = location.pathname + location.search + (stats ? '#stats' : '');
    try { history.replaceState(null, '', url); } catch (err) { /* file:// 등 */ }
  }

  var selectView = setupRadioGroup(document.querySelector('[data-group="view"]'), showView);
  if (location.hash === '#stats') selectView('stats');

  /* ---------- 4-1 목록 ---------- */
  function renderList() {
    var d = new Date(TODAY);
    d.setDate(d.getDate() + state.offset);
    var isToday = state.offset === 0;
    // 요일은 "12월 8일 (화)"에서 센다 (실제 2026년 달력과 같다, 02 설계 8차 D2-1)
    var weekday = DAYS[(((TODAY_WEEKDAY + state.offset) % 7) + 7) % 7];
    $('day-label').textContent = (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + weekday + ')' + (isToday ? ' · 오늘' : '');

    var next = $('day-next');
    next.setAttribute('aria-disabled', isToday ? 'true' : 'false');
    next.querySelector('img').src = isToday ? 'assets/icons/next-day.svg' : 'assets/icons/prev-day.svg';

    // 예시 데이터는 12월 8일뿐 (F3)
    $('summary').hidden = !isToday;
    $('record-list').hidden = !isToday;
    $('record-empty').hidden = isToday;

    // 기간 칩: 이름만 바꾸고 숫자·목록은 12월 8일 4건 그대로 (F4)
    $('summary-detected').textContent = {
      today: '오늘 위험 감지',
      '7d': '최근 7일 위험 감지',
      '30d': '최근 30일 위험 감지'
    }[state.period];
  }

  $('day-prev').addEventListener('click', function () {
    state.offset -= 1;
    renderList();
  });

  $('day-next').addEventListener('click', function () {
    if (state.offset >= 0) return; // 오늘보다 뒤로는 갈 수 없다 (aria-disabled)
    state.offset += 1;
    renderList();
  });

  setupRadioGroup(document.querySelector('[data-group="list-period"]'), function (value) {
    state.period = value;
    renderList();
  });

  /* ---------- 4-4 통계: 예시 데이터는 주별뿐 (F12) ---------- */
  var weekCards = Array.prototype.slice.call(document.querySelectorAll('[data-stats-week]'));
  setupRadioGroup(document.querySelector('[data-group="stats-period"]'), function (value) {
    var week = value === 'week';
    weekCards.forEach(function (card) { card.hidden = !week; });
    $('stats-empty').hidden = week;
  });
})();
