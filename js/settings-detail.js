/*
 * 5-2 위험 감지 기준 · 5-3 센서 상태 (02 설계 5차)
 * - 뒤로 가기: 이전 화면, 없으면 5-1 (02 설계 B9와 같다) → js/common.js (03 구현 7차 P10)
 * - 실제 기능이 없는 버튼은 무엇을 했는지 글자로 알린다 (H10~H12)
 */
(function () {
  'use strict';

  document.querySelectorAll('[data-pending]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.FeelSafe.announce(window.FeelSafe.statusNear(btn), btn.getAttribute('data-pending'));
    });
  });
})();
