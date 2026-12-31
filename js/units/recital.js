/* data/recital.js からリサイタルの告知を作る */
(function () {
  "use strict";
  var section = document.getElementById("recital");
  var root = document.getElementById("recital-root");
  if (!section || !root) return;

  var r = window.DMO_RECITAL;
  if (!r) { section.hidden = true; return; }

  var esc = DMO.esc;
  var d = DMO.toDate(r.date);
  var left = DMO.daysLeft(r.date);
  var count = left === 0 ? "TODAY" : (left > 0 && left <= 60 ? "D-" + left : "");

  var poster = r.poster
    ? '<div class="recital-poster appear"><img src="' + esc(r.poster) + '" alt="' + esc(r.name) + ' ポスター"></div>'
    : '<div class="recital-poster recital-poster--empty appear"><div><strong>POSTER</strong>近日公開</div></div>';

  var venue = r.venueUrl
    ? '<a class="text-link" href="' + esc(r.venueUrl) + '" target="_blank" rel="noopener">' + esc(r.venue) + '</a>'
    : esc(r.venue);

  root.innerHTML =
    '<div class="recital-body appear">' +
      '<p class="label">' + esc(r.label) + '</p>' +
      '<p class="recital-date">' +
        '<time datetime="' + esc(r.date) + '">' + d.getFullYear() + "." + (d.getMonth() + 1) + "." + d.getDate() + '</time>' +
        '<span class="recital-dow">' + DMO.DOW[d.getDay()] + '</span>' +
        (count ? '<span class="recital-count">' + count + '</span>' : "") +
      '</p>' +
      '<h2 class="recital-name">' + esc(r.name) + '</h2>' +
      '<dl class="recital-facts">' +
        '<div><dt>開演</dt><dd>' + esc(r.start) + '</dd></div>' +
        '<div><dt>会場</dt><dd>' + venue + '</dd></div>' +
      '</dl>' +
      (r.note ? '<p class="recital-note">' + esc(r.note) + '</p>' : "") +
    '</div>' +
    poster;

  DMO.watchAppear(root);
})();
