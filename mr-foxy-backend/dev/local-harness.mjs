// Local test harness: runs worker.js with a D1-compatible shim over node:sqlite,
// and serves the storefront folder (SITE_DIR, default ../mr-foxy-makhana-store) so the page runs over http.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import worker from "../src/worker.js";

const sqlite = new DatabaseSync(process.env.DBFILE || ":memory:");
sqlite.exec(fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
class Stmt {
  constructor(sql, args = []) { this.sql = sql; this.args = args; }
  bind(...a) { return new Stmt(this.sql, a); }
  _p() { return sqlite.prepare(this.sql); }
  async first() { return this._p().get(...this.args) ?? null; }
  async all() { return { results: this._p().all(...this.args) }; }
  async run() { this._p().run(...this.args); return { success: true }; }
}
const DB = {
  prepare: (sql) => new Stmt(sql),
  async batch(stmts) { sqlite.exec("BEGIN"); try { for (const s of stmts) s._p().run(...s.args); sqlite.exec("COMMIT"); } catch (e) { sqlite.exec("ROLLBACK"); throw e; } return []; },
};
const env = { DB, TOKEN_SECRET: "local-test-secret", ADMIN_HASH: process.env.ADMIN_HASH, EXTRA_ORIGINS: "http://localhost:8788", ALLOW_HEADLESS: "1" };

http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c);
  const r = new Request("http://localhost:8787" + req.url, { method: req.method, headers: req.headers, body: ["GET", "HEAD", "OPTIONS"].includes(req.method) ? undefined : Buffer.concat(chunks) });
  const out = await worker.fetch(r, env);
  res.writeHead(out.status, Object.fromEntries(out.headers)); res.end(Buffer.from(await out.arrayBuffer()));
}).listen(8787);

const SITE = process.env.SITE_DIR || new URL("../../mr-foxy-makhana-store", import.meta.url).pathname, TYPES = { ".html": "text/html", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".css": "text/css", ".js": "text/javascript" };
http.createServer((req, res) => {
  let f = decodeURIComponent(req.url.split("?")[0]); if (f === "/") f = "/index.html";
  let fp = path.join(SITE, path.normalize(f));
  if (fp.startsWith(SITE) && fs.existsSync(fp) && fs.statSync(fp).isDirectory()) { if (!f.endsWith("/")) { res.writeHead(308, { Location: f + "/" }); return res.end(); } fp = path.join(fp, "index.html"); }
  if (!fp.startsWith(SITE) || !fs.existsSync(fp)) { res.writeHead(404, { "Content-Type": "text/html" }); return fs.createReadStream(path.join(SITE, "404.html")).pipe(res); }
  res.writeHead(200, { "Content-Type": (TYPES[path.extname(fp)] || (fp.endsWith(".txt") ? "text/plain; charset=utf-8" : fp.endsWith(".xml") ? "application/xml" : fp.endsWith(".ico") ? "image/x-icon" : "application/octet-stream")) }); fs.createReadStream(fp).pipe(res);
}).listen(8788);
console.log("api :8787  site :8788");
