(function () {
  "use strict";

  var SECRET_WORD = "TIGER";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("note-form");
    var input = document.getElementById("note-answer");
    var feedback = document.getElementById("note-feedback");

    if (!form || !input) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var guess = String(input.value || "").trim().toUpperCase();

      if (guess === SECRET_WORD) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "Awesome! TIGER is the secret agent word!";
        }
        if (window.JuniorLab) {
          window.JuniorLab.markSolved("secret-note");
        }
      } else if (feedback) {
        feedback.hidden = false;
        feedback.className = "feedback-banner is-error";
        feedback.textContent = "Not quite! Right-click the envelope -> Inspect, and look for the green <!-- ... --> note!";
      }
    });
  });
})();
