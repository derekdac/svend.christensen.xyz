(function () {
  "use strict";

  var SECRET_WORD = "PIZZA";

  document.addEventListener("DOMContentLoaded", function () {
    var xrayInput = document.getElementById("xray-input");
    if (xrayInput) {
      xrayInput.value = SECRET_WORD;
    }

    var form = document.getElementById("xray-form");
    var answerInput = document.getElementById("answer-input");
    var feedback = document.getElementById("xray-feedback");

    if (!form || !answerInput) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var guess = String(answerInput.value || "").trim().toUpperCase();

      if (guess === SECRET_WORD) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "Yum! PIZZA is right!";
        }
        if (window.JuniorLab) {
          window.JuniorLab.markSolved("xray-glasses");
        }
      } else if (feedback) {
        feedback.hidden = false;
        feedback.className = "feedback-banner is-error";
        feedback.textContent = "Not quite! Inspect the dot box and change type=\"password\" to type=\"text\".";
      }
    });
  });
})();
