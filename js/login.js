/*
 * 0-0 로그인 ↔ 0-1 로그인 오류 (02 설계 A1 · A2)
 * - 데모 계정과 맞으면 홈으로 이동한다.
 * - 틀리거나 비어 있으면 비밀번호 칸만 State=Error로 바꾸고 오류 문구를 보여준다.
 * - 오류는 다음 제출 때까지 유지한다.
 */
(function () {
  var ERROR_MESSAGE = "아이디 또는 비밀번호가 올바르지 않습니다. 다시 입력해 주세요.";

  var config = window.FEELSAFE_CONFIG;
  var form = document.getElementById("login-form");
  var idInput = document.getElementById("login-id");
  var pwInput = document.getElementById("login-pw");
  var pwError = document.getElementById("login-pw-error");

  function showError() {
    pwInput.setAttribute("aria-invalid", "true");
    pwInput.setAttribute("aria-describedby", pwError.id);
    pwError.hidden = false;
    // 같은 문구를 다시 넣어야 스크린리더가 다시 읽는다
    pwError.textContent = "";
    window.requestAnimationFrame(function () {
      pwError.textContent = ERROR_MESSAGE;
    });
  }

  function clearError() {
    pwInput.removeAttribute("aria-invalid");
    pwInput.removeAttribute("aria-describedby");
    pwError.hidden = true;
    pwError.textContent = "";
  }

  // 회원가입: 화면이 없어 안내만 한다 (02 설계 7차 P8)
  var signup = document.getElementById("signup");
  var signupStatus = document.getElementById("signup-status");
  signup.addEventListener("click", function () {
    signupStatus.textContent = "";
    window.setTimeout(function () { signupStatus.textContent = "회원가입 화면은 아직 준비 중입니다."; }, 50);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var ok =
      idInput.value.trim() === config.demoAccount.id &&
      pwInput.value === config.demoAccount.password;

    if (ok) {
      clearError();
      window.location.href = config.homeUrl;
    } else {
      showError();
    }
  });
})();
