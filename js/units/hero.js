/* トップ写真のスライド。写真が1枚なら動かない */
(function () {
  "use strict";
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-photo .hero-slide"));
  var dots = document.getElementById("hero-dots");
  if (!dots) return;
  if (slides.length <= 1) { dots.hidden = true; return; }

  var current = 0;
  var timer = null;

  slides.forEach(function (_, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "写真 " + (i + 1));
    b.addEventListener("click", function () { show(i); restart(); });
    dots.appendChild(b);
  });

  function show(i) {
    slides[current].classList.remove("is-active");
    current = i;
    slides[current].classList.add("is-active");
    Array.prototype.forEach.call(dots.children, function (b, n) {
      b.setAttribute("aria-current", String(n === current));
    });
  }

  function restart() {
    clearInterval(timer);
    if (!DMO.reduceMotion) {
      timer = setInterval(function () { show((current + 1) % slides.length); }, 5000);
    }
  }

  show(0);
  restart();
})();
