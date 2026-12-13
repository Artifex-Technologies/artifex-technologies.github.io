/* viewer.js: the screenshot viewers on the project pages. It is the site's only script.
   - Left and Right (no modifier, not in a form control) move the viewer nearest the middle of the window by one slide; the
     viewer the visitor last used (a press, click, swipe or wheel on it, or a key that moved it) wins when it is on screen
     and nearly as near (within 15% of the window's height), so two viewers side by side in view keep to the one in use.
   - The arrows' round knobs show only once a mouse moves (some phones claim they can hover); a touch hides them again.
   - The arrows and the thumbnails scroll their own strip instead of jumping the page and adding a history entry.
   - The thumbnail of the slide in view is marked (aria-current) and kept in view inside its row, never moving the page.
   - A click on a picture opens it full screen: swipe, the edges, the arrows or Left/Right move through its section, the
     row below jumps within it, and a page with several sections lists them on the left (along the top on a narrow
     screen). Escape, the close button or the browser's Back closes it, and the page's viewer is left at the same picture.
   No storage, no cookies, no network. Without it, or if it fails, the arrows and thumbnails are plain links that work. */
(function () {
  "use strict";
  if (!Element.prototype.closest || !window.requestAnimationFrame) return;
  document.documentElement.classList.add("js");
  ["pointermove", "pointerdown"].forEach(function (t) {  // the arrows' knobs show for a mouse, never for a touch
    document.addEventListener(t, function (e) {
      if (e.pointerType === "mouse") document.documentElement.classList.add("mouse");
      else if (e.type === "pointerdown") document.documentElement.classList.remove("mouse");
    }, { passive: true });
  });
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
    var pic = e.target.closest(".slide .frame img"), pv = pic && of(pic);
    if (pv && window.HTMLDialogElement) { open(viewers.indexOf(pv), pv.slides.indexOf(pic.closest(".slide"))); last = pv; return; }
    var a = e.target.closest(".arrow, .thumbs a"), v = a && of(a);
    var i = v ? v.slides.indexOf(document.getElementById(a.getAttribute("href").slice(1))) : -1;
    if (i < 0) return;
    go(v, i);
    last = v;
    e.preventDefault();  // only once the scroll has started, so an error leaves the link working
  });

  document.addEventListener("keydown", function (e) {  // Left/Right: the viewer nearest the middle of the window
    if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (lb && lb.open) { lbGo(at + (e.key === "ArrowRight" ? 1 : -1)); e.preventDefault(); return; }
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

  // The full-screen viewer, built on first use.
  var lb = null, lstrip, lrow, lsecs, lcap, lcount, lprev, lnext, sec = 0, at = 0, pushed = false;
  var X = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" ' +
          'fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function title(v) { return v.sec.querySelector("h2").textContent; }

  function build() {
    var chev = (document.querySelector(".arrow .knob") || {}).innerHTML || "&rsaquo;";
    lb = el("dialog", "lb" + (viewers.length > 1 ? "" : " one"));
    lb.setAttribute("aria-label", "Screenshots, full screen");
    lsecs = el("ul", "lb-secs"); lsecs.setAttribute("aria-label", "Sections");
    var stage = el("div", "lb-stage");
    lstrip = el("div", "lb-strip");
    lprev = el("button", "arrow prev", '<span class="knob">' + chev + "</span>");
    lnext = el("button", "arrow next", '<span class="knob">' + chev + "</span>");
    lprev.type = lnext.type = "button";
    lprev.setAttribute("aria-label", "Previous screenshot"); lnext.setAttribute("aria-label", "Next screenshot");
    stage.appendChild(lstrip); stage.appendChild(lprev); stage.appendChild(lnext);
    lcap = el("div", "lb-cap"); lcount = el("span", "count");
    lcap.appendChild(el("span", "text")); lcap.appendChild(lcount);
    lrow = el("ol", "thumbs"); lrow.setAttribute("aria-label", "Screenshots in this section");
    var close = el("button", "lb-close", X); close.type = "button"; close.setAttribute("aria-label", "Close full screen"); close.autofocus = true;
    [lsecs, stage, lcap, lrow, close].forEach(function (n) { lb.appendChild(n); });
    viewers.forEach(function (v, k) {
      var li = el("li"), b = el("button"), t = v.thumbs[0] && v.thumbs[0].querySelector("img");
      b.type = "button";
      if (t) { var im = el("img"); im.src = t.src; im.alt = ""; im.width = t.width; im.height = t.height; im.loading = "lazy"; b.appendChild(im); }
      b.appendChild(document.createTextNode(title(v)));
      b.addEventListener("click", function () { fill(k, 0); });
      li.appendChild(b); lsecs.appendChild(li);
    });
    lprev.addEventListener("click", function () { lbGo(at - 1); });
    lnext.addEventListener("click", function () { lbGo(at + 1); });
    close.addEventListener("click", function () { lb.close(); });
    var queued = false;
    lstrip.addEventListener("scroll", function () {
      if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; show(); }); }
    }, { passive: true });
    window.addEventListener("resize", function () { if (lb.open) lstrip.scrollLeft = at * lstrip.clientWidth; });
    lb.addEventListener("close", function () {
      document.documentElement.classList.remove("lb-open");
      var v = viewers[sec];
      v.strip.scrollLeft = x(v, at);  // the page's viewer waits at the picture last seen; the page itself does not move
      last = v;
      if (pushed) { pushed = false; history.back(); }
    });
    window.addEventListener("popstate", function () { if (lb.open) { pushed = false; lb.close(); } });
    document.body.appendChild(lb);
  }

  function fill(k, i) {  // put section k in the full-screen viewer, at picture i
    var v = viewers[k];
    sec = k; at = i;
    lstrip.textContent = ""; lrow.textContent = "";
    [].forEach.call(lsecs.querySelectorAll("button"), function (b, j) {
      if (j === k) { b.setAttribute("aria-current", "true"); b.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      else b.removeAttribute("aria-current");
    });
    v.slides.forEach(function (s, j) {
      var src = s.querySelector(".frame img"), d = el("div", "lb-slide"), im = el("img");
      im.src = src.src; im.alt = src.alt; im.width = src.width; im.height = src.height; im.decoding = "async";
      if (Math.abs(j - i) > 1) im.loading = "lazy";
      d.appendChild(im); lstrip.appendChild(d);
      var li = el("li"), b = el("button"), t = v.thumbs[j].querySelector("img"), ti = el("img");
      b.type = "button"; ti.src = t.src; ti.alt = t.alt; ti.width = t.width; ti.height = t.height; ti.loading = "lazy";
      b.appendChild(ti); b.addEventListener("click", function () { lbGo(j); });
      li.appendChild(b); lrow.appendChild(li);
    });
    lstrip.scrollLeft = i * lstrip.clientWidth;
    show();
  }

  function show() {  // caption, count, arrows and the marked thumbnail for the picture in view
    var v = viewers[sec], n = v.slides.length, w = lstrip.clientWidth;
    if (w) at = Math.max(0, Math.min(n - 1, Math.round(lstrip.scrollLeft / w)));
    var cap = v.slides[at].querySelector("figcaption span");
    lcap.firstChild.textContent = cap ? cap.textContent : "";
    lcount.textContent = (at + 1) + " of " + n;
    lprev.hidden = at === 0; lnext.hidden = at === n - 1;
    var bs = lrow.querySelectorAll("button"), r = lrow.getBoundingClientRect();
    [].forEach.call(bs, function (b, j) { if (j === at) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    var t = bs[at] && bs[at].getBoundingClientRect();
    if (t && t.left < r.left) lrow.scrollLeft -= r.left - t.left + 8;
    else if (t && t.right > r.right) lrow.scrollLeft += t.right - r.right + 8;
  }

  function lbGo(i) {
    if (i < 0 || i >= viewers[sec].slides.length) return;
    lstrip.scrollTo({ left: i * lstrip.clientWidth, behavior: reduce.matches ? "instant" : "smooth" });
  }

  function open(k, i) {
    if (k < 0 || i < 0) return;
    if (!lb) build();
    document.documentElement.classList.add("lb-open");
    lb.showModal();
    if (!pushed) { history.pushState({ lb: true }, ""); pushed = true; }  // so a phone's Back closes it, not the page
    fill(k, i);
  }
})();
