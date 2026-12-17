import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1073", porta: 10730 });
});

test("GET /api/demo returns the fictional analysis", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.segmentCount, 8);
  assert.equal(d.priorityQueue.length, 8);
  assert.ok(d.segments.every((s: { factorRisk: object }) => Object.keys(s.factorRisk).length === 6));
});

test("POST /api/analyze scores user segments", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ segments: [{ id: "Z1", name: "Bad bend", lengthKm: 5, curvesPerKm: 5, potholesPerKm: 6, visibilityM: 80, shoulderWidthM: 0.3, signageScore: 30, trafficPerDay: 9000 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.segments[0].id, "Z1");
  assert.ok(d.segments[0].riskScore >= 65);
  assert.equal(d.segments[0].level, "critical");
});

test("POST /api/analyze rejects invalid JSON and invalid segments", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ segments: [{ id: "Z", lengthKm: -1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1073"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
