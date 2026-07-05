(function () {
  "use strict";

  var ASSETS = {
    bear1: "assets/bear1.png",
    bear2: "assets/bear2.png",
    bear3: "assets/bear3.png",
    bear4: "assets/bear4.png",
    cat1: "assets/cat1.png",
    cat2: "assets/cat2.png",
    cat3: "assets/cat3.png",
    cat4: "assets/cat4.png",
  };

  function sticker(src, alt, size) {
    size = size || "md";
    return (
      '<span class="png-sticker png-sticker--' + size + '" aria-hidden="true">' +
      '<img src="' + src + '" alt="' + alt + '" loading="lazy" draggable="false">' +
      "</span>"
    );
  }

  function setSticker(selector, src, alt, size) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.innerHTML = sticker(src, alt, size);
    });
  }

  function initMascots() {
    var hugH = document.querySelector(".mascot--hug-h");
    var hangM = document.querySelector(".mascot--hang-m");
    var climbY = document.querySelector(".mascot--climb-y");
    var napInday = document.querySelector(".mascot--nap-inday");
    var sitA = document.querySelector(".mascot--sit-a");

    if (hugH) hugH.innerHTML = sticker(ASSETS.bear4, "Teddy hug", "lg");
    if (hangM) hangM.innerHTML = sticker(ASSETS.cat1, "Kitten", "md");
    if (climbY) climbY.innerHTML = sticker(ASSETS.bear3, "Teddy climbing", "sm");
    if (napInday) napInday.innerHTML = sticker(ASSETS.cat3, "Napping cat", "lg");
    if (sitA) sitA.innerHTML = sticker(ASSETS.cat4, "Sitting cat", "sm");

    var walkers = document.querySelectorAll(".walker");
    var walkerAssets = [ASSETS.bear1, ASSETS.bear2, ASSETS.bear3];
    walkers.forEach(function (el, i) {
      el.innerHTML = sticker(walkerAssets[i], "Teddy walking", "sm");
    });

    var peekLeft = document.querySelector(".edge-peek--left");
    var peekRight = document.querySelector(".edge-peek--right");
    if (peekLeft) peekLeft.innerHTML = sticker(ASSETS.cat2, "Peeking cat", "md");
    if (peekRight) peekRight.innerHTML = sticker(ASSETS.cat4, "Peeking cat", "md");

    setSticker(".letter-corner--tl", ASSETS.bear2, "Teddy with rose", "md");
    setSticker(".letter-corner--tr", ASSETS.cat3, "Cat with heart", "md");
    setSticker(".letter-corner--bl", ASSETS.cat1, "Cat", "md");
    setSticker(".letter-corner--br", ASSETS.bear1, "Teddy", "md");
  }

  window.MonthsaryMascots = { initMascots: initMascots };
})();
