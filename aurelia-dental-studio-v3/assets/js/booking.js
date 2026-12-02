/* Aurelia — multi-step appointment request */
(function () {
  "use strict";
  var root = document.getElementById("booking"); if (!root) return;
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var DATA = window.AURELIA_DATA, API = window.AureliaAPI, VAL = window.AureliaValidate;
  var steps = $$(".bk-step"), stepper = $$(".stepper li"), back = $("#bk-back"), next = $("#bk-next");
  var S = { step: 1, treatment: null, dentist: null, date: null, time: null, labels: {} };
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var DOW = ["Su","Mo","Tu","We","Th","Fr","Sa"];

  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function pretty(isoStr) { var p = isoStr.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
  function t12(t) { var h = +t.slice(0, 2); return (h % 12 || 12) + ":" + t.slice(3) + (h < 12 ? " AM" : " PM"); }

  /* option cards (radiogroups) */
  $$(".opt-grid").forEach(function (g) {
    var field = g.dataset.field;
    $$(".opt", g).forEach(function (o) {
      o.addEventListener("click", function () { select(field, o.dataset.value, o.dataset.label); });
      o.addEventListener("keydown", function (ev) {
        var opts = $$(".opt", g), i = opts.indexOf(o);
        if (ev.key === "ArrowRight" || ev.key === "ArrowDown") { ev.preventDefault(); opts[(i + 1) % opts.length].focus(); }
        if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") { ev.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
      });
    });
  });
  function select(field, value, label) {
    S[field] = value; S.labels[field] = label;
    $$('.opt-grid[data-field="' + field + '"] .opt').forEach(function (o) { o.setAttribute("aria-checked", o.dataset.value === value ? "true" : "false"); });
    if (field === "dentist") { S.time = null; }
    summary(); updateNav();
  }

  /* calendar */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var maxDate = new Date(today); maxDate.setDate(maxDate.getDate() + DATA.maxDaysAhead);
  var view = new Date(today.getFullYear(), today.getMonth(), 1);
  function renderCal() {
    var cal = $("#cal"), y = view.getFullYear(), m = view.getMonth();
    var first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    var prevOk = new Date(y, m, 1) > new Date(today.getFullYear(), today.getMonth(), 1);
    var nextOk = new Date(y, m + 1, 1) <= maxDate;
    var h = '<div class="cal__head"><button type="button" class="icon-btn" data-nav="-1" aria-label="Previous month"' + (prevOk ? "" : " disabled") + '><svg class="icon"><use href="#i-arrow-left"/></svg></button><strong aria-live="polite">' + MONTHS[m] + " " + y + '</strong><button type="button" class="icon-btn" data-nav="1" aria-label="Next month"' + (nextOk ? "" : " disabled") + '><svg class="icon"><use href="#i-arrow-right"/></svg></button></div><div class="cal__grid" role="grid">';
    DOW.forEach(function (d) { h += '<div class="cal__dow" role="columnheader">' + d + "</div>"; });
    for (var i = 0; i < first; i++) h += "<div></div>";
    for (var d = 1; d <= days; d++) {
      var dt = new Date(y, m, d), key = iso(dt);
      var dis = dt < today || dt > maxDate || DATA.closedWeekdays.indexOf(dt.getDay()) > -1;
      if (!dis && +dt === +today && lastSlotPassed()) dis = true;
      h += '<button type="button" class="cal__day' + (+dt === +today ? " is-today" : "") + '" data-date="' + key + '" aria-pressed="' + (S.date === key) + '" aria-label="' + pretty(key) + (dis ? " (unavailable)" : "") + '"' + (dis ? " disabled" : "") + ">" + d + "</button>";
    }
    cal.innerHTML = h + "</div>";
    $$("[data-nav]", cal).forEach(function (b) { b.addEventListener("click", function () { view.setMonth(view.getMonth() + +b.dataset.nav); renderCal(); }); });
    $$(".cal__day:not(:disabled)", cal).forEach(function (b) { b.addEventListener("click", function () { S.date = b.dataset.date; S.time = null; renderCal(); summary(); updateNav(); }); });
  }
  function lastSlotPassed() { var n = new Date(); var last = DATA.slots[DATA.slots.length - 1]; return n.getHours() * 60 + n.getMinutes() >= (+last.slice(0, 2) * 60 + +last.slice(3)) - 60; }

  /* slots */
  async function renderSlots() {
    var box = $("#slots"); box.innerHTML = '<p class="muted" style="grid-column:1/-1">Checking availability…</p>';
    var booked = await API.bookedSlots(S.dentist, S.date);
    var now = new Date(), isToday = S.date === iso(now), minMins = now.getHours() * 60 + now.getMinutes() + 60;
    var h = "", free = 0;
    DATA.slots.forEach(function (t) {
      var mins = +t.slice(0, 2) * 60 + +t.slice(3);
      var dis = booked.indexOf(t) > -1 || (isToday && mins < minMins);
      if (!dis) free++;
      h += '<button type="button" class="slot" data-time="' + t + '" aria-pressed="' + (S.time === t) + '"' + (dis ? ' disabled aria-label="' + t12(t) + ' unavailable"' : "") + ">" + t12(t) + "</button>";
    });
    box.innerHTML = free ? h : '<p class="muted" style="grid-column:1/-1">No slots left on this date — please choose another day.</p>';
    $("#slot-note").textContent = "Available slots for " + pretty(S.date) + (S.dentist !== "any" ? " with " + S.labels.dentist : "") + ".";
    $$(".slot:not(:disabled)", box).forEach(function (b) { b.addEventListener("click", function () { S.time = b.dataset.time; $$(".slot", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); summary(); updateNav(); }); });
  }

  /* summary */
  function summary() {
    var map = { treatment: S.labels.treatment, dentist: S.labels.dentist, date: S.date && pretty(S.date), time: S.time && t12(S.time) };
    $$("[data-s]").forEach(function (dd) { dd.textContent = map[dd.dataset.s] || "—"; });
  }

  /* details validation */
  var form = $("#bk-form");
  function validDetails(show) {
    var ok = true, V = VAL.V;
    [[form.name, V.name(form.name.value), "Please enter your full name."], [form.phone, V.phone(form.phone.value), "Please enter a valid phone number (10–13 digits)."], [form.email, V.email(form.email.value), "Please enter a valid email address."]].forEach(function (c) {
      if (show) VAL.fieldError(c[0], c[1] ? "" : c[2]); if (!c[1]) ok = false;
    });
    var cons = form.consent.checked; if (!cons) ok = false;
    if (show) document.getElementById("bk-consent-err").textContent = cons ? "" : "Please agree so we can contact you about your request.";
    if (show && !ok) { var f = form.querySelector("[aria-invalid=true]") || form.consent; f.focus(); }
    return ok;
  }

  function canNext() {
    return ({ 1: !!S.treatment, 2: !!S.dentist, 3: !!S.date, 4: !!S.time, 5: true, 6: true })[S.step];
  }
  function updateNav() {
    back.style.visibility = S.step > 1 && S.step < 7 ? "visible" : "hidden";
    next.style.display = S.step === 7 ? "none" : "";
    next.disabled = !canNext();
    next.style.opacity = next.disabled ? .45 : 1;
    next.firstChild.textContent = S.step === 6 ? "Submit Request " : "Continue ";
  }
  function go(n) {
    S.step = n;
    steps.forEach(function (s) { s.classList.toggle("is-active", +s.dataset.step === n); });
    stepper.forEach(function (li, i) { li.classList.toggle("is-done", i + 1 < n); li.classList.toggle("is-current", i + 1 === n); });
    if (n === 3) renderCal();
    if (n === 4) renderSlots();
    if (n === 6) review();
    updateNav();
    var head = steps[n - 1].querySelector("h2"); if (head) { head.setAttribute("tabindex", "-1"); head.focus({ preventScroll: true }); }
    var top = root.getBoundingClientRect().top + window.scrollY - 110; if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
  }
  function review() {
    var esc = function (s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; };
    var rows = [["Treatment", S.labels.treatment], ["Dentist", S.labels.dentist], ["Date", pretty(S.date)], ["Time", t12(S.time)], ["Name", form.name.value], ["Phone", form.phone.value], ["Email", form.email.value]];
    if (form.message.value.trim()) rows.push(["Message", form.message.value]);
    $("#bk-review").innerHTML = '<dl class="summary" style="position:static"><dl>' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl></dl>";
    $("#bk-status").className = "form-status";
  }

  next.addEventListener("click", async function () {
    if (S.step === 5 && !validDetails(true)) return;
    if (S.step < 6) return go(S.step + 1);
    if (form.website.value) return;
    next.disabled = true; next.firstChild.textContent = "Sending… ";
    var row = { treatment_slug: S.treatment, treatment_name: S.labels.treatment, dentist_slug: S.dentist, appointment_date: S.date, appointment_time: S.time, full_name: form.name.value.trim(), phone: form.phone.value.trim(), email: form.email.value.trim().toLowerCase(), message: form.message.value.trim() || null, status: "pending" };
    var res = await API.insert("appointments", row);
    if (res.ok) {
      $("#bk-ref").textContent = res.demo ? "Demo mode — this request was saved in your browser only. Connect Supabase (assets/js/config.js) to receive real bookings." : "We will contact you at " + row.email + " or by phone to confirm.";
      go(7);
    } else if (res.duplicate) {
      var st = $("#bk-status"); st.className = "form-status is-error"; st.textContent = "Sorry — that time was just requested by someone else. Please choose another slot.";
      S.time = null; summary(); setTimeout(function () { go(4); }, 1600);
    } else {
      var st2 = $("#bk-status"); st2.className = "form-status is-error"; st2.textContent = "We couldn't send your request. Please try again or call us on " + DATA.clinic.phone_display + ".";
      updateNav();
    }
  });
  back.addEventListener("click", function () { if (S.step > 1) go(S.step - 1); });

  /* prefill from ?treatment= / ?dentist= */
  var q = new URLSearchParams(location.search);
  ["treatment", "dentist"].forEach(function (f) {
    var v = q.get(f); if (!v) return;
    var o = root.querySelector('.opt-grid[data-field="' + f + '"] .opt[data-value="' + CSS.escape(v) + '"]');
    if (!o && f === "treatment") { var t = DATA.treatments.filter(function (x) { return x.slug === v; })[0]; if (t) select(f, t.slug, t.name); }
    else if (o) select(f, o.dataset.value, o.dataset.label);
  });
  summary(); updateNav();
})();
