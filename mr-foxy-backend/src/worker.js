// MR FOXY (mrfoxyclmp.harshdigitalstudio.com) backend: Cloudflare Worker + D1.
// Stores orders, customers (with 1st-time / 2nd-time / Repeat type), live visitors and
// page views, newsletter subscribers, store settings, products, discounts, stock moves,
// expenses, order tracking and the admin audit log.
// Separate from the ecom1 store's "mrfoxy-api" worker and database.
const ORIGINS = [
  "https://mrfoxyclmp.harshdigitalstudio.com",
  "https://mrfoxy.pages.dev",
];
const PUBLIC_READ = new Set(["products", "discounts", "settings", "tracking"]); // anyone may read single docs / lists of these
const PUBLIC_LIST = new Set(["products", "discounts"]);
const ADMIN_COLLS = new Set(["inbox", "products", "moves", "discounts", "expenses", "audit", "customers", "subscribers", "settings", "tracking", "messages"]);
const VID = /^[a-f0-9]{32}$/;
const SAFE_ID = /^[A-Za-z0-9@._+\-]{1,120}$/;
const enc = new TextEncoder();

function originOk(o, env) {
  if (!o) return false;
  if (ORIGINS.includes(o)) return true;
  if (/^https:\/\/[a-z0-9-]+\.mrfoxy\.pages\.dev$/.test(o)) return true; // preview deployments
  const extra = (env.EXTRA_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  return extra.includes(o);
}
function headers(req, env) {
  const o = req.headers.get("Origin") || "";
  const h = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  if (originOk(o, env)) { h["Access-Control-Allow-Origin"] = o; h["Vary"] = "Origin"; }
  return h;
}
const json = (req, env, body, status = 200) => new Response(JSON.stringify(body), { status, headers: headers(req, env) });
const err = (req, env, status, code, message) => json(req, env, { error: { code, message } }, status);

const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64d = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function sha256(s) {
  const d = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const hkey = (secret) => crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
async function signToken(secret, sub) {
  const payload = b64u(enc.encode(JSON.stringify({ sub, exp: Date.now() + 7 * 86400000 })));
  const sig = await crypto.subtle.sign("HMAC", await hkey(secret), enc.encode(payload));
  return payload + "." + b64u(sig);
}
async function verifyToken(secret, token) {
  try {
    const [p, s] = token.split(".");
    if (!(await crypto.subtle.verify("HMAC", await hkey(secret), b64d(s), enc.encode(p)))) return null;
    const d = JSON.parse(new TextDecoder().decode(b64d(p)));
    return d.exp > Date.now() ? d : null;
  } catch { return null; }
}
async function isAdmin(req, env) {
  if (!env.TOKEN_SECRET) return false;
  const t = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  return t ? !!(await verifyToken(env.TOKEN_SECRET, t)) : false;
}
async function body(req, max = 1_000_000) {
  const t = await req.text();
  if (t.length > max) throw Object.assign(new Error("too large"), { status: 413 });
  try { return t ? JSON.parse(t) : {}; } catch { throw Object.assign(new Error("bad json"), { status: 400 }); }
}
const str = (v, n) => String(v == null ? "" : v).slice(0, n);
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

/* ---------- documents ---------- */
async function getDoc(db, coll, id) {
  const r = await db.prepare("SELECT data FROM docs WHERE coll=? AND id=? AND deleted=0").bind(coll, id).first();
  return r ? JSON.parse(r.data) : null;
}
async function putDoc(db, coll, id, data) {
  await db.prepare("INSERT INTO docs(coll,id,data,updated,deleted) VALUES(?,?,?,?,0) ON CONFLICT(coll,id) DO UPDATE SET data=excluded.data,updated=excluded.updated,deleted=0")
    .bind(coll, id, JSON.stringify(data), Date.now()).run();
  if (coll === "inbox") await syncOrders(db, id, data);
}
async function delDoc(db, coll, id) {
  await db.prepare("UPDATE docs SET deleted=1,data='{}',updated=? WHERE coll=? AND id=?").bind(Date.now(), coll, id).run();
  if (coll === "inbox") await syncOrders(db, id, { orders: [] });
}
async function listColl(db, coll) {
  const r = await db.prepare("SELECT id,data FROM docs WHERE coll=? AND deleted=0").bind(coll).all();
  return r.results.map((x) => ({ id: x.id, data: JSON.parse(x.data) }));
}

/* ---------- orders + customers index (kept in step with inbox docs) ---------- */
async function syncOrders(db, vid, doc) {
  const orders = Array.isArray(doc && doc.orders) ? doc.orders : [];
  const stmts = [db.prepare("DELETE FROM orders WHERE vid=?").bind(vid)];
  for (const o of orders) {
    if (!o || !o.id) continue;
    stmts.push(db.prepare("INSERT OR REPLACE INTO orders(id,vid,email,name,phone,ts,total,status,pay_status,fulfil,demo,data) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(str(o.id, 40), vid, str(o.email, 200).toLowerCase(), str(o.name, 120), str(o.phone, 40), num(o.ts), num(o.t) - num(o.refund), str(o.status || "open", 20), str(o.payStatus || "pending", 20), str(o.fulfil || "unfulfilled", 20), o.demo ? 1 : 0, JSON.stringify(o)));
  }
  await db.batch(stmts);
  await rebuildCustomers(db);
}
async function rebuildCustomers(db) {
  await db.batch([
    db.prepare("DELETE FROM customers_idx"),
    db.prepare(`INSERT INTO customers_idx(email,name,phone,orders,spent,first_ts,last_ts,type,demo)
      SELECT o.email,
        (SELECT name FROM orders x WHERE x.email=o.email AND x.status!='cancelled' ORDER BY ts DESC LIMIT 1),
        (SELECT phone FROM orders x WHERE x.email=o.email AND x.status!='cancelled' ORDER BY ts DESC LIMIT 1),
        COUNT(*), SUM(total), MIN(ts), MAX(ts),
        CASE WHEN COUNT(*)=1 THEN '1st-time' WHEN COUNT(*)=2 THEN '2nd-time' ELSE 'Repeat' END,
        MIN(demo)
      FROM orders o WHERE o.email!='' AND o.status!='cancelled' GROUP BY o.email`),
  ]);
}

// A shopper may only ADD new orders to their own inbox doc; existing orders (and the
// statuses the admin sets on them) can never be changed from the storefront.
function cleanNewOrder(o, now) {
  const items = (Array.isArray(o.items) ? o.items : []).slice(0, 30).map((i) => ({ k: str(i.k, 40), n: str(i.n, 120), s: str(i.s, 160), p: num(i.p), q: Math.max(1, Math.min(999, Math.floor(num(i.q)))) }));
  const ts = Math.min(now, Math.max(now - 86400000, num(o.ts) || now));
  return {
    id: str(o.id, 40), ts, email: str(o.email, 200).toLowerCase().trim(), name: str(o.name, 120), phone: str(o.phone, 40), addr: str(o.addr, 400),
    items, s: num(o.s), d: num(o.d), sh: num(o.sh), t: num(o.t), coupon: str(o.coupon, 40), pay: str(o.pay, 60),
    payStatus: "pending", fulfil: "unfulfilled", status: "open", timeline: [{ ts, text: "Order placed on website" }], src: "website",
  };
}

/* ---------- visitors ---------- */
function device(ua) {
  if (/iPad|Tablet/i.test(ua)) return "Tablet";
  if (/Mobi|Android|iPhone/i.test(ua)) return "Mobile";
  return "Desktop";
}
function refHost(r) { try { const h = new URL(r).hostname.replace(/^www\./, ""); return h.endsWith("harshdigitalstudio.com") || h.endsWith("mrfoxy.pages.dev") ? "" : h; } catch { return ""; } }

async function hit(req, env, b) {
  const vid = str(b.vid, 32), sid = str(b.sid, 32);
  if (!VID.test(vid) || !VID.test(sid)) return err(req, env, 400, "bad_id", "Invalid visitor id");
  const now = Date.now(), path = str(b.path || "#home", 80).replace(/[^#A-Za-z0-9\-_/]/g, "");
  if (path === "#admin") return json(req, env, { ok: true });
  const ua = req.headers.get("User-Agent") || "";
  if (/bot|crawl|spider|preview|headless/i.test(ua) && !env.ALLOW_HEADLESS) return json(req, env, { ok: true });
  const country = (req.cf && req.cf.country) || "";
  const cur = await env.DB.prepare("SELECT path,pages FROM visits WHERE sid=?").bind(sid).first();
  const stmts = [];
  if (!cur) {
    stmts.push(env.DB.prepare("INSERT INTO visits(sid,vid,first_ts,last_ts,pages,path,ref,device,country) VALUES(?,?,?,?,1,?,?,?,?)").bind(sid, vid, now, now, path, refHost(str(b.ref, 300)), device(ua), country));
    stmts.push(env.DB.prepare("INSERT INTO pageviews(sid,vid,ts,path) VALUES(?,?,?,?)").bind(sid, vid, now, path));
  } else if (b.pv && cur.path !== path) {
    stmts.push(env.DB.prepare("UPDATE visits SET last_ts=?,path=?,pages=pages+1 WHERE sid=?").bind(now, path, sid));
    stmts.push(env.DB.prepare("INSERT INTO pageviews(sid,vid,ts,path) VALUES(?,?,?,?)").bind(sid, vid, now, path));
  } else {
    stmts.push(env.DB.prepare("UPDATE visits SET last_ts=?,path=? WHERE sid=?").bind(now, path, sid));
  }
  await env.DB.batch(stmts);
  return json(req, env, { ok: true });
}

async function analytics(env, from, to) {
  const db = env.DB, now = Date.now();
  const [live, liveList, tot, uniq, pv, pages, devs, refs, daily, buyers] = await Promise.all([
    db.prepare("SELECT COUNT(*) n FROM visits WHERE last_ts>?").bind(now - 60000).first(),
    db.prepare("SELECT path,device,country,first_ts,last_ts,pages FROM visits WHERE last_ts>? ORDER BY last_ts DESC LIMIT 25").bind(now - 60000).all(),
    db.prepare("SELECT COUNT(*) n FROM visits WHERE first_ts>=? AND first_ts<?").bind(from, to).first(),
    db.prepare("SELECT COUNT(DISTINCT vid) n FROM visits WHERE first_ts>=? AND first_ts<?").bind(from, to).first(),
    db.prepare("SELECT COUNT(*) n FROM pageviews WHERE ts>=? AND ts<?").bind(from, to).first(),
    db.prepare("SELECT path,COUNT(*) n FROM pageviews WHERE ts>=? AND ts<? GROUP BY path ORDER BY n DESC LIMIT 8").bind(from, to).all(),
    db.prepare("SELECT device,COUNT(*) n FROM visits WHERE first_ts>=? AND first_ts<? GROUP BY device ORDER BY n DESC").bind(from, to).all(),
    db.prepare("SELECT CASE WHEN ref='' THEN 'Direct' ELSE ref END r,COUNT(*) n FROM visits WHERE first_ts>=? AND first_ts<? GROUP BY r ORDER BY n DESC LIMIT 8").bind(from, to).all(),
    db.prepare("SELECT CAST((first_ts+19800000)/86400000 AS INTEGER) d,COUNT(*) n,COUNT(DISTINCT vid) u FROM visits WHERE first_ts>=? AND first_ts<? GROUP BY d ORDER BY d").bind(from, to).all(),
    db.prepare("SELECT COUNT(DISTINCT vid) n FROM orders WHERE ts>=? AND ts<? AND status!='cancelled' AND demo=0").bind(from, to).first(),
  ]);
  return {
    now, live: live.n, liveList: liveList.results, sessions: tot.n, visitors: uniq.n, pageviews: pv.n,
    buyers: buyers.n, conversion: uniq.n ? Math.round((buyers.n / uniq.n) * 1000) / 10 : null,
    topPages: pages.results, devices: devs.results, referrers: refs.results, daily: daily.results,
  };
}

/* ---------- router ---------- */
export default {
  async fetch(req, env) {
    const url = new URL(req.url), p = url.pathname, m = req.method, db = env.DB;
    if (m === "OPTIONS") {
      const o = req.headers.get("Origin") || "", h = {};
      if (originOk(o, env)) Object.assign(h, { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Visitor", "Access-Control-Max-Age": "86400", Vary: "Origin" });
      return new Response(null, { status: 204, headers: h });
    }
    try {
      if (p === "/" || p === "/api/health") return json(req, env, { ok: true, service: "mrfoxyclmp-api", time: Date.now() });

      if (p === "/api/login" && m === "POST") {
        const ip = req.headers.get("CF-Connecting-IP") || "local", since = Date.now() - 15 * 60000;
        const f = await db.prepare("SELECT COUNT(*) n FROM login_fail WHERE ip=? AND ts>?").bind(ip, since).first();
        if (f.n >= 8) return err(req, env, 429, "too_many", "Too many attempts. Try again in 15 minutes.");
        const b = await body(req, 2000);
        const h = await sha256(str(b.u, 100).trim().toLowerCase() + "|" + str(b.p, 200));
        if (!((env.ADMIN_HASH && h === env.ADMIN_HASH) || (env.ADMIN_HASH_TEST && h === env.ADMIN_HASH_TEST))) {
          await db.prepare("INSERT INTO login_fail(ip,ts) VALUES(?,?)").bind(ip, Date.now()).run();
          return err(req, env, 401, "bad_login", "Wrong user ID or password.");
        }
        await db.prepare("DELETE FROM login_fail WHERE ip=?").bind(ip).run();
        await db.prepare("INSERT INTO docs(coll,id,data,updated,deleted) VALUES('audit',?,?,?,0)").bind(crypto.randomUUID(), JSON.stringify({ ts: Date.now(), by: "admin", action: "Signed in" }), Date.now()).run();
        return json(req, env, { token: await signToken(env.TOKEN_SECRET, "admin") });
      }

      if (p === "/api/hit" && m === "POST") return hit(req, env, await body(req, 4000));

      const admin = await isAdmin(req, env);
      if (p === "/api/me") return admin ? json(req, env, { ok: true }) : err(req, env, 401, "unauthenticated", "Sign in again");

      // one call returns every admin collection that changed since `since`, plus live visitors
      if (p === "/api/admin/snapshot" && m === "GET") {
        if (!admin) return err(req, env, 401, "unauthenticated", "Sign in again");
        const since = num(url.searchParams.get("since")), colls = (url.searchParams.get("colls") || "").split(",").filter((c) => ADMIN_COLLS.has(c));
        const now = Date.now(), out = {};
        const ch = await db.prepare(`SELECT coll,MAX(updated) u FROM docs WHERE coll IN (${colls.map(() => "?").join(",") || "''"}) GROUP BY coll`).bind(...colls).all();
        const changed = new Set(ch.results.filter((r) => r.u > since).map((r) => r.coll));
        if (!since) colls.forEach((c) => changed.add(c));
        for (const c of changed) out[c] = await listColl(db, c);
        const live = await db.prepare("SELECT COUNT(*) n FROM visits WHERE last_ts>?").bind(now - 60000).first();
        return json(req, env, { now, colls: out, live: live.n });
      }
      if (p === "/api/admin/analytics" && m === "GET") {
        if (!admin) return err(req, env, 401, "unauthenticated", "Sign in again");
        const from = num(url.searchParams.get("from")) || Date.now() - 30 * 86400000, to = num(url.searchParams.get("to")) || Date.now() + 1;
        return json(req, env, await analytics(env, from, to));
      }
      if (p === "/api/admin/customers" && m === "GET") {
        if (!admin) return err(req, env, 401, "unauthenticated", "Sign in again");
        const r = await db.prepare("SELECT email,name,phone,orders,spent,first_ts,last_ts,type,demo FROM customers_idx ORDER BY last_ts DESC").all();
        const c = { "1st-time": 0, "2nd-time": 0, Repeat: 0 }; r.results.forEach((x) => (c[x.type] = (c[x.type] || 0) + 1));
        return json(req, env, { counts: c, customers: r.results });
      }
      if (p === "/api/admin/orders" && m === "GET") {
        if (!admin) return err(req, env, 401, "unauthenticated", "Sign in again");
        const r = await db.prepare("SELECT id,email,name,phone,ts,total,status,pay_status,fulfil,demo FROM orders ORDER BY ts DESC LIMIT 500").all();
        return json(req, env, { orders: r.results });
      }
      if (p === "/api/message" && m === "POST") {
        const b = await body(req, 8000);
        if (!/^\S+@\S+\.\S+$/.test(str(b.email, 200)) || !str(b.msg, 4000).trim()) return err(req, env, 400, "invalid", "Name, email and message are required");
        await putDoc(db, "messages", crypto.randomUUID(), { ts: Date.now(), name: str(b.name, 120), email: str(b.email, 200), phone: str(b.phone, 40), subject: str(b.subject, 80), msg: str(b.msg, 4000) });
        return json(req, env, { ok: true });
      }

      // generic documents:  /api/doc/<coll>/<id>   and   /api/coll/<coll>
      let mm = p.match(/^\/api\/doc\/([a-z]+)\/([^/]+)$/);
      if (mm) {
        const coll = mm[1], id = decodeURIComponent(mm[2]), vid = req.headers.get("X-Visitor") || "";
        if (!ADMIN_COLLS.has(coll) || !SAFE_ID.test(id)) return err(req, env, 404, "not_found", "Unknown document");
        const own = (coll === "inbox" || coll === "subscribers") && VID.test(id) && id === vid;
        if (m === "GET") {
          if (!admin && !PUBLIC_READ.has(coll) && !own) return err(req, env, 403, "permission_denied", "Not allowed");
          return json(req, env, { data: await getDoc(db, coll, id) });
        }
        if (m === "PUT") {
          const b = await body(req);
          if (admin) { await putDoc(db, coll, id, b.data || {}); return json(req, env, { ok: true }); }
          if (!own) return err(req, env, 403, "permission_denied", "Not allowed");
          if (coll === "subscribers") {
            const email = str(b.data && b.data.email, 200).toLowerCase().trim();
            if (!/^\S+@\S+\.\S+$/.test(email)) return err(req, env, 400, "invalid", "Invalid email");
            await putDoc(db, coll, id, { email, ts: Date.now() });
            return json(req, env, { ok: true });
          }
          // inbox: append-only for shoppers
          const now = Date.now(), cur = (await getDoc(db, "inbox", id)) || { orders: [] }, have = new Set((cur.orders || []).map((o) => o.id));
          const add = (Array.isArray(b.data && b.data.orders) ? b.data.orders : []).filter((o) => o && o.id && !have.has(String(o.id))).map((o) => cleanNewOrder(o, now))
            .filter((o) => /^\S+@\S+\.\S+$/.test(o.email) && o.items.length);
          if (!add.length) return json(req, env, { ok: true, added: 0 });
          const orders = (cur.orders || []).concat(add).slice(-100);
          await putDoc(db, "inbox", id, { orders });
          return json(req, env, { ok: true, added: add.length });
        }
        if (m === "DELETE") {
          if (!admin) return err(req, env, 403, "permission_denied", "Not allowed");
          await delDoc(db, coll, id); return json(req, env, { ok: true });
        }
      }
      mm = p.match(/^\/api\/coll\/([a-z]+)$/);
      if (mm) {
        const coll = mm[1];
        if (!ADMIN_COLLS.has(coll)) return err(req, env, 404, "not_found", "Unknown collection");
        if (m === "GET") {
          if (!admin && !PUBLIC_LIST.has(coll)) return err(req, env, 403, "permission_denied", "Not allowed");
          return json(req, env, { docs: await listColl(db, coll) });
        }
        if (m === "POST") {
          if (!admin) return err(req, env, 403, "permission_denied", "Not allowed");
          const b = await body(req), id = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
          await putDoc(db, coll, id, b.data || {}); return json(req, env, { id });
        }
      }
      return err(req, env, 404, "not_found", "No such endpoint");
    } catch (e) {
      return err(req, env, e.status || 500, e.status ? "bad_request" : "server_error", e.status ? e.message : "Something went wrong");
    }
  },
};
