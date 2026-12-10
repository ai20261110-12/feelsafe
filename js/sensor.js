/*
 * 2-1 · 2-2 센서 화면 상태 전환 (02 설계 2차)
 * - 칩 라디오 그룹 → 그래프 20가지 중 하나만 보이기, 카드 제목·오른쪽 표시 바꾸기
 * - 센서 줄 더하기(+) → 팝업 4종, 아무 곳이나 누르거나 Esc로 닫기
 * - CSV 다운로드, 뒤로 가기
 */
(function () {
  "use strict";

  var state = { sensor: "temperature", range: "live" };

  var TITLES = {
    live: "실시간 통합 그래프",
    "1h": "통합 그래프 · 최근 1시간",
    "6h": "통합 그래프 · 최근 6시간",
    "24h": "통합 그래프 · 최근 24시간",
    weekday: "통합 그래프 · 평일 (월~금)"
  };

  /* ---------- 그래프 ---------- */
  function currentChart() {
    return document.getElementById("chart-" + state.sensor + "-" + state.range);
  }

  function renderChart() {
    var charts = document.querySelectorAll(".chart");
    for (var i = 0; i < charts.length; i++) {
      charts[i].hidden = true;
    }
    currentChart().hidden = false;
    window.FeelSafe.fit(); // 좁은 화면 맞춤 (js/common.js, 02 설계 7차 P5)

    document.getElementById("graph-title").textContent = TITLES[state.range];
    var isLive = state.range === "live";
    document.querySelector('[data-trailing="live"]').hidden = !isLive;
    document.querySelector('[data-trailing="updated"]').hidden = isLive;
  }

  /* ---------- 칩 라디오 그룹 (Chip 계약 4장, 02 설계 B12) ---------- */
  function select(chip, moveFocus) {
    var group = chip.closest("[role=radiogroup]");
    var chips = group.querySelectorAll("[role=radio]");
    for (var i = 0; i < chips.length; i++) {
      var on = chips[i] === chip;
      chips[i].setAttribute("aria-checked", on ? "true" : "false");
      chips[i].tabIndex = on ? 0 : -1;
    }
    if (moveFocus) chip.focus();
    state[group.getAttribute("data-group")] = chip.getAttribute("data-value");
    renderChart();
  }

  var groups = document.querySelectorAll("[role=radiogroup]");
  for (var g = 0; g < groups.length; g++) {
    groups[g].addEventListener("click", function (e) {
      var chip = e.target.closest("[role=radio]");
      if (chip) select(chip, false);
    });
    groups[g].addEventListener("keydown", function (e) {
      var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!(e.key in keys) && e.key !== "Home" && e.key !== "End") return;
      var chips = Array.prototype.slice.call(this.querySelectorAll("[role=radio]"));
      var idx = chips.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      var next;
      if (e.key === "Home") next = 0;
      else if (e.key === "End") next = chips.length - 1;
      else next = (idx + keys[e.key] + chips.length) % chips.length;
      select(chips[next], true);
    });
  }

  /* ---------- 팝업 (Popup 계약 4장) ---------- */
  var openButton = null;

  function closePopup() {
    if (!openButton) return;
    document.getElementById(openButton.getAttribute("aria-controls")).hidden = true;
    openButton.setAttribute("aria-expanded", "false");
    openButton = null;
  }

  function openPopup(button) {
    var popup = document.getElementById(button.getAttribute("aria-controls"));
    popup.style.setProperty("--row", button.getAttribute("data-row"));
    popup.hidden = false;
    button.setAttribute("aria-expanded", "true");
    openButton = button;
  }

  // 열린 상태의 첫 누름은 닫기에만 쓴다: 캡처 단계에서 가로채고 아래 요소로 보내지 않음 (02 설계 D2)
  document.addEventListener("click", function (e) {
    if (!openButton) return;
    e.preventDefault();
    e.stopPropagation();
    closePopup();
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePopup();
  });

  var moreButtons = document.querySelectorAll(".sensor-row__more");
  for (var m = 0; m < moreButtons.length; m++) {
    moreButtons[m].addEventListener("click", function () {
      openPopup(this);
    });
  }

  /* ---------- CSV 다운로드 (02 설계 B6) ---------- */
  function csvCell(text) {
    var t = text.replace(/−/g, "-").trim();
    return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }

  document.getElementById("csv-download").addEventListener("click", function () {
    var rows = currentChart().querySelectorAll(".chart__table tr");
    var lines = [];
    for (var i = 0; i < rows.length; i++) {
      var cells = rows[i].querySelectorAll("th, td");
      var line = [];
      for (var j = 0; j < cells.length; j++) line.push(csvCell(cells[j].textContent));
      lines.push(line.join(","));
    }
    var blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "feelsafe-" + state.sensor + "-" + state.range + ".csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 0);
  });

  /* 뒤로 가기는 js/common.js (03 구현 7차 P10) */
})();
