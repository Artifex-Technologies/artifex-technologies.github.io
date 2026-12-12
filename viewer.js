/* viewer.js: the screenshot viewers on the project pages. It is the site's only script.
   - Left and Right (no modifier, not in a form control) move the viewer nearest the middle of the window by one slide; the
     viewer the visitor last used (a press, click, swipe or wheel on it, or a key that moved it) wins when it is on screen
     and nearly as near (within 15% of the window's height), so two viewers side by side in view keep to the one in use.
   - The arrows and the thumbnails scroll their own strip instead of jumping the page and adding a history entry.
   - The thumbnail of the slide in view is marked (aria-current) and kept in view inside its row, never moving the page.
   No storage, no cookies, no network. Without it, or if it fails, the arrows and thumbnails are plain links that work. */
(function () {
  "use strict";
  if (!Element.prototype.closest || !window.requestAnimationFrame) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var viewers = [].slice.call(document.querySelectorAll(".shots")).map(function (sec) {
    return { sec: sec, strip: sec.querySelector(".strip"), slides: [].slice.call(sec.querySelectorAll(".slide")),
             thumbs: [].slice.call(sec.querySelectorAll(".thumbs a")), row: sec.querySelector(".thumbs") };
  });

  var last = null;  // the viewer the visitor last used
  function of(el) { return el && viewers.filter(function (v) { return v.sec.contains(el); })[0]; }

  function x(v, i) { return v.slides[i].offsetLeft - v.slides[0].offsetLeft; }  // slide i's place in its strip

  function current(v) {  // the slide in view, from the strip's scroll position
    var best = 0;
    v.slides.forEach(function (s, i) { if (Math.abs(x(v, i) - v.strip.scrollLeft) < Math.abs(x(v, best) - v.strip.scrollLeft)) best = i; });
    return best;
  }

  function go(v, i) {  // scroll the strip to slide i
    if (i < 0 || i >= v.slides.length) return;
    v.strip.scrollTo({ left: x(v, i), behavior: reduce.matches ? "instant" : "smooth" });
  }

  function mark(v) {  // mark the current thumbnail and scroll it into view inside its row only
    var i = current(v), a = v.thumbs[i], r = v.row.getBoundingClientRect(), t = a.getBoundingClientRect();
    v.thumbs.forEach(function (b) { if (b === a) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    if (t.left < r.left) v.row.scrollLeft -= r.left - t.left + 8;
    else if (t.right > r.right) v.row.scrollLeft += t.right - r.right + 8;
  }

  viewers.forEach(function (v) {
    var queued = false;
    mark(v);
    v.strip.addEventListener("scroll", function () {
      if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; mark(v); }); }
    }, { passive: true });
  });

  // the visitor's own touch, click, scrollbar drag or wheel on a viewer (the scroll go() causes fires neither)
  ["pointerdown", "wheel"].forEach(function (t) {
    document.addEventListener(t, function (e) { last = of(e.target.closest && e.target.closest(".shots")) || last; }, { passive: true });
  });

  document.addEventListener("click", function (e) {  // arrows and thumbnails: scroll the strip, keep the address
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest(".arrow, .thumbs a"), v = a && of(a);
    var i = v ? v.slides.indexOf(document.getElementById(a.getAttribute("href").slice(1))) : -1;
    if (i < 0) return;
    go(v, i);
    last = v;
    e.preventDefault();  // only once the scroll has started, so an error leaves the link working
  });

  document.addEventListener("keydown", function (e) {  // Left/Right: the viewer nearest the middle of the window
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var el = document.activeElement;
    if (el && (/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName) || el.isContentEditable)) return;
    var h = window.innerHeight, best = null, bestD = Infinity, lastD = Infinity;
    viewers.forEach(function (v) {
      var r = v.strip.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= h) return;  // only a viewer that is on screen
      var d = Math.abs((r.top + r.bottom) / 2 - h / 2);
      if (d < bestD) { bestD = d; best = v; }
      if (v === last) lastD = d;
    });
    if (!best) return;
    if (lastD - bestD <= 0.15 * h) best = last;  // the one in use, when nearly as near
    go(best, current(best) + (e.key === "ArrowRight" ? 1 : -1));
    last = best;
    e.preventDefault();
  });
})();
