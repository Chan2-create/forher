(function () {
  "use strict";

  var TIMING = {
    wiggle: 400,
    flapOpen: 800,
    letterReveal: 600,
    unfold: 700,
  };

  var isAnimating = false;

  function getReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function setScreen(screenName) {
    var landing = document.getElementById("landing-screen");
    var letter = document.getElementById("letter-screen");

    if (screenName === "landing") {
      landing.classList.remove("hidden");
      landing.classList.add("visible");
      letter.classList.remove("visible");
      letter.classList.add("hidden");
    } else if (screenName === "letter") {
      landing.classList.remove("visible");
      landing.classList.add("hidden");
      letter.classList.remove("hidden");
      letter.classList.add("visible");
    }
  }

  function resetEnvelope() {
    var scene = document.getElementById("envelope-scene");
    var btn = document.getElementById("envelope-btn");
    if (!scene || !btn) return;

    scene.classList.remove("wiggle", "open", "reveal", "unfold");
    btn.disabled = false;
    isAnimating = false;
  }

  function playEnvelopeSequence() {
    if (isAnimating) return;
    isAnimating = true;

    var scene = document.getElementById("envelope-scene");
    var btn = document.getElementById("envelope-btn");
    if (!scene || !btn) return;

    btn.disabled = true;

    if (getReducedMotion()) {
      scene.classList.add("open", "reveal", "unfold");
      wait(100).then(function () {
        setScreen("letter");
        isAnimating = false;
      });
      return;
    }

    scene.classList.add("wiggle");
    wait(TIMING.wiggle).then(function () {
      scene.classList.remove("wiggle");
      scene.classList.add("open");
      return wait(TIMING.flapOpen);
    }).then(function () {
      scene.classList.add("reveal");
      return wait(TIMING.letterReveal);
    }).then(function () {
      scene.classList.add("unfold");
      return wait(TIMING.unfold);
    }).then(function () {
      setScreen("letter");
      isAnimating = false;
    });
  }

  function handleContinue() {
    resetEnvelope();
    setScreen("landing");
  }

  function initApp() {
    var envelopeBtn = document.getElementById("envelope-btn");
    var continueBtn = document.getElementById("continue-btn");

    setScreen("landing");

    if (envelopeBtn) {
      envelopeBtn.addEventListener("click", playEnvelopeSequence);
    }

    if (continueBtn) {
      continueBtn.addEventListener("click", handleContinue);
    }
  }

  window.MonthsaryApp = { initApp: initApp };
})();
