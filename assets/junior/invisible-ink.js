(function () {
  "use strict";

  var SECRET_WORD = "DRAGON";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("ink-form");
    var input = document.getElementById("ink-answer");
    var feedback = document.getElementById("ink-feedback");

    if (!form || !input) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var guess = String(input.value || "").trim().toUpperCase();

      if (guess === SECRET_WORD) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "ROAR! DRAGON is right!";
        }
        if (window.JuniorLab) {
          window.JuniorLab.markSolved("invisible-ink");
        }
      } else if (feedback) {
        feedback.hidden = false;
        feedback.className = "feedback-banner is-error";
        feedback.textContent = "Nope! Right-click inside the dashed box -> Inspect, and uncheck color: #0d0919!";
      }
    });
  });
})();
