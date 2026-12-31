/* スマホのメニュー */
(function () {
  "use strict";

  // 次のリサイタルが決まっていない（data/recital.js が null）ときは、本番へのリンクを隠す
  if (!window.DMO_RECITAL) {
    document.querySelectorAll("[data-live]").forEach(function (el) { el.hidden = true; });
  }

  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobile-menu");
  if (!burger || !menu) return;

  function set(open) {
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
  }

  burger.addEventListener("click", function () { set(menu.hidden); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { set(false); burger.focus(); }
  });

  // メニューの中のリンクを押したら閉じる（同じページ内の移動のとき用）
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) set(false);
  });
})();
