(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var wakeBtn = document.getElementById("wake-btn");
    var face = document.getElementById("robot-face");
    var status = document.getElementById("robot-status");
    var antenna = document.getElementById("robot-antenna");
    var eyesSleepy = document.getElementById("eyes-sleepy");
    var eyesAwake = document.getElementById("eyes-awake");

    if (!wakeBtn) return;

    wakeBtn.addEventListener("click", function () {
      if (wakeBtn.disabled) return;
      if (face) face.classList.add("is-awake");
      if (antenna) antenna.setAttribute("fill", "#c084fc");
      if (eyesSleepy) eyesSleepy.style.display = "none";
      if (eyesAwake) eyesAwake.style.display = "block";
      if (status) status.textContent = "BEEP BOOP! Robo-Bot is wide awake!";
      wakeBtn.textContent = "Awake!";
      wakeBtn.classList.remove("btn-primary");
      wakeBtn.classList.add("btn-emerald");

      if (window.JuniorLab) {
        window.JuniorLab.markSolved("sleepy-robot");
      }
    });
  });
})();
