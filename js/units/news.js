/* data/news.js からNEWSを作る */
(function () {
  "use strict";
  var HOME_COUNT = 3;

  var esc = DMO.esc;
  var list = (window.DMO_NEWS || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : -1;
  });

  function itemHtml(n, group) {
    var d = DMO.toDate(n.date);
    var left = DMO.daysLeft(n.date);
    var chip = n.live && left >= 0 ? (left === 0 ? "TODAY" : "D-" + left) : "";

    var rows = "";
    if (n.venue) rows += "<dt>VENUE</dt><dd>" + esc(n.venue) + "</dd>";
    if (n.setlist && n.setlist.length) {
      rows += "<dt>SET LIST</dt><dd><ol>" + n.setlist.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></dd>";
    }

    var poster = n.poster
      ? '<img class="news-poster" src="' + esc(n.poster) + '" alt="' + esc(n.title) + ' のポスター" loading="lazy">'
      : "";

    return '<li class="news-item appear"><details name="' + group + '"><summary>' +
        '<span class="news-meta">' +
          '<span class="news-y">' + d.getFullYear() + '.</span>' +
          '<span><time class="news-md" datetime="' + esc(n.date) + '">' + DMO.pad(d.getMonth() + 1) + "." + DMO.pad(d.getDate()) + '</time>' +
          '<span class="news-dow">' + DMO.DOW[d.getDay()] + '</span></span>' +
          (chip ? '<span class="news-chip">' + chip + '</span>' : "") +
        '</span>' +
        '<h3 class="news-title">' + esc(n.title) + '</h3>' +
        '<p class="news-excerpt">' + esc(n.body) + '</p>' +
        '<span class="news-toggle" aria-hidden="true"></span>' +
      '</summary>' +
      '<div class="news-body' + (poster ? "" : " news-body--text") + '">' +
        poster +
        '<div class="news-detail">' + (rows ? "<dl>" + rows + "</dl>" : "") + "<p>" + esc(n.body) + "</p></div>" +
      '</div></details></li>';
  }

  // name属性に対応していないブラウザ用：1つ開いたらほかを閉じる
  function oneAtATime(ul) {
    ul.addEventListener("toggle", function (e) {
      if (!e.target.open) return;
      ul.querySelectorAll("details[open]").forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  }

  var home = document.getElementById("news-list-home");
  if (home) {
    home.innerHTML = list.slice(0, HOME_COUNT).map(function (n) { return itemHtml(n, "news-home"); }).join("");
    oneAtATime(home);
    DMO.watchAppear(home);
  }

  var all = document.getElementById("news-list-all");
  if (all) {
    var year = "";
    var html = "";
    list.forEach(function (n) {
      var y = n.date.slice(0, 4);
      if (y !== year) { year = y; html += '<li class="news-yearhead appear" aria-hidden="true">' + y + "</li>"; }
      html += itemHtml(n, "news-page");
    });
    all.innerHTML = html;
    oneAtATime(all);
    DMO.watchAppear(all);
  }
})();
