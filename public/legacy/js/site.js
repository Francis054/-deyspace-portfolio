(function () {
  var root = document.documentElement;
  var key = "deyspace-theme";
  function theme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function apply(t) {
    root.setAttribute("data-theme", t);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", t === "light" ? "true" : "false");
      btn.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
      btn.textContent = t === "light" ? "☾" : "☀";
    }
  }
  try {
    var saved = localStorage.getItem(key);
    apply(saved === "light" || saved === "dark" ? saved : "dark");
  } catch (e) { apply("dark"); }
  var toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    var next = theme() === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(key, next); } catch (err) {}
  });

  var menu = document.getElementById("nav-panel");
  var burger = document.getElementById("menu-btn");
  function setMenu(open) {
    if (!menu || !burger) return;
    menu.dataset.open = open ? "true" : "false";
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (burger) burger.addEventListener("click", function () { setMenu(menu.dataset.open !== "true"); });
  if (menu) menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var narrowQ = window.matchMedia("(max-width: 1100px)");
  function narrow() { return narrowQ.matches; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function localHref(h) {
    if (!h) return "";
    if (/^https?:/.test(h)) return h;
    var m = String(h).match(/^\/portfolio#(.*)$/);
    if (m) return "#" + m[1];
    if (h.charAt(0) === "#") return h;
    return "";
  }

  var GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF";
  document.querySelectorAll("[data-rain]").forEach(function (cv) {
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    cv.style.opacity = cv.getAttribute("data-opacity") || "0.28";
    var color = cv.getAttribute("data-ink") || "#050705";
    var mobile = window.matchMedia("(max-width: 800px)").matches;
    var size = mobile ? 15 : 17;
    var w = 1, h = 1, cols = 0, drops = [], speeds = [], raf = 0, last = 0, inView = false, pageOn = true, warmed = false;
    function resize() {
      var r = cv.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = size + 'px "JetBrains Mono", monospace';
      cols = Math.ceil(w / size);
      drops = []; speeds = [];
      for (var i = 0; i < cols; i++) { drops.push(Math.random() * -(h / size)); speeds.push(0.35 + Math.random() * 0.65); }
    }
    function step() {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = color;
      for (var i = 0; i < cols; i++) {
        if (mobile && i % 2) continue;
        var y = drops[i] * size;
        if (y > 0) ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * size, y);
        drops[i] += speeds[i];
        if (y > h && Math.random() > 0.975) { drops[i] = Math.random() * -12; speeds[i] = 0.35 + Math.random() * 0.65; }
      }
    }
    resize();
    if (reduce) { for (var k = 0; k < 140; k++) step(); return; }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (!inView || !pageOn || now - last < 48) return;
      last = now;
      step();
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries.some(function (x) { return x.isIntersecting; });
        if (inView && !warmed) { warmed = true; for (var n = 0; n < 110; n++) step(); }
      }).observe(cv);
    } else { inView = true; for (var n2 = 0; n2 < 110; n2++) step(); }
    document.addEventListener("visibilitychange", function () { pageOn = !document.hidden; });
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
  });

  document.querySelectorAll("[data-term]").forEach(function (box) {
    var body = box.querySelector(".term-body");
    var src = box.getAttribute("data-src") || "";
    if (!body || reduce || !src) return;
    var chars = [];
    src.split(/(\[\[[^\]]+\]\])/g).forEach(function (part) {
      var hi = part.indexOf("[[") === 0;
      var s = hi ? part.slice(2, -2) : part;
      for (var i = 0; i < s.length; i++) chars.push({ c: s.charAt(i), h: hi });
    });
    var glyphs = "01#$%&*+=<>?/\\|{}[]ABCDEFabcdef0123456789";
    var rev = 0, tick = 0, started = false;
    function draw() {
      var html = "", run = null;
      chars.forEach(function (x, i) {
        var c = x.c;
        if (i >= rev && c.trim() !== "") c = glyphs[(i * 7 + tick * 13) % glyphs.length];
        if (run && run.h === x.h) run.s += c;
        else { if (run) html += run.h ? "<strong>" + esc(run.s) + "</strong>" : esc(run.s); run = { h: x.h, s: c }; }
      });
      if (run) html += run.h ? "<strong>" + esc(run.s) + "</strong>" : esc(run.s);
      body.innerHTML = html + '<span class="cur" aria-hidden="true"></span>';
    }
    function play() {
      var t0 = performance.now();
      function step(now) {
        var k = Math.min(1, (now - t0) / 2400);
        rev = Math.floor((1 - Math.pow(1 - k, 2)) * chars.length);
        tick++;
        draw();
        if (k < 1) requestAnimationFrame(step);
        else { rev = chars.length; draw(); }
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (x) { return x.isIntersecting; }) && !started) { started = true; io.disconnect(); play(); }
      }, { threshold: 0.25 });
      io.observe(box);
    } else play();
  });

  var bento = document.querySelector(".ab");
  if (bento) {
    var cards = bento.querySelectorAll(".ab-c");
    function reveal() { cards.forEach(function (c) { c.classList.add("in"); }); }
    if (reduce || !("IntersectionObserver" in window)) reveal();
    else {
      var bio = new IntersectionObserver(function (entries) {
        if (entries.some(function (x) { return x.isIntersecting; })) { reveal(); bio.disconnect(); }
      }, { threshold: 0.08 });
      bio.observe(bento);
    }
    if (!reduce) cards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  function chip(it) {
    if (!it.chip) return "";
    return '<span class="chip ' + esc(it.tone || "ok") + '">' + (it.tone === "wip" ? "<i></i>" : "") + esc(it.chip) + "</span>";
  }
  // Links to other pages of this site are dropped entirely on the home page.
  function otherPage(l) {
    var raw = l && l.href ? String(l.href) : "";
    return !!raw && !localHref(raw);
  }
  function linkEl(l, primary) {
    if (otherPage(l)) return "";
    var h = localHref(l && l.href);
    if (h) {
      var ext = h.indexOf("http") === 0;
      return '<a class="lk' + (primary ? " pri" : "") + '" href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(l.label || "Open") + "</a>";
    }
    return '<span class="lk off">' + esc((l && (l.off || l.label)) || "Placeholder") + "</span>";
  }
  function bullets(list) {
    return '<ul class="cs-ul">' + (list || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function blocks(w) {
    return '<div class="cs-b"><span class="cs-l">Goal</span><p>' + esc(w.goal) + "</p></div>" +
      '<div class="cs-b"><span class="cs-l">What I built or did</span>' + bullets(w.built) + "</div>" +
      '<div class="cs-b"><span class="cs-l">What I learned</span><p>' + esc(w.learn) + "</p></div>";
  }
  function focusPanel(it) {
    var f = it.f;
    var term = (f.term || []).map(function (line) {
      var cls = line.indexOf("[!]") === 0 ? "bad" : (line.charAt(0) === "#" || line.indexOf("[+]") === 0 ? "g" : "");
      return '<span class="' + cls + '">' + esc(line) + "</span>";
    }).join("\n");
    var tools = (f.tools || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    var more = it.link ? linkEl(it.link, true) : "";
    return '<div class="eyebrow"><span class="pcat">' + esc(it.eyebrow || "") + "</span>" + chip(it) + "</div><h4>" + esc(it.title) + '</h4><pre class="snip">' + term + '</pre><div class="cgrid"><div class="cs-b"><span class="cs-l">What I practise</span><p>' + esc(f.practise) + '</p></div><div class="cs-b"><span class="cs-l">Defensive habit</span><p>' + esc(f.habit) + '</p></div><div class="cs-b"><span class="cs-l">Example lab exercises</span>' + bullets(f.exercises) + '</div><div class="cs-b"><span class="cs-l">Level</span><p>' + esc(f.level) + '</p><p class="dim">Bootcamp, lab and self-study. Not a professional engagement.</p></div></div><div class="cfoot"><span class="stk">' + tools + '</span><div class="lks">' + more + "</div></div>";
  }
  function capsHtml(caps) {
    return "<ul class=\"caps\">" + (caps || []).map(function (c, i) {
      if (Array.isArray(c)) return '<li class="kv"><span>' + esc(c[0]) + "</span><span>" + esc(c[1]) + "</span></li>";
      return "<li><span>" + esc(String(i + 1).padStart(2, "0")) + "</span>" + esc(c) + "</li>";
    }).join("") + "</ul>";
  }

  var shows = [];
  if (window.DS_SETS) {
    document.querySelectorAll("[data-set]").forEach(function (rootEl) {
      var cfg = window.DS_SETS[rootEl.getAttribute("data-set")];
      if (!cfg) return;
      var items = cfg.items, n = items.length, style = cfg.style;
      rootEl.classList.add("dsv", "side-l", style === "cards" ? "sc-cards" : style);
      if (reduce) rootEl.classList.add("calm");
      var states = items.map(function (it) {
        if (style === "case" && it.w) {
          var links = (it.w.links || []).map(function (l, j) { return linkEl(l, j === 0); }).join("");
          var stack = (it.w.stack || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
          return '<div class="sc-state"><div class="chead"><div class="vis"><p class="vcap">Illustrative mockup · screenshot placeholder</p></div><div class="ctext"><div class="eyebrow"><span class="pcat">' + esc(it.w.cat) + "</span>" + chip(it) + "</div><h4>" + esc(it.title) + '</h4><p class="one">' + esc(it.summary) + '</p></div></div><div class="cgrid">' + blocks(it.w) + '</div><div class="cfoot"><span class="stk">' + stack + '</span><div class="lks">' + links + "</div></div></div>";
        }
        if (style === "focus" && it.f) {
          return '<div class="sc-state">' + focusPanel(it) + "</div>";
        }
        var more = it.link ? linkEl(it.link, true) : "";
        return '<div class="sc-state"><div class="copy"><div class="eyebrow"><span>' + esc(it.eyebrow || "") + "</span>" + chip(it) + "</div><h4>" + esc(it.title) + '</h4><p class="sum">' + esc(it.summary) + '</p><p class="k">' + esc(cfg.capsLabel || "") + "</p>" + capsHtml(it.caps) + '<div class="lks">' + more + "</div></div></div>";
      }).join("");
      var rail = items.map(function () { return "<i></i>"; }).join("");
      var list = items.map(function (it, i) {
        var open = '<div class="sc-item" tabindex="0" data-i="' + i + '">';
        var inline = "";
        if (style === "case" && it.w) inline = '<div class="cdet">' + blocks(it.w) + '<span class="stk">' + (it.w.stack || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</span></div>";
        else if (style === "focus" && it.f) inline = '<div class="cdet">' + focusPanel(it) + "</div>";
        else if (style === "cards") inline = '<ul class="bul">' + (it.caps || []).map(function (c) { return "<li>" + esc(Array.isArray(c) ? (c[1] || c[0]) : c) + "</li>"; }).join("") + "</ul>";
        else inline = '<div class="det"><p>' + esc(it.summary) + "</p>" + capsHtml(it.caps) + "</div>";
        var href = it.link && !otherPage(it.link) ? localHref(it.link.href) : "";
        var go = href ? '<a class="tl" href="' + esc(href) + '">' + esc(it.link.label) + " →</a>" : (it.link && it.link.off && !otherPage(it.link) ? '<span class="tl off">' + esc(it.link.off) + "</span>" : "");
        if (style === "case" || style === "focus") return open + '<span class="bigidx">' + esc(it.glyph) + '</span><span class="ptop"><span class="pcat">' + esc(it.eyebrow || "") + "</span>" + chip(it) + "</span><h3>" + esc(it.title) + '</h3><p class="clamp">' + esc(it.summary) + "</p>" + inline + go + "</div>";
        if (style === "cards") return open + '<span class="num">' + esc(it.glyph) + "</span><h3>" + esc(it.title) + "</h3><p>" + esc(it.summary) + "</p>" + inline + go + "</div>";
        return open + '<span class="num">' + esc(it.glyph) + '</span><span class="rt"><b>' + esc(it.title) + "</b><em>" + esc(it.sub || "") + '</em></span><span class="rc">' + chip(it) + "</span>" + inline + go + "</div>";
      }).join("");
      rootEl.innerHTML = '<div class="grid"><aside class="aside"><div class="inner"><div class="top"><span>' + esc(cfg.top) + '</span><span class="sc-count"><b>01</b> / ' + String(n).padStart(2, "0") + '</span></div><div class="sc-stage">' + states + '</div><div class="sc-rail">' + rail + '</div></div></aside><div class="list">' + list + "</div></div>";
      shows.push(rootEl);
      function select(i) {
        i = Math.max(0, Math.min(n - 1, i));
        rootEl.querySelectorAll(".sc-item").forEach(function (el, idx) { el.classList.toggle("on", idx === i); });
        rootEl.querySelectorAll(".sc-state").forEach(function (el, idx) { el.classList.toggle("on", idx === i); });
        rootEl.querySelectorAll(".sc-rail i").forEach(function (el, idx) { el.classList.toggle("f", idx <= i); });
        var count = rootEl.querySelector(".sc-count");
        if (count) count.innerHTML = "<b>" + String(i + 1).padStart(2, "0") + "</b> / " + String(n).padStart(2, "0");
      }
      rootEl._select = select;
      select(0);
      rootEl.querySelectorAll(".sc-item").forEach(function (el) {
        var i = Number(el.getAttribute("data-i"));
        el.addEventListener("mouseenter", function () { select(i); });
        el.addEventListener("focus", function () { select(i); });
        el.addEventListener("click", function (e) { if (e.target.closest("a")) return; select(i); });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); } });
        if (!reduce) el.addEventListener("mousemove", function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--mx", (e.clientX - r.left) + "px");
          el.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      });
      if (reduce) rootEl.querySelectorAll(".sc-item").forEach(function (el) { el.classList.add("seen"); });
    });
  }
  function showcaseScroll() {
    shows.forEach(function (box) {
      var items = box.querySelectorAll(".sc-item");
      var line = window.innerHeight * 0.5, best = 0, bd = 1e9;
      items.forEach(function (el, i) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) el.classList.add("seen");
        if (narrow()) return;
        var d = Math.abs(r.top + r.height / 2 - line);
        if (d < bd) { bd = d; best = i; }
      });
      if (!narrow() && box._select) box._select(best);
    });
  }
  if (shows.length) {
    if (!reduce) {
      window.addEventListener("scroll", showcaseScroll, { passive: true });
      window.addEventListener("resize", showcaseScroll);
      showcaseScroll();
    } else shows.forEach(function (box) { box.querySelectorAll(".sc-item").forEach(function (el) { el.classList.add("seen"); }); });
  }

  var form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = document.getElementById("form-status");
    var email = form.querySelector("[name=email]");
    var message = form.querySelector("[name=message]");
    if (!email.value.includes("@") || message.value.trim().length < 8) {
      status.textContent = "Enter an email and a short message. Nothing was sent.";
      return;
    }
    status.textContent = "Nothing was sent. This form is a prototype and is not connected to an inbox.";
  });
})();
