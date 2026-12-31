/* 上に戻るボタン */
(function () {
  "use strict";
  var btn = document.getElementById("to-top");
  if (!btn) return;

  function update() {
    var y = window.scrollY;
    var rest = document.documentElement.scrollHeight - window.innerHeight - y;
    // 短いページは300pxも下がれないので、一番下に着いたときも出す
    btn.classList.toggle("is-shown", y > 300 || (y > 40 && rest < 24));
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: DMO.reduceMotion ? "auto" : "smooth" });
  });
})();
