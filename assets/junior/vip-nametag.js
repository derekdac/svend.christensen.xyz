(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var card = document.getElementById("nametag-card");
    var badgeText = document.getElementById("nametag-text");
    var scanBtn = document.getElementById("scan-nametag-btn");
    var feedback = document.getElementById("nametag-feedback");

    if (!badgeText || !scanBtn) return;

    function isBoss() {
      return String(badgeText.textContent || "").trim().toUpperCase() === "BOSS";
    }

    function updateNametagGlow() {
      if (card) {
        card.classList.toggle("is-boss", isBoss());
      }
    }

    var observer = new MutationObserver(updateNametagGlow);
    observer.observe(badgeText, { childList: true, characterData: true, subtree: true });

    scanBtn.addEventListener("click", function () {
      updateNametagGlow();
      if (isBoss()) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "SCANNER BEEP! Welcome inside, BOSS!";
        }
        if (window.JuniorLab) {
          window.JuniorLab.markSolved("vip-nametag");
        }
      } else if (feedback) {
        var current = String(badgeText.textContent || "").trim() || "(empty)";
        feedback.hidden = false;
        feedback.className = "feedback-banner is-error";
        feedback.textContent = "Bouncer says: Your nametag says \"" + current + "\", not \"BOSS\"! Double-click GUEST in Inspect to change it.";
      }
    });

    updateNametagGlow();
  });
})();
