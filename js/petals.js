(function () {
  "use strict";

  var PETAL_COLORS = ["#ffb7c5", "#ffc8d4", "#ffd4dc", "#f5a8b8", "#ffe0e8"];

  function createPetal() {
    var petal = document.createElement("div");
    petal.className = "petal";
    var size = 8 + Math.random() * 10;
    var left = Math.random() * 100;
    var duration = 12 + Math.random() * 10;
    var delay = Math.random() * 8;
    var drift = (Math.random() - 0.5) * 80;
    var color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
    var rotation = Math.random() * 360;

    petal.style.cssText =
      "position:absolute;top:-20px;left:" + left + "%;width:" + size + "px;height:" +
      (size * 1.3) + "px;background:" + color + ";border-radius:50% 0 50% 50%;opacity:0;" +
      "transform:rotate(" + rotation + "deg);--drift:" + drift + "px;" +
      "animation:fall " + duration + "s linear " + delay + "s infinite;pointer-events:none;";

    return petal;
  }

  function initPetals(containerId, maxPetals) {
    containerId = containerId || "petals-container";
    maxPetals = maxPetals || 18;
    var container = document.getElementById(containerId);
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    for (var i = 0; i < maxPetals; i++) {
      container.appendChild(createPetal());
    }
  }

  window.MonthsaryPetals = { initPetals: initPetals };
})();
