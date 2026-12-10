/*
 * 6-x 마이페이지 공용 (02 설계 6차)
 * - 뒤로 가기: 이전 화면, 없으면 data-back (6-1A는 5-1, 나머지는 6-1A)
 * - 하위 화면이 없는 줄 · 버튼: "준비 중" 안내 (L9 · L12 · L15 · L16)
 * - 저장: "저장했습니다." (L8)
 */
(function () {
  'use strict';

  // 뒤로 가기 · 안내 문구는 js/common.js (03 구현 7차 P10)
  function announce(from, text) { window.FeelSafe.announce(window.FeelSafe.statusNear(from), text); }

  document.querySelectorAll('[data-pending]').forEach(function (el) {
    el.addEventListener('click', function () {
      announce(el, el.getAttribute('data-pending') || '이 설정 화면은 아직 준비 중입니다.');
    });
  });

  document.querySelectorAll('[data-save]').forEach(function (el) {
    el.addEventListener('click', function () { announce(el, '저장했습니다.'); });
  });

  /* ---------- 6-7 삭제 · 탈퇴 확인 시트 (02 설계 7차 P12, Bottom Sheet 계약 4-2) ----------
   * 열릴 때 초점은 "취소". Esc · Scrim도 "취소"와 같다. 닫히면 시트를 연 줄로 초점을 돌려놓는다
   * 예시 화면이라 확인해도 지우지 않고 안내만 한다
   */
  document.querySelectorAll('[data-sheet]').forEach(function (row) {
    var sheet = document.getElementById(row.getAttribute('data-sheet'));
    if (!sheet) return;
    var cancelBtn = sheet.querySelector('[data-sheet-cancel]');
    var okBtn = sheet.querySelector('[data-sheet-ok]');

    function close(ok) {
      if (sheet.open) sheet.close();
      if (ok) announce(row, okBtn.getAttribute('data-sheet-ok'));
      row.focus();
    }

    row.addEventListener('click', function () {
      sheet.showModal();
      cancelBtn.focus();
    });
    okBtn.addEventListener('click', function () { close(true); });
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
  });
})();
