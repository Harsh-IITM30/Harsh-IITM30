/* Aurelia — interactions (vanilla, no dependencies) */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ROOT = document.body.getAttribute("data-root") || "./";

  /* file:// support — folder links → index.html */
  if (location.protocol === "file:") {
    $$("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (/^(https?:|mailto:|tel:|#)/.test(h)) return;
      var parts = h.split(/([?#].*)/);
      if (parts[0].slice(-1) === "/" || parts[0] === "." ) a.setAttribute("href", parts[0].replace(/\/?$/, "/") + "index.html" + (parts[1] || ""));
    });
  }

  /* Header: transparent over hero → solid on scroll */
  var header = $(".site-header");
  var overlay = header && header.getAttribute("data-overlay") === "1";
  function onScroll() {
    var y = window.scrollY;
    if (overlay) {
      var solid = y > 40;
      header.classList.toggle("is-solid", solid);
      header.classList.toggle("is-overlay", !solid);
    }
    var media = $("[data-parallax]");
    if (media && !reduce && y < window.innerHeight) media.style.transform = "translate3d(0," + (y * 0.18) + "px,0)";
    var sc = $(".sticky-consult");
    if (sc) sc.classList.toggle("is-visible", y > 700 && (window.innerHeight + y) < document.body.scrollHeight - 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Mega menu: keyboard + touch */
  $$(".nav__item--mega").forEach(function (item) {
    var link = $(".nav__link", item);
    item.addEventListener("mouseenter", function () { link.setAttribute("aria-expanded", "true"); });
    item.addEventListener("mouseleave", function () { link.setAttribute("aria-expanded", "false"); item.classList.remove("is-open"); });
    link.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown" || ev.key === " ") { ev.preventDefault(); item.classList.add("is-open"); link.setAttribute("aria-expanded", "true"); var f = $(".mega a", item); f && f.focus(); }
    });
    item.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { item.classList.remove("is-open"); link.setAttribute("aria-expanded", "false"); link.focus(); } });
    item.addEventListener("focusout", function () { setTimeout(function () { if (!item.contains(document.activeElement)) { item.classList.remove("is-open"); link.setAttribute("aria-expanded", "false"); } }, 0); });
  });

  /* Drawer */
  var drawer = $("#drawer"), burger = $(".burger");
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    burger && burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { var c = $(".drawer__close", drawer); c && c.focus(); } else burger && burger.focus();
  }
  burger && burger.addEventListener("click", function () { setDrawer(true); });
  $$("[data-close]", drawer || document).forEach(function (b) { b.addEventListener("click", function () { setDrawer(false); }); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && drawer && drawer.classList.contains("is-open")) setDrawer(false); });


  /* ---------- Scroll-driven layer ---------- */
  // progress line
  var prog = document.createElement("div"); prog.className = "scroll-progress"; prog.setAttribute("aria-hidden", "true"); document.body.appendChild(prog);
  // auto-tag every content block below the hero for scroll reveal
  var GRIDS = ".t-grid,.dir-grid,.doc-grid,.post-grid,.clinic-row,.pillars,.benefits,.steps,.mini-posts,.thumbs,.checks,.bullets,.info-list,.facts,.filters,.trust__grid,.opt-grid,.tags,.kpis";
  $$("main section:not(.hero):not(.page-hero)").forEach(function (sec) {
    $$(GRIDS, sec).forEach(function (g) { if (!g.closest(".stagger") && !g.closest(".lightbox")) g.classList.add("stagger"); });
    $$(".container > *, .container > .split > *, .container > .section-head > *, .about__content > *", sec).forEach(function (el) {
      if (el.matches("script,.stagger,.reveal,.reveal-mask,nav[aria-label=Breadcrumb],.lightbox") || el.closest(".stagger,.reveal,.reveal-mask,.panel")) return;
      el.classList.add("reveal");
    });
  });
  // word-by-word headings
  function splitWords(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          var w = document.createElement("span"); w.className = "w"; var i = document.createElement("span"); i.textContent = part; w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR") splitWords(n);
    });
  }
  var heads = reduce ? [] : $$("main section:not(.hero) h2.h2, .page-hero h1");
  heads.forEach(function (h) {
    var label = h.textContent; var wrap = document.createElement("span"); wrap.className = "sw"; wrap.setAttribute("aria-hidden", "true");
    while (h.firstChild) wrap.appendChild(h.firstChild);
    h.appendChild(wrap); splitWords(wrap); h.setAttribute("aria-label", label.trim()); h.classList.add("split-h");
    $$(".w > span", h).forEach(function (s, i) { s.style.transitionDelay = (i * 0.055 + (h.closest(".page-hero") ? .25 : 0)) + "s"; });
  });
  // parallax media
  var pxEls = reduce ? [] : $$(".split__img, .about__media, .cta-band__bg, .featured-post__img, .journey__img");
  pxEls.forEach(function (el) { el.setAttribute("data-px", ""); });
  // count-up stats
  function countUp(el) {
    var m = el.textContent.match(/^([\d.]+)(.*)$/); if (!m) return;
    var target = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, rest = m[2], t0 = null;
    function tick(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1600); k = 1 - Math.pow(1 - k, 3); el.textContent = (target * k).toFixed(dec) + rest; if (k < 1) requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  }
  // pinned horizontal journey
  var journey = $(".journey"), jTrack = journey && $(".journey__track", journey);
  function journeyActive() { return journey && !reduce && window.innerWidth > 900; }
  function sizeJourney() { if (!journey) return; if (journeyActive()) { journey.style.height = (jTrack.scrollWidth - window.innerWidth + window.innerHeight) + "px"; } else { journey.style.height = ""; jTrack.style.transform = ""; } }
  window.addEventListener("resize", sizeJourney); window.addEventListener("load", sizeJourney); sizeJourney();
  var ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight, max = document.documentElement.scrollHeight - vh;
    prog.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    pxEls.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      var off = (r.top + r.height / 2 - vh / 2) / vh; el.style.setProperty("--py", (off * -9).toFixed(2) + "%");
    });
    if (journeyActive()) {
      var jr = journey.getBoundingClientRect(), total = journey.offsetHeight - vh;
      var p = Math.min(1, Math.max(0, -jr.top / total));
      jTrack.style.transform = "translate3d(" + (-p * (jTrack.scrollWidth - window.innerWidth)) + "px,0,0)";
      var bar = $(".journey__bar span", journey); bar && (bar.style.transform = "scaleX(" + p + ")");
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  /* Reveal on scroll */
  var targets = $$(".reveal, .reveal-mask, .stagger, .split-h, .trust__item strong");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); if (en.target.matches(".trust__item strong")) countUp(en.target); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  } else targets.forEach(function (t) { t.classList.add("is-in"); });

  /* FAQ accordion */
  $$(".faq__q").forEach(function (q, i) {
    var a = q.nextElementSibling, id = "faq-a-" + i;
    a.id = id; q.setAttribute("aria-controls", id);
    q.addEventListener("click", function () { q.setAttribute("aria-expanded", q.getAttribute("aria-expanded") === "true" ? "false" : "true"); });
  });

  /* Carousel */
  $$(".carousel").forEach(function (c) {
    var track = $(".carousel__track", c);
    function step(dir) { var card = track.firstElementChild; var w = card ? card.getBoundingClientRect().width + 20 : 300; track.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" }); }
    var p = $(".carousel__btn--prev", c), n = $(".carousel__btn--next", c);
    p && p.addEventListener("click", function () { step(-1); });
    n && n.addEventListener("click", function () {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) track.scrollTo({ left: 0, behavior: "smooth" }); else step(1);
    });
  });

  /* Before / after slider (range input = keyboard + touch + mouse) */
  function initBA(el) {
    if (el.__ba) return; el.__ba = true;
    var range = $(".ba__range", el);
    function set(v) { el.style.setProperty("--pos", v + "%"); range.value = v; }
    range.addEventListener("input", function () { set(range.value); });
    var dragging = false;
    function fromEvent(ev) { var r = el.getBoundingClientRect(); var x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left; set(Math.max(0, Math.min(100, x / r.width * 100))); }
    el.addEventListener("pointerdown", function (ev) { dragging = true; fromEvent(ev); });
    window.addEventListener("pointermove", function (ev) { if (dragging) fromEvent(ev); });
    window.addEventListener("pointerup", function () { dragging = false; });
  }
  $$(".ba").forEach(initBA);
  window.AureliaInitBA = initBA;

  function imgSet(name) {
    return '<picture><source type="image/webp" srcset="' + ROOT + 'assets/img/' + name + '-sm.webp 800w, ' + ROOT + 'assets/img/' + name + '.webp 1600w" sizes="(max-width:900px) 100vw, 60vw"><img src="' + ROOT + 'assets/img/' + name + '.jpg" alt="" decoding="async"></picture>';
  }
  var casesEl = $("#cases-data");
  var CASES = casesEl ? JSON.parse(casesEl.textContent) : [];
  function swapBA(el, c) {
    var pics = $$("picture", el);
    pics[0].outerHTML = imgSet(c.before);
    pics[1].outerHTML = imgSet(c.after);
    var imgs = $$("img", el); imgs[0].alt = c.title + " — before"; imgs[1].alt = c.title + " — after";
    el.style.setProperty("--pos", "50%"); $(".ba__range", el).value = 50;
  }

  /* Home: transformation filters + thumbs */
  var homeBA = $("#home-ba");
  if (homeBA) {
    var thumbs = $$("#home-thumbs .thumb");
    function show(i) {
      var c = CASES[i]; if (!c) return;
      el = homeBA; homeBA.style.opacity = 0;
      setTimeout(function () {
        swapBA(homeBA, c); homeBA.style.opacity = 1;
        $("#home-case-title").textContent = c.title; $("#home-case-sum").textContent = c.summary;
        $("#home-case-link").setAttribute("href", ROOT + "smile-gallery/" + c.slug + "/" + (location.protocol === "file:" ? "index.html" : ""));
      }, reduce ? 0 : 220);
      thumbs.forEach(function (t) { t.classList.toggle("is-active", +t.dataset.idx === i); });
    }
    var el; homeBA.style.transition = "opacity .25s";
    thumbs.forEach(function (t) { t.addEventListener("click", function () { show(+t.dataset.idx); }); });
    $$(".story .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$(".story .chip").forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
        chip.classList.add("is-active"); chip.setAttribute("aria-pressed", "true");
        var cat = chip.dataset.cat, first = -1;
        thumbs.forEach(function (t) { var match = t.dataset.cat === cat; t.classList.toggle("is-hidden", false); if (match && first < 0) first = +t.dataset.idx; });
        // order: matching category first
        var box = $("#home-thumbs");
        thumbs.slice().sort(function (a, b) { return (b.dataset.cat === cat) - (a.dataset.cat === cat); }).forEach(function (t) { box.appendChild(t); });
        if (first >= 0) show(first);
      });
    });
  }

  /* Generic filter groups */
  function filterGroup(filtersSel, itemsSel, opts) {
    var wrap = $(filtersSel); if (!wrap) return;
    var items = $$(itemsSel), search = opts && opts.search ? $(opts.search) : null, empty = opts && opts.empty ? $(opts.empty) : null;
    var state = { cat: "all", q: "" };
    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var ok = (state.cat === "all" || it.dataset.cat === state.cat) && (!state.q || (it.dataset.search || it.textContent.toLowerCase()).indexOf(state.q) > -1);
        if (opts && opts.skipFeatured && it.hasAttribute("data-featured") && state.cat === "all" && !state.q) ok = false;
        it.classList.toggle("is-hidden", !ok); if (ok) shown++;
      });
      empty && empty.classList.toggle("is-hidden", shown > 0);
      opts && opts.after && opts.after();
    }
    $$(".chip", wrap).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$(".chip", wrap).forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
        chip.classList.add("is-active"); chip.setAttribute("aria-pressed", "true");
        state.cat = chip.dataset.filter; apply();
      });
    });
    search && search.addEventListener("input", function () { state.q = search.value.trim().toLowerCase(); apply(); });
    var params = new URLSearchParams(location.search);
    if (params.get("q") && search) { search.value = params.get("q"); state.q = search.value.toLowerCase(); }
    apply();
    return apply;
  }
  filterGroup("#t-filters", "#t-grid .dir-card", { search: "#t-search", empty: "#t-empty" });
  filterGroup("#g-filters", "#g-grid .case-card");
  filterGroup("#r-filters", "#r-grid .review-card");

  /* Blog: filter + search + pagination */
  if ($("#b-grid")) {
    var PER = 6, page = 1, pager = $("#b-pages");
    function paginate() {
      var vis = $$("#b-grid .post-card").filter(function (c) { return !c.classList.contains("is-hidden"); });
      var pages = Math.max(1, Math.ceil(vis.length / PER)); if (page > pages) page = 1;
      vis.forEach(function (c, i) { c.style.display = (i >= (page - 1) * PER && i < page * PER) ? "" : "none"; });
      pager.innerHTML = "";
      if (pages > 1) for (var p = 1; p <= pages; p++) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = p; b.className = p === page ? "is-active" : ""; b.setAttribute("aria-label", "Page " + p);
        (function (n) { b.addEventListener("click", function () { page = n; paginate(); $("#b-grid").scrollIntoView({ behavior: "smooth", block: "start" }); }); })(p);
        pager.appendChild(b);
      }
    }
    filterGroup("#b-filters", "#b-grid .post-card", { search: "#b-search", empty: "#b-empty", skipFeatured: true, after: function () { page = 1; paginate(); } });
  }

  /* Gallery lightbox */
  var lb = $("#lightbox");
  if (lb) {
    var cur = 0, holder = $("#lb-ba"), lastFocus;
    function render() {
      var c = CASES[cur];
      holder.innerHTML = '<div class="ba" style="--pos:50%">' + imgSet(c.before) + '<div class="ba__after">' + imgSet(c.after) + '</div><div class="ba__handle" aria-hidden="true"><span class="ba__knob"><svg class="icon"><use href="#i-lr"/></svg></span></div><input class="ba__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after"><span class="ba__label ba__label--b">Before</span><span class="ba__label ba__label--a">After</span></div>';
      initBA($(".ba", holder));
      $("#lb-title").textContent = c.title; $("#lb-sum").textContent = c.cat + " · " + c.summary;
    }
    function open(i) { cur = i; render(); lastFocus = document.activeElement; lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $(".lightbox__close", lb).focus(); }
    function close() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
    $$(".js-lightbox").forEach(function (b) { b.addEventListener("click", function () { open(+b.dataset.idx); }); });
    $(".lightbox__close", lb).addEventListener("click", close);
    lb.addEventListener("click", function (ev) { if (ev.target === lb) close(); });
    $("#lb-prev").addEventListener("click", function () { cur = (cur - 1 + CASES.length) % CASES.length; render(); });
    $("#lb-next").addEventListener("click", function () { cur = (cur + 1) % CASES.length; render(); });
    document.addEventListener("keydown", function (ev) {
      if (!lb.classList.contains("is-open")) return;
      if (ev.key === "Escape") close();
      if (ev.key === "ArrowRight" && ev.target.type !== "range") $("#lb-next").click();
      if (ev.key === "ArrowLeft" && ev.target.type !== "range") $("#lb-prev").click();
    });
  }

  /* TOC active state */
  var tocLinks = $$(".toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var hio = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) tocLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + x.target.id); }); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    $$(".prose h2[id]").forEach(function (h) { hio.observe(h); });
  }
  $$(".js-copy").forEach(function (b) {
    b.addEventListener("click", function () {
      navigator.clipboard && navigator.clipboard.writeText(location.href.replace(/index\.html$/, "")).then(function () { b.setAttribute("aria-label", "Link copied"); b.style.color = "var(--gold)"; });
    });
  });

  /* ---------- Validation helpers (shared) ---------- */
  var V = {
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
    phone: function (v) { var d = v.replace(/[^\d+]/g, ""); var digits = d.replace(/\D/g, ""); return /^\+?\d+$/.test(d) && digits.length >= 10 && digits.length <= 13; },
    name: function (v) { return v.trim().length >= 2 && v.trim().length <= 100; }
  };
  function fieldError(input, msg) {
    var f = input.closest(".field"); if (!f) return;
    f.classList.toggle("has-error", !!msg);
    var er = $(".field__err", f); if (er) er.textContent = msg || "";
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  window.AureliaValidate = { V: V, fieldError: fieldError };

  /* Contact / enquiry form */
  var cf = $("#contact-form");
  if (cf) {
    cf.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var status = $(".form-status", cf), btn = $("button[type=submit]", cf);
      if (cf.website.value) return; // honeypot
      var ok = true;
      var checks = [[cf.name, V.name(cf.name.value), "Please enter your full name."], [cf.phone, V.phone(cf.phone.value), "Please enter a valid phone number (10–13 digits)."], [cf.email, V.email(cf.email.value), "Please enter a valid email address."], [cf.message, cf.message.value.trim().length >= 5, "Please add a short message."]];
      checks.forEach(function (c) { fieldError(c[0], c[1] ? "" : c[2]); if (!c[1]) ok = false; });
      if (!ok) { var first = $("[aria-invalid=true]", cf); first && first.focus(); return; }
      btn.disabled = true; btn.firstChild.textContent = "Sending… ";
      var row = { full_name: cf.name.value.trim(), phone: cf.phone.value.trim(), email: cf.email.value.trim().toLowerCase(), treatment_interest: cf.treatment_interest.value || null, message: cf.message.value.trim(), source: "contact" };
      var res = await window.AureliaAPI.insert("enquiries", row);
      btn.disabled = false; btn.firstChild.textContent = "Send Enquiry ";
      status.className = "form-status " + (res.ok ? "is-success" : "is-error");
      status.textContent = res.ok ? "Thank you — your enquiry has been received. Our team will be in touch shortly." + (res.demo ? " (Demo mode: connect Supabase in assets/js/config.js to store enquiries.)" : "") : "Sorry, something went wrong sending your enquiry. Please try again, or call us directly.";
      if (res.ok) cf.reset();
    });
  }

  /* Newsletter */
  $$(".js-newsletter").forEach(function (f) {
    f.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var msg = $(".newsletter__msg", f), input = f.email;
      if (!V.email(input.value)) { msg.textContent = "Please enter a valid email address."; msg.style.color = "#e9967a"; input.focus(); return; }
      msg.style.color = ""; msg.textContent = "Subscribing…";
      var res = await window.AureliaAPI.insert("newsletter_subscribers", { email: input.value.trim().toLowerCase(), source: "footer" });
      msg.textContent = res.ok ? (res.already ? "You're already subscribed — thank you!" : "Thank you for subscribing!") + (res.demo ? " (demo)" : "") : "Couldn't subscribe right now. Please try again.";
      if (res.ok) f.reset();
    });
  });
})();
