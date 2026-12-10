/*
 * 6-9 공유 동의 시트 (Bottom Sheet Type=Consent, 02 설계 6차)
 * 6-6 보호자 관리와 5-1 설정(L4)이 함께 쓴다.
 * - 정보를 내보내는 스위치(data-consent)는 꺼진 채 시작하고, 동의한 뒤에만 켠다 (Toggle 계약 2장)
 * - 열릴 때 초점은 "취소" (M3). Esc · Scrim도 "취소"와 같다
 * - 끌 때는 시트 없이 바로 끈다 (L13)
 * - 6-6 기록 공유 범위(#share-scope)는 공유가 켜져 있을 때만 고를 수 있다 (L11)
 */
(function () {
  'use strict';

  var sheet = document.getElementById('consent-sheet');
  if (!sheet) return;
  var cancelBtn = document.getElementById('consent-cancel');
  var scope = document.getElementById('share-scope');
  var opener = null;

  function announce(from, text) { window.FeelSafe.announce(window.FeelSafe.statusNear(from), text); }

  function setScope(enabled) {
    if (!scope) return;
    scope.querySelectorAll('input').forEach(function (input) { input.disabled = !enabled; });
  }

  function close(agreed) {
    if (sheet.open) sheet.close();
    if (!opener) return;
    if (agreed) {
      opener.setAttribute('aria-checked', 'true');
      setScope(true);
      announce(opener, '긴급 상황 공유를 켰습니다. 김보호(딸)에게 위험 단계 알림이 갑니다.');
    }
    opener.focus(); // 닫힌 뒤 스위치로 초점을 돌려놓는다 (계약 4-2)
    opener = null;
  }

  document.getElementById('consent-agree').addEventListener('click', function () { close(true); });
  cancelBtn.addEventListener('click', function () { close(false); });

  sheet.addEventListener('cancel', function (e) {
    e.preventDefault();
    close(false);
  });

  sheet.addEventListener('click', function (e) {
    if (e.target !== sheet) return;
    var r = sheet.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) close(false);
  });

  // 다른 화면에서 켠 공유는 그대로 이어진다 (js/common.js, 02 설계 7차 P9)
  setScope(window.FeelSafe.isSwitchOn('emergency'));

  document.querySelectorAll('[data-consent]').forEach(function (sw) {
    sw.addEventListener('click', function () {
      if (sw.getAttribute('aria-checked') === 'true') {
        sw.setAttribute('aria-checked', 'false');
        setScope(false);
        announce(sw, '긴급 상황 공유를 껐습니다.');
        return;
      }
      opener = sw;
      sheet.showModal(); // 스위치는 동의 전까지 꺼짐 그대로
      cancelBtn.focus();
    });
  });
})();
