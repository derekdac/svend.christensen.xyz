(function () {
  "use strict";

  function parseRgb(colorStr) {
    var match = String(colorStr || "").match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!match) return null;
    return {
      r: parseInt(match[1], 10),
      g: parseInt(match[2], 10),
      b: parseInt(match[3], 10)
    };
  }

  function isGreenRgb(rgb) {
    if (!rgb) return false;
    return rgb.g >= 90 && rgb.g > rgb.r + 25 && rgb.g > rgb.b + 20;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var door = document.getElementById("color-door");
    var heading = document.getElementById("door-heading");
    var subline = document.getElementById("door-subline");
    var scanBtn = document.getElementById("scan-door-btn");
    var feedback = document.getElementById("door-feedback");

    if (!door || !scanBtn) return;

    var solved = false;
    var pollId = null;

    function checkDoor(fromButton) {
      var bg = window.getComputedStyle(door).backgroundColor;
      var rgb = parseRgb(bg);
      var green = isGreenRgb(rgb);

      door.classList.toggle("is-green", green);

      if (green) {
        if (heading) heading.textContent = "GREEN LASER DOOR OPEN!";
        if (subline) subline.textContent = "Awesome color pick! You unlocked the door!";
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "feedback-banner is-success";
          feedback.textContent = "GREEN DETECTED! Door unlocked!";
        }
        if (!solved) {
          solved = true;
          if (pollId !== null) {
            clearInterval(pollId);
            pollId = null;
          }
          if (window.JuniorLab) {
            window.JuniorLab.markSolved("paint-door");
          }
        }
      } else if (fromButton && feedback) {
        feedback.hidden = false;
        feedback.className = "feedback-banner is-error";
        feedback.textContent = "Not green yet! Click the little colored square next to background-color in Inspect and choose bright green.";
      }
    }

    scanBtn.addEventListener("click", function () {
      checkDoor(true);
    });

    pollId = setInterval(function () {
      if (!solved) {
        checkDoor(false);
      }
    }, 400);
  });
})();
