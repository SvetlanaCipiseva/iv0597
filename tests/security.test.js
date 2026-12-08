const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { setup, fixture } = require("./helpers");
let T; before(async () => { T = await setup(); }); after(async () => { await T.close(); });
test("drošība: saglabātā darba failā iestrādāts HTML/JavaScript netiek izpildīts un lapa nesalūzt", { timeout: 200000 }, async () => {
  const X = '"><img src=x onerror="window.__x=(window.__x||0)+1">';
  const p = await T.page();
  await p.selectOption("#ter", "Cēsu novads");
  await p.evaluate(() => { DSK.forEach(k => { S.up[k] = { status: "fb", vals: fallbackVals(k) }; }); COL.forEach(c => S.col[c.k] = "x"); save(); });
  const st = JSON.parse(await p.evaluate(() => JSON.stringify(S)));
  // payload into every string field we can
  st.who = X; st.mer = X; st.a2 = X; st.gdMap = X; st.likely = X; st.b5x = X; st.f1 = X; st.f2 = X; st.tab = X; st.meth = X;
  st.sc = [0,1,2,3].map(() => ({ n: X, nat: -5, mig: 0 })); st.scI = st.sc.map(s => ({ nat: 0, mig: 0 })); st.scT = "Cēsu novads";
  st.hm = { h1: { m: X, y: X } }; st.dm = { d1: { o: X, u: X } };
  st.col = Object.fromEntries(Object.keys(st.col).map(k => [k, X]));
  Object.values(st.up).forEach(u => { u.at = X; u.link = X; u.file = X; });
  st.q = { g1: { a: X, ok: false, r: X, rl: X, ex: X, at: X }, sw: { a: { dab: X }, n: 0, at: X }, b5: { a: X, ok: false, rl: X } };
  st.geo = { status: "fb", at: X, file: X };
  const f = path.join(os.tmpdir(), "x.json"); fs.writeFileSync(f, JSON.stringify({ app: "IV0597", at: X, S: st }));
  const q = await T.page();
  await q.setInputFiles("#v-sakums [data-progload]", f); await q.waitForTimeout(500);
  for (const v of ["sakums", "dati", "geo", "kartes", "a", "b", "r"]) { await q.click(`[data-v=${v}]`); await q.waitForTimeout(700); }
  const n = await q.evaluate(() => window.__x || 0);
  console.log("XSS fired:", n, "errors:", q.errors.slice(0, 5));
  assert.equal(n, 0);
});

test("drošība: bojāts saglabātā darba fails tiek noraidīts, pašreizējais darbs paliek", { timeout: 60000 }, async () => {
  const p = await T.page();
  await p.selectOption("#ter", "Rīga");
  for (const [n, c] of [["a.json", "nav JSON {"], ["b.json", JSON.stringify({ app: "cits", S: {} })], ["c.json", JSON.stringify({ app: "IV0597", S: "x" })]]) {
    const f = path.join(os.tmpdir(), n); fs.writeFileSync(f, c);
    await p.setInputFiles("#v-sakums [data-progload]", f);
    await p.waitForTimeout(200);
    assert.match(await p.locator("#v-sakums .prog-msg").innerText(), /nav šīs lietotnes/);
    assert.equal(await p.evaluate(() => S.ter), "Rīga");
  }
  assert.deepEqual(p.errors, []);
});

test("drošība: lapa neielādē skriptus no citām vietnēm", async () => {
  const p = await T.page();
  const ext = await p.evaluate(() => [...document.scripts].map(s => s.src).filter(s => s && !s.startsWith(location.origin)));
  assert.deepEqual(ext, []);
});
