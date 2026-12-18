(function () {
  "use strict";

  var MAX_PORTAL_WIDTH = 430;

  document.addEventListener("DOMContentLoaded", function () {
    var scanner = document.getElementById("portal-scanner");
    var badge = document.getElementById("portal-badge");
    var widthEl = document.getElementById("width-readout");
    var barEl = document.getElementById("portal-bar");
    var msgEl = document.getElementById("portal-message");
    var enterBtn = document.getElementById("portal-enter-btn");

    if (!scanner || !widthEl || !enterBtn) return;

    var portalEntered = false;

    function checkViewport() {
      var w = window.innerWidth;
      widthEl.textContent = w + " px";

      var pct = w <= MAX_PORTAL_WIDTH
        ? 100
        : Math.max(8, Math.min(96, Math.round((MAX_PORTAL_WIDTH / w) * 100)));
      if (barEl) barEl.style.width = pct + "%";

      if (w <= MAX_PORTAL_WIDTH) {
        scanner.classList.add("is-open");
        if (badge) {
          badge.textContent = "Phone Size Ready — Portal Open!";
          badge.classList.remove("is-locked");
          badge.classList.add("is-cracked");
        }
        if (msgEl) {
          msgEl.textContent = portalEntered
            ? "You squeezed right through the mini portal! You did it!"
            : "Perfect! You fit! Press the green button below to win!";
        }
        enterBtn.hidden = false;
      } else {
        if (!portalEntered) {
          scanner.classList.remove("is-open");
          if (badge) {
            badge.textContent = "Too Wide! Needs a Phone Screen";
            badge.classList.remove("is-cracked");
            badge.classList.add("is-locked");
          }
          if (msgEl) {
            msgEl.textContent = "Too big by " + (w - MAX_PORTAL_WIDTH) + " px! Click the tiny phone icon in Inspect!";
          }
          enterBtn.hidden = true;
        }
      }
    }

    enterBtn.addEventListener("click", function () {
      if (window.innerWidth > MAX_PORTAL_WIDTH) {
        if (msgEl) {
          msgEl.textContent = "Sneaky! You unhid the button, but the portal STILL measures " + window.innerWidth + " px! Shrink to 430 px or less!";
        }
        return;
      }
      portalEntered = true;
      enterBtn.textContent = "Portal Entered!";
      if (msgEl) msgEl.textContent = "You squeezed right through the mini portal! You did it!";
      if (window.JuniorLab) {
        window.JuniorLab.markSolved("phone-shrink");
      }
    });

    window.addEventListener("resize", checkViewport);
    checkViewport();
  });
})();
