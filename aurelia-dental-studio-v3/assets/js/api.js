/* Aurelia data layer — Supabase REST (PostgREST) with a local demo fallback. No SDK required. */
(function () {
  var CFG = window.AURELIA_CONFIG || {};
  var live = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  var base = live ? CFG.supabaseUrl.replace(/\/$/, "") : "";

  function headers(extra) {
    var h = { apikey: CFG.supabaseAnonKey, Authorization: "Bearer " + CFG.supabaseAnonKey, "Content-Type": "application/json" };
    for (var k in extra) h[k] = extra[k];
    return h;
  }
  function demoStore(table) {
    try { return JSON.parse(localStorage.getItem("aurelia_demo_" + table) || "[]"); } catch (e) { return []; }
  }
  function demoSave(table, rows) {
    try { localStorage.setItem("aurelia_demo_" + table, JSON.stringify(rows)); } catch (e) {}
  }

  /** Insert a row. Resolves {ok, demo, duplicate, error} */
  async function insert(table, row) {
    if (!live) {
      var rows = demoStore(table);
      if (table === "appointments") {
        var clash = rows.some(function (r) { return r.dentist_slug === row.dentist_slug && row.dentist_slug !== "any" && r.appointment_date === row.appointment_date && r.appointment_time === row.appointment_time && r.status !== "cancelled"; });
        if (clash) return { ok: false, duplicate: true };
      }
      if (table === "newsletter_subscribers" && rows.some(function (r) { return r.email === row.email; })) return { ok: true, demo: true, already: true };
      row.id = "demo-" + Date.now().toString(36);
      row.created_at = new Date().toISOString();
      rows.push(row); demoSave(table, rows);
      await new Promise(function (r) { setTimeout(r, 600); });
      return { ok: true, demo: true, id: row.id };
    }
    try {
      var res = await fetch(base + "/rest/v1/" + table, { method: "POST", headers: headers({ Prefer: "return=minimal" }), body: JSON.stringify(row) });
      if (res.status === 409) return { ok: table === "newsletter_subscribers", duplicate: true, already: table === "newsletter_subscribers" };
      if (!res.ok) { var t = await res.text(); return { ok: false, error: t || res.statusText }; }
      return { ok: true };
    } catch (err) { return { ok: false, error: err.message }; }
  }

  /** Booked (pending/confirmed) times for a dentist + date — returns ["10:00", ...] without exposing patient data. */
  async function bookedSlots(dentist, date) {
    if (!live) {
      return demoStore("appointments").filter(function (r) { return r.appointment_date === date && r.status !== "cancelled" && (dentist === "any" ? false : r.dentist_slug === dentist); }).map(function (r) { return r.appointment_time; });
    }
    try {
      var res = await fetch(base + "/rest/v1/rpc/get_booked_slots", { method: "POST", headers: headers(), body: JSON.stringify({ p_dentist: dentist, p_date: date }) });
      if (!res.ok) return [];
      var data = await res.json();
      return data.map(function (r) { return (r.appointment_time || r).toString().slice(0, 5); });
    } catch (e) { return []; }
  }

  window.AureliaAPI = { live: live, insert: insert, bookedSlots: bookedSlots };
})();
