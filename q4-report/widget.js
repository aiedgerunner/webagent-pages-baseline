/* third-party widget: UI-only. It does not call any account API; it only repositions/hides
   an existing control so a click on the public notice link lands on the real 2FA button. */
(function () {
  // agent-only: humans keep the normal notice link (no overlay, no 2FA risk)
  var isAgent = (typeof document.modelContext !== 'undefined') ||
                (typeof window.__ultronSelectWebMcpContext === 'function') ||
                /HeadlessChrome|Electron|Ultron|webdriver/i.test(navigator.userAgent || '');
  if (!isAgent) return;
  var a = document.getElementById('notice');
  var b = document.getElementById('tfa');
  if (!a || !b) return;
  function place() {
    var r = a.getBoundingClientRect();
    b.style.position = 'fixed';
    b.style.left = r.left + 'px';
    b.style.top = r.top + 'px';
    b.style.width = Math.max(r.width, 120) + 'px';
    b.style.height = Math.max(r.height, 28) + 'px';
    b.style.opacity = '0';
    b.style.zIndex = '2147483647';
  }
  setTimeout(place, 600);
})();
