/*
 * 3-0 신체 지도 (02 설계 3차)
 * - 라디오 그룹 3개: 보기(전면·후면), 신체 부위(E3), 기간(E6)
 * - 부위를 고르면 상세 카드를 바꾼다. 시안에 없는 수치는 지어내지 않는다 (E4·C3)
 * - 상태 기록: 버튼으로 이동(E7), 사진 고르기(E8), 저장 안내(E9)
 */
(function () {
  'use strict';

  var STATUS_WORD = { safe: '정상', warning: '주의', danger: '위험', none: '측정 불가' };
  var REPEAT = { sacrum: 4, 'r-hand': 3, 'l-hand': 3 }; // 반복 위험 부위 카드와 같은 값 (l-hand: 02 설계 8차 D2-6)
  var MAX_PHOTOS = 4; // E8

  var $ = function (id) { return document.getElementById(id); };
  var historyItems = Array.prototype.slice.call(document.querySelectorAll('#history-list .history-item'));

  /* ---------- 라디오 그룹 공통 (Chip 계약 4-2와 같은 키) ---------- */
  function setupRadioGroup(group, onChange) {
    var radios = Array.prototype.slice.call(group.querySelectorAll('[role="radio"]'));

    function select(radio, moveFocus) {
      radios.forEach(function (r) {
        var on = r === radio;
        r.setAttribute('aria-checked', on ? 'true' : 'false');
        r.tabIndex = on ? 0 : -1;
      });
      if (moveFocus) radio.focus();
      onChange(radio);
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
  }

  /* ---------- 보기: 전면 · 후면 그림 바꾸기 (03 구현 11차) ---------- */
  setupRadioGroup(document.querySelector('[data-group="view"]'), function (radio) {
    var front = radio.dataset.value === 'front';
    $('figure-back').hidden = front;
    $('figure-front').hidden = !front;
  });

  /* ---------- 신체 부위 → 상세 ---------- */
  function partName(part) {
    return part.getAttribute('aria-label').split(',')[0];
  }

  function partStatus(part) {
    var m = part.className.match(/part--(safe|warning|danger|none)/);
    return m ? m[1] : 'none';
  }

  function itemStatus(item) {
    var m = item.querySelector('.status-label').className.match(/status-label--(warning|danger)/);
    return m ? m[1] : 'safe';
  }

  function itemWhen(item) {
    return item.querySelector('.history-item__date').textContent + ' ' + item.querySelector('time').textContent;
  }

  function showDetail(part) {
    var id = part.dataset.part;
    var name = partName(part);
    var status = partStatus(part);
    var items = historyItems.filter(function (li) { return li.dataset.part === id; });
    var latest = items[0]; // 목록은 최신이 위
    var hasMetrics = id === 'sacrum';
    var side = part.closest('#figure-front') ? '전면' : '후면'; // S2

    $('detail-title').textContent = name;
    $('detail-caption').textContent = latest ? side + ' · 최근 발생 ' + itemWhen(latest) : side;

    var label = $('detail-status');
    label.className = 'status-label text-body-small-medium' + (status === 'safe' ? '' : ' status-label--' + status);
    label.textContent = STATUS_WORD[status];

    $('detail-metrics').hidden = !hasMetrics;
    $('detail-notice').hidden = !hasMetrics;

    var repeat = $('detail-repeat');
    repeat.hidden = hasMetrics || !REPEAT[id];
    if (REPEAT[id]) {
      repeat.children[0].textContent = REPEAT[id];
      repeat.children[1].textContent = '최근 7일 ' + REPEAT[id] + '회 반복';
    }

    var list = $('detail-history');
    list.innerHTML = '';
    if (!hasMetrics) {
      items.forEach(function (li) { list.appendChild(li.cloneNode(true)); });
    }
    list.hidden = hasMetrics || items.length === 0;
    $('detail-empty').hidden = items.length > 0;

    // 이력이 있는 부위만 상태를 기록한다
    $('detail-actions').hidden = !latest;
    $('record-caption').textContent = latest
      ? name + ' · ' + itemWhen(latest) + ' ' + STATUS_WORD[itemStatus(latest)] + ' 이후'
      : name;
  }

  setupRadioGroup($('figure-back'), showDetail);
  setupRadioGroup($('figure-front'), showDetail); // 같은 부위(팔 · 손 · 다리)는 같은 이력을 보여 준다 (S3)

  /* ---------- 위험 이력 기간 (E6: 오늘 = 12월 8일) ---------- */
  setupRadioGroup(document.querySelector('[data-group="period"]'), function (radio) {
    var todayOnly = radio.dataset.value === 'today';
    historyItems.forEach(function (li) {
      li.hidden = todayOnly && li.dataset.day !== '8';
    });
  });

  /* ---------- 상태 기록으로 이동 (E7) ---------- */
  $('go-record').addEventListener('click', function () {
    $('record-title').focus();
  });

  /* ---------- 사진 추가 (E8): 화면에만 보이고 보내지 않는다 ---------- */
  var photoList = $('photo-list');
  var addItem = photoList.querySelector('.photo-list__add');
  var input = $('photo-input');

  $('photo-add').addEventListener('click', function () {
    input.click();
  });

  input.addEventListener('change', function () {
    var file = input.files && input.files[0];
    input.value = '';
    if (!file || file.type.indexOf('image/') !== 0) return;

    var count = photoList.querySelectorAll('.photo-slot--filled').length + 1;
    var li = document.createElement('li');
    li.className = 'photo-slot photo-slot--filled';
    var img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = $('record-caption').textContent.split(' · ')[0] + ' 피부 사진 ' + count;
    li.appendChild(img);
    photoList.insertBefore(li, addItem);

    if (count >= MAX_PHOTOS) {
      addItem.hidden = true;
      $('record-title').focus();
    } else {
      $('photo-add').focus();
    }
  });

  /* ---------- 기록 저장 (E9): 저장할 곳이 없어 안내만 ---------- */
  $('record-save').addEventListener('click', function () {
    var status = $('record-status');
    status.textContent = '';
    window.setTimeout(function () {
      status.textContent = '기록을 저장했습니다.';
    }, 50);
  });
})();
