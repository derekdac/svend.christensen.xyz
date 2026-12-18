(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var arena = document.getElementById("stop-arena");
    var prizeBtn = document.getElementById("prize-btn");
    var msg = document.getElementById("stop-prize-msg");

    if (!prizeBtn) return;

    prizeBtn.addEventListener("click", function () {
      if (arena) arena.classList.add("is-open");
      if (msg) msg.textContent = "YAY! You deleted the stop sign and won the prize!";
      prizeBtn.textContent = "Winner!";
      prizeBtn.classList.remove("btn-primary");
      prizeBtn.classList.add("btn-emerald");
      if (window.JuniorLab) {
        window.JuniorLab.markSolved("stop-sign");
      }
    });
  });
})();
