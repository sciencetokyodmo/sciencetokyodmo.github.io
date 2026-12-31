/* メールアドレスのコピー */
(function () {
  "use strict";
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy"));
      var status = document.getElementById(btn.getAttribute("data-copy-status"));
      if (!src) return;

      function say(text) {
        if (!status) return;
        status.textContent = text;
        setTimeout(function () { status.textContent = ""; }, 2500);
      }

      // コピーできない環境では、文字を選択した状態にする
      function selectText() {
        var range = document.createRange();
        range.selectNodeContents(src);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        say("選択しました。コピーしてお使いください");
      }

      try {
        navigator.clipboard.writeText(src.textContent.trim()).then(function () { say("コピーしました"); }, selectText);
      } catch (e) {
        selectText();
      }
    });
  });
})();
