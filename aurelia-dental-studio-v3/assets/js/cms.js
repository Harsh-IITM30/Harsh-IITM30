/* Aurelia CMS bridge — when Supabase is connected, published admin content appears on the site.
   Blog posts → /blog listing + /blog/post/?slug=…  ·  Verified reviews → /reviews  ·  Consented cases → /smile-gallery */
(function () {
  var CFG = window.AURELIA_CONFIG || {};
  if (!(CFG.supabaseUrl && CFG.supabaseAnonKey)) return;
  var BASE = CFG.supabaseUrl.replace(/\/$/, ""), ROOT = document.body.getAttribute("data-root") || "./";
  var H = { apikey: CFG.supabaseAnonKey, Authorization: "Bearer " + CFG.supabaseAnonKey };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var get = function (path) { return fetch(BASE + "/rest/v1/" + path, { headers: H }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }); };
  var fdate = function (d) { return d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : ""; };
  var postUrl = function (slug) { return ROOT + "blog/post/" + (location.protocol === "file:" ? "index.html" : "") + "?slug=" + encodeURIComponent(slug); };
  var safeUrl = function (u) { return /^(https:\/\/|\/|\.\/|\.\.\/)/.test(u || "") ? u : ""; };

  /* Sanitise CMS HTML to a small allow-list */
  function clean(html) {
    var doc = new DOMParser().parseFromString("<div>" + (html || "") + "</div>", "text/html");
    var ok = { P: 1, H2: 1, H3: 1, UL: 1, OL: 1, LI: 1, STRONG: 1, EM: 1, A: 1, BLOCKQUOTE: 1, BR: 1 };
    (function walk(n) {
      Array.prototype.slice.call(n.children).forEach(function (c) {
        if (!ok[c.tagName]) { c.replaceWith(document.createTextNode(c.textContent)); return; }
        Array.prototype.slice.call(c.attributes).forEach(function (a) { if (!(c.tagName === "A" && a.name === "href" && /^https?:|^\//.test(a.value))) c.removeAttribute(a.name); });
        if (c.tagName === "A") c.setAttribute("rel", "noopener");
        walk(c);
      });
    })(doc.body.firstChild);
    return doc.body.firstChild.innerHTML;
  }

  /* Blog listing */
  var grid = document.getElementById("b-grid");
  if (grid) get("blog_posts?select=slug,title,excerpt,cover_url,published_at,reading_minutes,blog_categories(name)&status=eq.published&order=published_at.desc").then(function (rows) {
    var have = {}; Array.prototype.forEach.call(grid.querySelectorAll(".post-card"), function (a) { have[a.getAttribute("href").replace(/\/(index\.html)?$/, "").split("/").pop()] = 1; });
    rows.filter(function (p) { return !have[p.slug]; }).forEach(function (p) {
      var cat = p.blog_categories ? p.blog_categories.name : "Journal";
      var a = document.createElement("a"); a.className = "post-card"; a.href = postUrl(p.slug); a.dataset.cat = cat; a.dataset.search = (p.title + " " + (p.excerpt || "") + " " + cat).toLowerCase();
      a.innerHTML = '<div class="post-card__img">' + (safeUrl(p.cover_url) ? '<img src="' + esc(p.cover_url) + '" alt="' + esc(p.title) + '" loading="lazy">' : "") + '</div><div class="post-card__body"><span class="cat">' + esc(cat) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.excerpt) + '</p><div class="meta"><span>' + fdate(p.published_at) + "</span><span>" + (p.reading_minutes || 4) + ' min read</span></div><span class="link-arrow">Read Article <span class="arrow">→</span></span></div>';
      grid.insertBefore(a, grid.firstChild);
    });
  });

  /* Dynamic article page */
  var art = document.getElementById("cms-article");
  if (art) {
    var slug = new URLSearchParams(location.search).get("slug");
    get("blog_posts?select=*,blog_categories(name)&status=eq.published&slug=eq." + encodeURIComponent(slug || "")).then(function (rows) {
      var p = rows[0];
      if (!p) { art.innerHTML = '<h1 class="h2">Article not found.</h1><p><a class="link-arrow" href="' + ROOT + 'blog/">Back to the blog →</a></p>'; return; }
      document.title = (p.seo_title || p.title) + " | Aurelia Dental Studio";
      var md = document.querySelector('meta[name="description"]'); md && md.setAttribute("content", p.seo_description || p.excerpt || "");
      art.innerHTML = '<span class="eyebrow">' + esc(p.blog_categories ? p.blog_categories.name : "Journal") + '</span><h1 class="h1" style="font-size:clamp(40px,5vw,72px)">' + esc(p.title) + '</h1><p class="muted" style="margin:18px 0 32px">' + fdate(p.published_at) + " · " + (p.reading_minutes || 4) + " min read</p>" +
        (safeUrl(p.cover_url) ? '<img src="' + esc(p.cover_url) + '" alt="" style="width:100%;border-radius:14px;aspect-ratio:21/9;object-fit:cover;margin-bottom:48px">' : "") + '<div class="prose">' + clean(p.body_html) + '</div><p style="margin-top:48px"><a class="btn btn--gold" href="' + ROOT + 'book-appointment/">Book Appointment →</a></p>';
    });
  }

  /* Reviews — only verified + published */
  var rg = document.getElementById("r-grid");
  if (rg) get("reviews?select=*&is_published=eq.true&is_verified=eq.true&order=review_date.desc").then(function (rows) {
    if (!rows.length) return;
    rg.innerHTML = rows.map(function (r) { return '<article class="review-card" data-cat="' + esc(r.category) + '"><div class="stars">' + "★".repeat(r.rating) + "☆".repeat(5 - r.rating) + "</div><blockquote>“" + esc(r.body) + '”</blockquote><footer><div><strong style="color:var(--ivory)">' + esc(r.author_name) + "</strong><br>" + fdate(r.review_date) + " · " + esc(r.category || "") + "</div></footer></article>"; }).join("");
    Array.prototype.forEach.call(document.querySelectorAll(".sample-tag"), function (t) { t.remove(); });
  });

  /* Gallery — consented, published cases */
  var gg = document.getElementById("g-grid");
  if (gg) get("gallery_cases?select=*&is_published=eq.true&consent_confirmed=eq.true&order=created_at.desc").then(function (rows) {
    rows.filter(function (c) { return safeUrl(c.before_url) && safeUrl(c.after_url); }).forEach(function (c) {
      var el = document.createElement("article"); el.className = "case-card"; el.dataset.cat = c.category;
      el.innerHTML = '<div class="ba" style="--pos:50%"><img src="' + esc(c.before_url) + '" alt="' + esc(c.title) + ' — before"><div class="ba__after"><img src="' + esc(c.after_url) + '" alt="' + esc(c.title) + ' — after"></div><div class="ba__handle" aria-hidden="true"><span class="ba__knob"><svg class="icon"><use href="#i-lr"/></svg></span></div><input class="ba__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after"><span class="ba__label ba__label--b">Before</span><span class="ba__label ba__label--a">After</span></div><div class="case-card__body"><div><span class="cat">' + esc(c.category) + "</span><h3>" + esc(c.title) + "</h3></div></div>";
      gg.insertBefore(el, gg.firstChild); window.AureliaInitBA && window.AureliaInitBA(el.querySelector(".ba"));
    });
  });
})();
