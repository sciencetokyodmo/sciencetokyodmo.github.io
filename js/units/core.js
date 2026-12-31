/* 日付の計算など、ほかのJSで使うもの */
window.DMO = (function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DOW = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  // 文字をそのままHTMLに入れても壊れないようにする
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // "2026-11-29" → Date
  function toDate(iso) {
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }

  // 今日から何日後か（今日なら0、過ぎていればマイナス）
  function daysLeft(iso) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((toDate(iso) - today) / 86400000);
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // class="appear" の要素を、画面に入ったときにふわっと出す
  var observer = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); observer.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;

  function watchAppear(scope) {
    (scope || document).querySelectorAll(".appear:not(.is-in)").forEach(function (el) {
      if (observer) observer.observe(el); else el.classList.add("is-in");
    });
  }

  return {
    reduceMotion: reduceMotion,
    DOW: DOW,
    esc: esc,
    toDate: toDate,
    daysLeft: daysLeft,
    pad: pad,
    watchAppear: watchAppear
  };
})();
