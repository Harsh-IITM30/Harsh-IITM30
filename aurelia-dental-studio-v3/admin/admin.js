/* Aurelia Admin — Supabase Auth + REST, role-aware, with a local demo mode. */
(function () {
  "use strict";
  var CFG = window.AURELIA_CONFIG || {}, DATA = window.AURELIA_DATA || {};
  var LIVE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  var BASE = LIVE ? CFG.supabaseUrl.replace(/\/$/, "") : "";
  var app = document.getElementById("app"), modal = document.getElementById("modal"), mbox = document.getElementById("modal-box");
  var session = null, role = null, current = "dashboard", cache = {};
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ================= data adapter ================= */
  function authHeaders(extra) {
    var h = { apikey: CFG.supabaseAnonKey, Authorization: "Bearer " + (session ? session.access_token : CFG.supabaseAnonKey), "Content-Type": "application/json" };
    for (var k in extra) h[k] = extra[k]; return h;
  }
  async function ensureFresh() {
    if (!LIVE || !session) return;
    if (Date.now() / 1000 < session.expires_at - 60) return;
    var r = await fetch(BASE + "/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: { apikey: CFG.supabaseAnonKey, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: session.refresh_token }) });
    if (!r.ok) { logout(); throw new Error("Session expired"); }
    saveSession(await r.json());
  }
  function saveSession(s) { s.expires_at = s.expires_at || Math.floor(Date.now() / 1000) + (s.expires_in || 3600); session = s; sessionStorage.setItem("aurelia_admin", JSON.stringify(s)); }
  var local = {
    get: function (t) { try { return JSON.parse(localStorage.getItem("aurelia_demo_" + t) || "[]"); } catch (e) { return []; } },
    set: function (t, rows) { localStorage.setItem("aurelia_demo_" + t, JSON.stringify(rows)); }
  };
  var db = {
    list: async function (table, q) {
      if (!LIVE) {
        var rows = local.get(table);
        if (!rows.length && table === "treatments") rows = DATA.treatments.filter(function (t) { return t.slug !== "general-consultation"; }).map(function (t, i) { return { id: "t" + i, slug: t.slug, name: t.name, category: "", is_published: true }; });
        if (!rows.length && table === "dentists") rows = DATA.dentists.filter(function (d) { return d.slug !== "any"; }).map(function (d, i) { return { id: "d" + i, slug: d.slug, name: d.name, is_published: true }; });
        if (!rows.length && table === "blog_categories") rows = ["Oral Health","Cosmetic Dentistry","Dental Implants","Teeth Whitening","Dental Hygiene","Preventive Dentistry"].map(function (n, i) { return { id: "c" + i, name: n, slug: n.toLowerCase().replace(/[^a-z0-9]+/g, "-") }; });
        if (!rows.length && table === "clinic_settings") rows = [{ id: 1, settings: DATA.clinic || {} }];
        return rows.slice().sort(function (a, b) { return String(b.created_at || "").localeCompare(String(a.created_at || "")); });
      }
      await ensureFresh();
      var r = await fetch(BASE + "/rest/v1/" + table + "?select=*" + (q || "&order=created_at.desc") + "&limit=500", { headers: authHeaders() });
      if (!r.ok) throw new Error(await r.text()); return r.json();
    },
    count: async function (table, q) {
      if (!LIVE) { var rows = local.get(table); if (q) { var m = q.match(/(\w+)=eq\.([\w-]+)/); if (m) rows = rows.filter(function (r) { return String(r[m[1]]) === m[2]; }); } return rows.length; }
      await ensureFresh();
      var r = await fetch(BASE + "/rest/v1/" + table + "?select=id" + (q || ""), { method: "HEAD", headers: authHeaders({ Prefer: "count=exact" }) });
      var cr = r.headers.get("content-range") || "*/0"; return +cr.split("/")[1] || 0;
    },
    insert: async function (table, row) {
      if (!LIVE) { var rows = local.get(table); if (!rows.length) rows = await db.list(table); row.id = "demo-" + Date.now().toString(36); row.created_at = new Date().toISOString(); rows.push(row); local.set(table, rows); return row; }
      await ensureFresh();
      var r = await fetch(BASE + "/rest/v1/" + table, { method: "POST", headers: authHeaders({ Prefer: "return=representation" }), body: JSON.stringify(row) });
      if (!r.ok) throw new Error(await r.text()); return (await r.json())[0];
    },
    update: async function (table, id, patch) {
      if (!LIVE) { var rows = local.get(table); if (!rows.length) rows = await db.list(table); rows.forEach(function (r) { if (String(r.id) === String(id)) Object.assign(r, patch, { updated_at: new Date().toISOString() }); }); local.set(table, rows); return; }
      await ensureFresh();
      var r = await fetch(BASE + "/rest/v1/" + table + "?id=eq." + encodeURIComponent(id), { method: "PATCH", headers: authHeaders({ Prefer: "return=minimal" }), body: JSON.stringify(patch) });
      if (!r.ok) throw new Error(await r.text());
    },
    remove: async function (table, id) {
      if (!LIVE) { local.set(table, local.get(table).filter(function (r) { return String(r.id) !== String(id); })); return; }
      await ensureFresh();
      var r = await fetch(BASE + "/rest/v1/" + table + "?id=eq." + encodeURIComponent(id), { method: "DELETE", headers: authHeaders() });
      if (!r.ok) throw new Error(await r.text());
    },
    upload: async function (file) {
      if (!LIVE) return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.readAsDataURL(file); });
      await ensureFresh();
      var path = Date.now() + "-" + file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
      var r = await fetch(BASE + "/storage/v1/object/" + CFG.storageBucket + "/" + path, { method: "POST", headers: { apikey: CFG.supabaseAnonKey, Authorization: "Bearer " + session.access_token, "Content-Type": file.type }, body: file });
      if (!r.ok) throw new Error(await r.text());
      return BASE + "/storage/v1/object/public/" + CFG.storageBucket + "/" + path;
    }
  };

  /* ================= module definitions ================= */
  var STATUS_A = ["pending", "confirmed", "completed", "cancelled", "no_show"];
  var treatOpts = function () { return (DATA.treatments || []).map(function (t) { return [t.slug, t.name]; }); };
  var dentOpts = function () { return [["", "—"]].concat((DATA.dentists || []).filter(function (d) { return d.slug !== "any"; }).map(function (d) { return [d.slug, d.name]; })); };
  var M = {
    appointments: { title: "Appointments", table: "appointments", order: "&order=appointment_date.desc,appointment_time.desc",
      cols: [["appointment_date", "Date"], ["appointment_time", "Time", function (v) { return String(v || "").slice(0, 5); }], ["full_name", "Patient"], ["treatment_name", "Treatment"], ["dentist_slug", "Dentist", function (v) { return v ? dname(v) : "Any"; }], ["phone", "Phone", function (v) { return '<a href="tel:' + esc(v) + '">' + esc(v) + "</a>"; }], ["status", "Status", pill]],
      filters: [["date", "appointment_date", "date"], ["status", "status", STATUS_A]],
      fields: [["appointment_date", "Date", "date"], ["appointment_time", "Time", "time"], ["status", "Status", STATUS_A], ["dentist_slug", "Dentist", dentOpts], ["full_name", "Patient name", "text"], ["phone", "Phone", "text"], ["email", "Email", "text"], ["message", "Patient message", "textarea", true], ["internal_notes", "Internal notes (staff only)", "textarea"]],
      actions: function (r) { return (r.status === "pending" ? '<button class="mini mini--gold" data-act="status" data-v="confirmed">Confirm</button>' : "") + (r.status !== "cancelled" ? '<button class="mini mini--danger" data-act="status" data-v="cancelled">Cancel</button>' : ""); },
      noCreate: true, editLabel: "Reschedule / notes" },
    calendar: { title: "Calendar", custom: renderCalendar },
    enquiries: { title: "Enquiries", table: "enquiries", cols: [["created_at", "Received", dt], ["full_name", "Name"], ["phone", "Phone"], ["email", "Email"], ["treatment_interest", "Interest"], ["message", "Message", trunc], ["status", "Status", pill]],
      filters: [["status", "status", ["new", "in_progress", "closed"]]], fields: [["status", "Status", ["new", "in_progress", "closed"]], ["message", "Message", "textarea", true], ["internal_notes", "Internal notes", "textarea"]], noCreate: true },
    treatments: { title: "Treatments", table: "treatments", order: "&order=sort_order.asc", cols: [["name", "Name"], ["slug", "Slug"], ["category", "Category"], ["is_signature", "Signature", pill], ["is_published", "Published", pill]],
      fields: [["name", "Name", "text"], ["slug", "Slug", "text"], ["category", "Category", ["cosmetic", "restorative", "orthodontics", "general", "specialized"]], ["short_description", "Short description", "textarea"], ["image_url", "Image", "image"], ["is_signature", "Signature treatment (homepage)", "bool"], ["is_published", "Published", "bool"], ["sort_order", "Sort order", "number"]] },
    dentists: { title: "Dentist Profiles", table: "dentists", order: "&order=sort_order.asc", cols: [["portrait_url", "", thumb], ["name", "Name"], ["qualification", "Qualification"], ["specialization", "Specialty"], ["experience", "Experience"], ["is_published", "Published", pill]],
      fields: [["name", "Name", "text"], ["slug", "Slug", "text"], ["qualification", "Qualification", "text"], ["specialization", "Specialization", "text"], ["experience", "Experience", "text"], ["biography", "Biography", "textarea"], ["qualifications", "Qualifications (comma separated)", "tags"], ["expertise", "Areas of expertise (comma separated)", "tags"], ["portrait_url", "Portrait", "image"], ["is_published", "Published", "bool"], ["sort_order", "Sort order", "number"]] },
    reviews: { title: "Reviews", table: "reviews", cols: [["review_date", "Date"], ["author_name", "Author"], ["rating", "Rating", function (v) { return "★".repeat(+v || 0); }], ["body", "Review", trunc], ["is_verified", "Verified", pill], ["is_published", "Published", pill]],
      fields: [["author_name", "Author name (as shown on Google)", "text"], ["rating", "Rating (1–5)", "number"], ["body", "Review text", "textarea"], ["category", "Category", ["Cosmetic", "Implants", "Aligners", "General", "Experience"]], ["review_date", "Review date", "date"], ["source_url", "Link to original review", "text"], ["is_verified", "I have verified this is a genuine review", "bool"], ["is_published", "Published", "bool"]],
      validate: function (r) { if (r.is_published && !r.is_verified) return "Only verified reviews can be published."; } },
    gallery_cases: { title: "Smile Gallery", table: "gallery_cases", cols: [["after_url", "", thumb], ["title", "Title"], ["category", "Category"], ["treatment_slug", "Treatment"], ["consent_confirmed", "Consent", pill], ["is_published", "Published", pill]],
      fields: [["title", "Title", "text"], ["slug", "Slug", "text"], ["category", "Category", ["Implants", "Whitening", "Veneers", "Aligners", "Smile Makeovers"]], ["treatment_slug", "Treatment", treatOpts], ["dentist_slug", "Dentist", dentOpts], ["description", "Case description", "textarea"], ["duration", "Duration", "text"], ["before_url", "Before image", "image"], ["after_url", "After image", "image"], ["consent_confirmed", "Written patient consent on file", "bool"], ["is_published", "Published", "bool"]],
      validate: function (r) { if (r.is_published && !r.consent_confirmed) return "Cases can only be published with confirmed patient consent."; if (r.is_published && (!r.before_url || !r.after_url)) return "Add both before and after images before publishing."; } },
    blog_posts: { title: "Blog Management", table: "blog_posts", cols: [["cover_url", "", thumb], ["title", "Title"], ["author_slug", "Author", function (v) { return v ? dname(v) : "—"; }], ["published_at", "Published", dt], ["status", "Status", pill]],
      fields: [["title", "Title", "text"], ["slug", "Slug (URL)", "text"], ["category_id", "Category", function () { return [["", "—"]].concat((cache.blog_categories || []).map(function (c) { return [c.id, c.name]; })); }], ["author_slug", "Author", dentOpts], ["excerpt", "Excerpt", "textarea"], ["body_html", "Article body (HTML: <h2>, <p>, <ul>)", "html"], ["cover_url", "Cover image", "image"], ["reading_minutes", "Reading time (min)", "number"], ["seo_title", "SEO title", "text"], ["seo_description", "SEO description", "textarea"], ["status", "Status", ["draft", "published"]]],
      before: async function () { cache.blog_categories = await db.list("blog_categories", "&order=name.asc"); },
      beforeSave: function (r) { if (r.status === "published" && !r.published_at) r.published_at = new Date().toISOString(); if (!r.slug && r.title) r.slug = slugify(r.title); } },
    blog_categories: { title: "Blog Categories", table: "blog_categories", order: "&order=name.asc", cols: [["name", "Name"], ["slug", "Slug"]], fields: [["name", "Name", "text"], ["slug", "Slug", "text"]], beforeSave: function (r) { if (!r.slug) r.slug = slugify(r.name); } },
    contact_messages: { title: "Contact Messages", table: "contact_messages", cols: [["created_at", "Received", dt], ["full_name", "Name"], ["email", "Email"], ["subject", "Subject"], ["message", "Message", trunc], ["is_read", "Read", pill]], fields: [["is_read", "Mark as read", "bool"], ["message", "Message", "textarea", true]], noCreate: true },
    newsletter_subscribers: { title: "Newsletter Subscribers", table: "newsletter_subscribers", cols: [["created_at", "Subscribed", dt], ["email", "Email"], ["source", "Source"], ["is_active", "Active", pill]], fields: [["is_active", "Active", "bool"]], noCreate: true, csv: true },
    settings: { title: "Website Settings", custom: renderSettings, adminOnly: true }
  };
  var NAV = [["dashboard", "Dashboard"], ["appointments", "Appointments"], ["calendar", "Calendar"], ["enquiries", "Enquiries"], ["treatments", "Treatments"], ["dentists", "Dentist Profiles"], ["reviews", "Reviews"], ["gallery_cases", "Smile Gallery"], ["blog_posts", "Blog Management"], ["blog_categories", "Blog Categories"], ["contact_messages", "Contact Messages"], ["newsletter_subscribers", "Newsletter"], ["settings", "Website Settings"]];

  function dname(slug) { var d = (DATA.dentists || []).filter(function (x) { return x.slug === slug; })[0]; return esc(d ? d.name : slug); }
  function pill(v) { return '<span class="pill ' + esc(String(v)) + '">' + esc(v === true ? "Yes" : v === false ? "No" : v) + "</span>"; }
  function dt(v) { return v ? esc(new Date(v).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })) : "—"; }
  function trunc(v) { v = String(v || ""); return esc(v.length > 70 ? v.slice(0, 70) + "…" : v); }
  function thumb(v) { return v ? '<img src="' + esc(v) + '" alt="" style="width:46px;height:34px;object-fit:cover;border-radius:4px">' : ""; }
  function slugify(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function toast(msg, bad) { var t = document.createElement("div"); t.textContent = msg; t.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:200;padding:12px 18px;border-radius:999px;font-size:13px;background:" + (bad ? "#5c2a20" : "#2a2119") + ";border:1px solid var(--line)"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); }

  /* ================= auth ================= */
  function renderLogin(err) {
    app.innerHTML = '<div class="login"><div class="panel"><div style="margin-bottom:26px"><span class="logo"><span class="logo__text"><span class="logo__name">AURELIA</span><span class="logo__sub">ADMIN</span></span></span></div>' +
      '<h1 class="h3" style="margin-bottom:6px">Staff sign in</h1><p class="muted-s" style="margin-bottom:22px">Authorised clinic staff only.</p>' +
      '<form class="form" id="login"><div class="field"><label for="le">Email</label><input id="le" type="email" required autocomplete="username"></div><div class="field"><label for="lp">Password</label><input id="lp" type="password" required autocomplete="current-password"></div>' +
      (err ? '<div class="form-status is-error">' + esc(err) + "</div>" : "") + '<button class="btn btn--gold" type="submit">Sign in</button></form>' +
      (LIVE ? "" : '<div class="demo-banner" style="margin:20px 0 0">Demo mode — Supabase isn\'t connected yet (assets/js/config.js). <button class="link-arrow" id="demo-in" type="button">Open demo dashboard →</button></div>') + "</div></div>";
    document.getElementById("login").addEventListener("submit", async function (ev) {
      ev.preventDefault();
      if (!LIVE) return renderLogin("Connect Supabase to enable real sign-in, or open the demo dashboard.");
      var r = await fetch(BASE + "/auth/v1/token?grant_type=password", { method: "POST", headers: { apikey: CFG.supabaseAnonKey, "Content-Type": "application/json" }, body: JSON.stringify({ email: document.getElementById("le").value, password: document.getElementById("lp").value }) });
      if (!r.ok) return renderLogin("Incorrect email or password.");
      saveSession(await r.json()); await loadRole();
    });
    var d = document.getElementById("demo-in"); d && d.addEventListener("click", function () { session = { user: { email: "demo@aurelia.local" } }; role = "admin"; shell(); });
  }
  async function loadRole() {
    try {
      var r = await fetch(BASE + "/rest/v1/profiles?select=role&id=eq." + session.user.id, { headers: authHeaders() });
      var rows = await r.json(); role = rows[0] && rows[0].role;
    } catch (e) { role = null; }
    if (!role) { logout(); return renderLogin("This account isn't authorised for admin access."); }
    shell();
  }
  function logout() { session = null; role = null; sessionStorage.removeItem("aurelia_admin"); if (LIVE) renderLogin(); else renderLogin(); }

  /* ================= shell ================= */
  async function shell() {
    var nav = NAV.filter(function (n) { return !(M[n[0]] && M[n[0]].adminOnly && role !== "admin"); }).map(function (n) { return '<button type="button" data-mod="' + n[0] + '" class="' + (current === n[0] ? "is-active" : "") + '">' + n[1] + (n[0] === "appointments" ? '<span class="badge" id="pending-badge" hidden></span>' : "") + "</button>"; }).join("");
    app.innerHTML = '<div class="adm"><aside class="adm-side"><a class="logo" href="../" target="_blank" rel="noopener"><span class="logo__text"><span class="logo__name">AURELIA</span><span class="logo__sub">ADMIN · VIEW SITE ↗</span></span></a><nav class="adm-nav">' + nav + "</nav></aside>" +
      '<main class="adm-main"><div class="adm-top"><h1 class="h2" id="adm-title"></h1><div class="adm-user"><span>' + esc(session.user && session.user.email) + " · " + esc(role) + '</span><button class="mini" id="logout">Sign out</button></div></div>' +
      (LIVE ? "" : '<div class="demo-banner">Demo mode — showing requests submitted from this browser only. Connect Supabase in <code>assets/js/config.js</code> for live, secure data.</div>') + '<div id="view"></div></main></div>';
    app.querySelectorAll("[data-mod]").forEach(function (b) { b.addEventListener("click", function () { current = b.dataset.mod; shell(); }); });
    document.getElementById("logout").addEventListener("click", logout);
    db.count("appointments", "&status=eq.pending").then(function (n) { var b = document.getElementById("pending-badge"); if (b && n) { b.hidden = false; b.textContent = n; } }).catch(function () {});
    var view = document.getElementById("view");
    document.getElementById("adm-title").textContent = current === "dashboard" ? "Dashboard" : M[current].title;
    try {
      if (current === "dashboard") await renderDashboard(view);
      else if (M[current].custom) await M[current].custom(view);
      else await renderTable(view, M[current]);
    } catch (e) { view.innerHTML = '<div class="form-status is-error">Couldn\'t load data: ' + esc(e.message) + "</div>"; }
  }

  async function renderDashboard(view) {
    var counts = await Promise.all([db.count("appointments"), db.count("appointments", "&status=eq.pending"), db.count("appointments", "&status=eq.confirmed"), db.count("enquiries", "&status=eq.new")]);
    var appts = (await db.list("appointments")).slice(0, 6), enq = (await db.list("enquiries")).slice(0, 6), msgs = (await db.list("contact_messages")).slice(0, 5);
    var k = [["Total appointments", counts[0]], ["Pending requests", counts[1]], ["Confirmed", counts[2]], ["New enquiries", counts[3]]];
    var list = function (rows, f) { return rows.length ? '<table><tbody>' + rows.map(f).join("") + "</tbody></table>" : '<p class="muted-s">Nothing yet.</p>'; };
    view.innerHTML = '<div class="kpis">' + k.map(function (x) { return '<div class="kpi"><span>' + x[0] + "</span><strong>" + x[1] + "</strong></div>"; }).join("") + "</div>" +
      '<div class="cards2"><div class="box"><h2>Recent bookings</h2>' + list(appts, function (r) { return "<tr><td>" + esc(r.full_name) + '<br><span class="muted-s">' + esc(r.treatment_name) + "</span></td><td>" + esc(r.appointment_date) + " " + esc(String(r.appointment_time).slice(0, 5)) + "</td><td>" + pill(r.status) + "</td></tr>"; }) + '</div>' +
      '<div class="box"><h2>Recent enquiries</h2>' + list(enq, function (r) { return "<tr><td>" + esc(r.full_name) + '<br><span class="muted-s">' + trunc(r.message) + "</span></td><td>" + dt(r.created_at) + "</td></tr>"; }) + "</div>" +
      '<div class="box"><h2>Recent messages</h2>' + list(msgs, function (r) { return "<tr><td>" + esc(r.full_name) + '<br><span class="muted-s">' + trunc(r.message) + "</span></td><td>" + dt(r.created_at) + "</td></tr>"; }) + "</div></div>";
  }

  /* ================= generic table ================= */
  async function renderTable(view, mod, preset) {
    if (mod.before) await mod.before();
    var rows = await db.list(mod.table, mod.order);
    var state = preset || {};
    var filters = (mod.filters || []).map(function (f) {
      if (f[2] === "date") return '<label class="sr-only" for="f-' + f[0] + '">Filter by date</label><input type="date" id="f-' + f[0] + '" data-f="' + f[1] + '" value="' + esc(state[f[1]] || "") + '">';
      return '<select data-f="' + f[1] + '" aria-label="Filter by ' + f[0] + '"><option value="">All ' + f[0] + "</option>" + f[2].map(function (o) { return '<option' + (state[f[1]] === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select>";
    }).join("");
    view.innerHTML = '<div class="toolbar"><input class="grow" type="search" id="q" placeholder="Search…" aria-label="Search">' + filters +
      (mod.csv ? '<button class="mini" id="csv">Export CSV</button>' : "") + (mod.noCreate ? "" : '<button class="btn btn--gold btn--sm" id="new">+ Add new</button>') + '</div><div class="tbl-wrap"><table><thead><tr>' +
      mod.cols.map(function (c) { return "<th>" + c[1] + "</th>"; }).join("") + '<th></th></tr></thead><tbody id="tb"></tbody></table></div><p class="muted-s" id="cnt" style="margin-top:10px"></p>';
    function draw() {
      var q = (document.getElementById("q").value || "").toLowerCase();
      var vis = rows.filter(function (r) {
        for (var k in state) if (state[k] && String(r[k]) !== state[k]) return false;
        return !q || JSON.stringify(r).toLowerCase().indexOf(q) > -1;
      });
      document.getElementById("tb").innerHTML = vis.map(function (r) {
        return '<tr data-id="' + esc(r.id) + '">' + mod.cols.map(function (c) { return "<td>" + (c[2] ? c[2](r[c[0]]) : esc(r[c[0]])) + "</td>"; }).join("") +
          '<td class="actions">' + (mod.actions ? mod.actions(r) : "") + '<button class="mini" data-act="edit">' + (mod.editLabel || "Edit") + "</button>" + (role === "admin" ? '<button class="mini mini--danger" data-act="del">Delete</button>' : "") + "</td></tr>";
      }).join("") || '<tr><td colspan="' + (mod.cols.length + 1) + '" class="muted-s">No records found.</td></tr>';
      document.getElementById("cnt").textContent = vis.length + " of " + rows.length + " records";
    }
    draw();
    document.getElementById("q").addEventListener("input", draw);
    view.querySelectorAll("[data-f]").forEach(function (el) { el.addEventListener("change", function () { state[el.dataset.f] = el.value; draw(); }); });
    var nb = document.getElementById("new"); nb && nb.addEventListener("click", function () { openForm(mod, {}, function () { renderTable(view, mod, state); }); });
    var csv = document.getElementById("csv"); csv && csv.addEventListener("click", function () {
      var keys = mod.cols.map(function (c) { return c[0]; });
      var out = [keys.join(",")].concat(rows.map(function (r) { return keys.map(function (k) { return '"' + String(r[k] == null ? "" : r[k]).replace(/"/g, '""') + '"'; }).join(","); })).join("\n");
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([out], { type: "text/csv" })); a.download = mod.table + ".csv"; a.click();
    });
    document.getElementById("tb").addEventListener("click", async function (ev) {
      var b = ev.target.closest("[data-act]"); if (!b) return;
      var id = b.closest("tr").dataset.id, row = rows.filter(function (r) { return String(r.id) === id; })[0];
      try {
        if (b.dataset.act === "edit") return openForm(mod, row, function () { renderTable(view, mod, state); });
        if (b.dataset.act === "del") { if (!confirm("Delete this record permanently?")) return; await db.remove(mod.table, id); toast("Deleted"); }
        if (b.dataset.act === "status") { await db.update(mod.table, id, { status: b.dataset.v }); toast("Marked " + b.dataset.v); }
        renderTable(view, mod, state);
      } catch (e) { toast(e.message, true); }
    });
  }

  function openForm(mod, row, done) {
    var isNew = !row.id;
    var fields = mod.fields.map(function (f) {
      var key = f[0], label = f[1], type = f[2], ro = f[3], v = row[key], id = "fld-" + key;
      var opts = typeof type === "function" ? type() : Array.isArray(type) ? type.map(function (o) { return Array.isArray(o) ? o : [o, o]; }) : null;
      var input;
      if (opts) input = '<select id="' + id + '" name="' + key + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(v == null ? "" : v) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
      else if (type === "textarea" || type === "html") input = '<textarea id="' + id + '" name="' + key + '"' + (ro ? " readonly" : "") + (type === "html" ? ' style="min-height:240px;font-family:monospace;font-size:13px"' : "") + ">" + esc(v) + "</textarea>";
      else if (type === "bool") return '<label style="display:flex;gap:10px;align-items:center;font-size:14px"><input type="checkbox" name="' + key + '"' + (v ? " checked" : "") + ' style="accent-color:#D0AC70;width:18px;height:18px"> ' + esc(label) + "</label>";
      else if (type === "image") input = '<input id="' + id + '" name="' + key + '" type="url" value="' + esc(v) + '" placeholder="https://… or upload"><input type="file" accept="image/*" data-upload="' + key + '" style="font-size:12px;margin-top:6px">' + (v ? '<img class="img-prev" src="' + esc(v) + '" alt="">' : "");
      else if (type === "tags") input = '<input id="' + id + '" name="' + key + '" value="' + esc((v || []).join(", ")) + '">';
      else input = '<input id="' + id + '" name="' + key + '" type="' + (type === "number" ? "number" : type === "date" ? "date" : type === "time" ? "time" : "text") + '" value="' + esc(type === "time" ? String(v || "").slice(0, 5) : v) + '"' + (ro ? " readonly" : "") + ">";
      return '<div class="field"><label for="' + id + '">' + esc(label) + "</label>" + input + "</div>";
    }).join("");
    mbox.innerHTML = "<h2>" + (isNew ? "Add" : "Edit") + " — " + esc(mod.title) + '</h2><form class="form" id="mform">' + fields + '<div class="form-status" id="mstatus"></div><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn btn--ghost btn--sm" id="mcancel">Cancel</button><button type="submit" class="btn btn--gold btn--sm">Save</button></div></form>';
    modal.classList.add("is-open");
    var form = document.getElementById("mform"); var first = form.querySelector("input,select,textarea"); first && first.focus();
    document.getElementById("mcancel").addEventListener("click", function () { modal.classList.remove("is-open"); });
    form.querySelectorAll("[data-upload]").forEach(function (fi) {
      fi.addEventListener("change", async function () {
        var f = fi.files[0]; if (!f) return; if (f.size > 8e6) return toast("Image must be under 8MB", true);
        try { fi.disabled = true; var url = await db.upload(f); form.querySelector('[name="' + fi.dataset.upload + '"]').value = url; toast("Image uploaded"); } catch (e) { toast(e.message, true); } finally { fi.disabled = false; }
      });
    });
    form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var patch = {};
      mod.fields.forEach(function (f) {
        if (f[3]) return; var el = form.querySelector('[name="' + f[0] + '"]'); if (!el) return;
        var t = f[2], v;
        if (t === "bool") v = el.checked; else if (t === "number") v = el.value === "" ? null : +el.value; else if (t === "tags") v = el.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean); else v = el.value === "" ? null : el.value;
        patch[f[0]] = v;
      });
      mod.beforeSave && mod.beforeSave(patch);
      var err = mod.validate && mod.validate(patch);
      var st = document.getElementById("mstatus");
      if (err) { st.className = "form-status is-error"; st.textContent = err; return; }
      try { if (isNew) await db.insert(mod.table, patch); else await db.update(mod.table, row.id, patch); modal.classList.remove("is-open"); toast("Saved"); done(); }
      catch (e) { st.className = "form-status is-error"; st.textContent = /duplicate|23505/.test(e.message) ? "That slot or slug is already taken." : e.message; }
    });
  }
  modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.classList.remove("is-open"); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") modal.classList.remove("is-open"); });

  /* ================= calendar ================= */
  var calView = new Date(); calView.setDate(1);
  async function renderCalendar(view) {
    var rows = (await db.list("appointments", "&order=appointment_date.asc")).filter(function (r) { return r.status !== "cancelled"; });
    var y = calView.getFullYear(), m = calView.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    var h = '<div class="toolbar"><button class="mini" data-cm="-1">← Prev</button><strong style="font-family:var(--serif);font-size:24px;font-weight:500;min-width:200px;text-align:center">' + calView.toLocaleDateString("en-IN", { month: "long", year: "numeric" }) + '</strong><button class="mini" data-cm="1">Next →</button></div><div class="cal-adm">';
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach(function (d) { h += '<div class="dow">' + d + "</div>"; });
    for (var i = 0; i < first; i++) h += "<div style='opacity:.3'></div>";
    for (var d = 1; d <= days; d++) {
      var key = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      var ev = rows.filter(function (r) { return r.appointment_date === key; });
      h += "<div><strong>" + d + "</strong>" + ev.map(function (r) { return '<span class="ev ' + esc(r.status) + '" data-date="' + key + '" title="' + esc(r.full_name + " — " + r.treatment_name) + '">' + esc(String(r.appointment_time).slice(0, 5)) + " " + esc(r.full_name) + "</span>"; }).join("") + "</div>";
    }
    view.innerHTML = h + '</div><p class="muted-s" style="margin-top:12px">Gold = pending · Green = confirmed. Click an appointment to manage that day.</p>';
    view.querySelectorAll("[data-cm]").forEach(function (b) { b.addEventListener("click", function () { calView.setMonth(calView.getMonth() + +b.dataset.cm); renderCalendar(view); }); });
    view.querySelectorAll(".ev").forEach(function (e) { e.addEventListener("click", function () { current = "appointments"; shell().then(function () { renderTable(document.getElementById("view"), M.appointments, { appointment_date: e.dataset.date }); }); }); });
  }

  /* ================= settings ================= */
  async function renderSettings(view) {
    var row = (await db.list("clinic_settings", "&id=eq.1"))[0] || { id: 1, settings: {} };
    var s = row.settings || {};
    var keys = ["name", "phone_display", "phone_e164", "whatsapp", "email", "street", "locality", "postcode", "lat", "lng", "service_area", "hours_short", "google_rating", "google_review_count", "google_reviews_url", "google_business_url"];
    view.innerHTML = '<div class="box" style="max-width:820px"><p class="muted-s" style="margin-bottom:18px">Clinic details used across the site, schema markup and booking. After saving, re-run the site build (<code>python _build/build.py</code>) or wire your build to read these settings.</p><form class="form" id="sform"><div class="form-row">' +
      keys.map(function (k) { return '<div class="field"><label for="s-' + k + '">' + k.replace(/_/g, " ") + '</label><input id="s-' + k + '" name="' + k + '" value="' + esc(s[k]) + '"></div>'; }).join("") +
      '</div><button class="btn btn--gold btn--sm" type="submit" style="justify-self:start">Save settings</button></form></div>';
    document.getElementById("sform").addEventListener("submit", async function (ev) {
      ev.preventDefault(); var next = Object.assign({}, s);
      keys.forEach(function (k) { next[k] = ev.target[k].value; });
      try { if (LIVE) await db.update("clinic_settings", 1, { settings: next }); else local.set("clinic_settings", [{ id: 1, settings: next }]); toast("Settings saved"); } catch (e) { toast(e.message, true); }
    });
  }

  /* ================= boot ================= */
  try { var saved = JSON.parse(sessionStorage.getItem("aurelia_admin") || "null"); if (saved && LIVE) { session = saved; loadRole(); } else renderLogin(); } catch (e) { renderLogin(); }
})();
