/*
 * 4-3 사후 관리 (02 설계 4차)
 * - 사진 추가: 3-0과 같다. 화면에만 보이고 보내지 않는다 (F10)
 * - 저장(F8) · 공유(F9): 보낼 곳이 없어 안내만 보여 준다
 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var MAX_PHOTOS = 4;

  /* 뒤로 가기는 js/common.js (03 구현 7차 P10) */


  /* ---------- 사진 추가 ---------- */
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
    img.alt = '엉치뼈 피부 사진 ' + count;
    li.appendChild(img);
    photoList.insertBefore(li, addItem);

    if (count >= MAX_PHOTOS) {
      addItem.hidden = true;
      $('photo-title').focus();
    } else {
      $('photo-add').focus();
    }
  });

  /* ---------- 저장 · 공유 ---------- */
  function announce(text) { window.FeelSafe.announce($('form-status'), text); }

  $('save').addEventListener('click', function () { announce('기록을 저장했습니다.'); });
  $('share').addEventListener('click', function () { announce('보호자 공유는 아직 준비 중입니다.'); });
})();
