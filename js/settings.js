/*
 * 5-1 설정 · 5-4 블루투스 끄기 확인 시트 (02 설계 5차)
 * - 스위치: 줄 전체가 role="switch" 버튼 (Settings Row · Toggle 계약 4-1)
 * - 알림 방식은 최소 하나 (H4), 블루투스 끄기는 시트를 거침 (H2·H3)
 * - 보호자 알림은 6-9 동의 시트를 거친다: js/consent.js (02 설계 6차 L4)
 * - 하위 화면이 없는 줄은 "준비 중" 안내 (H8)
 */
(function () {
  'use strict';

  /* 카드 아래 안내 줄에 문구를 넣는다. 같은 문구를 다시 알릴 수 있게 비웠다가 채운다 */
  function announce(from, text) { window.FeelSafe.announce(window.FeelSafe.statusNear(from), text); }

  function isOn(sw) { return sw.getAttribute('aria-checked') === 'true'; }
  function setOn(sw, on) { sw.setAttribute('aria-checked', on ? 'true' : 'false'); }

  /* ---------- 5-4 시트 ---------- */
  var sheet = document.getElementById('bt-sheet');
  var opener = null;

  function closeSheet(turnOff) {
    if (sheet.open) sheet.close();
    if (!opener) return;
    if (turnOff) {
      setOn(opener, false);
      announce(opener, '블루투스를 껐습니다. 위험 감지가 멈췄습니다.');
    }
    opener.focus(); // 닫힌 뒤 시트를 연 스위치로 초점을 돌려놓는다 (계약 4-2)
    opener = null;
  }

  document.getElementById('bt-keep').addEventListener('click', function () { closeSheet(false); });
  document.getElementById('bt-off').addEventListener('click', function () { closeSheet(true); });

  // Esc = "켜 두기" (계약 4-2)
  sheet.addEventListener('cancel', function (e) {
    e.preventDefault();
    closeSheet(false);
  });

  // Scrim을 누르면 "켜 두기"와 같다 (02 설계 5차 H14)
  sheet.addEventListener('click', function (e) {
    if (e.target !== sheet) return;
    var r = sheet.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeSheet(false);
  });

  /* ---------- 스위치 ---------- */
  var alertSwitches = document.querySelectorAll('[data-alert]');

  document.querySelectorAll('[role="switch"]').forEach(function (sw) {
    sw.addEventListener('click', function () {
      var on = isOn(sw);

      // 보호자 알림: 동의 시트(6-9)는 js/consent.js가 맡는다 (02 설계 6차 L4, 5차 H5를 바꿈)
      if (sw.hasAttribute('data-consent')) return;

      // 블루투스 끄기: 시트를 먼저 띄운다. 다시 켤 때는 바로 켠다 (H2·H3)
      if (sw.hasAttribute('data-confirm') && on) {
        opener = sw;
        sheet.showModal(); // 뒤 화면 inert, 초점은 autofocus "켜 두기"로
        document.getElementById('bt-keep').focus();
        return;
      }

      // 알림 방식 마지막 하나는 끄지 않는다 (H4)
      if (sw.hasAttribute('data-alert') && on) {
        var onCount = Array.prototype.filter.call(alertSwitches, isOn).length;
        if (onCount <= 1) {
          announce(sw, '최소 한 가지 알림 방식은 켜져 있어야 해요.');
          return;
        }
      }

      setOn(sw, !on);
    });
  });

  /* ---------- 하위 화면이 없는 줄 (H8) ---------- */
  document.querySelectorAll('[data-pending]').forEach(function (row) {
    row.addEventListener('click', function () {
      announce(row, '이 설정 화면은 아직 준비 중입니다.');
    });
  });
})();
