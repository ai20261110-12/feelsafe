/*
 * 4-2 기록 상세 (02 설계 4차)
 * - 주소 ?id= 로 4-1 목록의 기록을 고른다. 없으면 엉치뼈 14:20 (시안 그대로)
 * - 시안에 상세가 없는 기록은 개요만 바꾸고 "상세 예시 데이터 없음"을 보여 준다 (F5)
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  /* 뒤로 가기는 js/common.js (03 구현 7차 P10) */


  /* ---------- 4-1 목록에 있는 나머지 기록 (목록 정보만) ---------- */
  var RECORDS = {
    'lhand-1105': { time: '11:05', part: '왼손', partId: 'l-hand', type: '저온', duration: ['25', '분'], state: '위험 종료', status: 'warning', statusText: '주의', done: false },
    'rhand-0905': { time: '09:05', part: '오른손', partId: 'r-hand', type: '고온', duration: ['3', '분'], state: '위험 종료', status: 'warning', statusText: '주의', done: true },
    'rhand-0740': { time: '07:40', part: '오른손', partId: 'r-hand', type: '충격', duration: ['1초 미만', ''], state: '위험 종료', status: 'warning', statusText: '주의', done: true }
  };

  var id = new URLSearchParams(window.location.search).get('id');
  var rec = id && RECORDS[id];
  if (!rec) return; // 엉치뼈 14:20: HTML 그대로

  $('detail-caption').textContent = '12월 8일 ' + rec.time + ' · ' + rec.part + ' · ' + rec.type;
  document.title = '기록 상세 ' + rec.part + ' ' + rec.time + ' - FeelSafe';

  // 그림: 고른 부위에 고리를 옮긴다
  var figure = $('figure');
  figure.querySelector('.part--selected').classList.remove('part--selected');
  figure.querySelector('[data-part="' + rec.partId + '"]').classList.add('part--selected');
  figure.setAttribute('aria-label', '후면 신체 그림, ' + rec.part + ' 표시');

  $('part-title').textContent = rec.part;
  var status = $('part-status');
  status.className = 'status-label status-label--' + rec.status + ' text-body-small-medium';
  status.textContent = rec.statusText;

  var tag = $('part-tag');
  tag.className = rec.done ? 'tag tag--done text-body-small-medium' : 'tag tag--need text-body-small-semibold';
  tag.textContent = rec.done ? '확인 완료' : '확인 필요';

  $('kv-type').textContent = rec.type;
  var duration = $('kv-duration');
  duration.children[0].textContent = rec.duration[0];
  duration.children[1].textContent = rec.duration[1];
  $('kv-state').textContent = rec.state;

  Array.prototype.forEach.call(document.querySelectorAll('[data-full]'), function (el) {
    el.hidden = true;
  });
  $('no-detail').hidden = false;
})();
