import test from "node:test";
import assert from "node:assert/strict";
import { sample, start, advance } from "../src/kmeans.js";
import { films, choose } from "../src/data.js";
import { readFileSync } from "node:fs";
for (let k = 2; k <= 6; k++)
  test("K-means converges with " + k + " centres", () => {
    for (let seed = 1; seed <= 50; seed++) {
      let s = start(sample(seed), k);
      while (!s.done && s.steps < 100) {
        const next = advance(s);
        assert.ok(next.error <= (s.error ?? Infinity) + 1e-8);
        s = next;
      }
      assert.ok(s.done);
      assert.equal(s.centers.length, k);
      assert.equal(s.labels.length, 240);
    }
  });
test("every tournament path gives one winner in seven picks", () => {
  for (let path = 0; path < 128; path++) {
    let pool = films;
    for (let i = 0; i < 7; i++) {
      const pick = (path >> i) & 1;
      const next = choose(pool, pick);
      assert.ok(!next.includes(pool[1 - pick]));
      pool = next;
    }
    assert.equal(pool.length, 1);
    assert.ok(films.includes(pool[0]));
  }
});
test("resume is a PDF", () =>
  assert.equal(
    readFileSync("public/Virendra_Kshirsagar_Resume.pdf")
      .subarray(0, 4)
      .toString(),
    "%PDF",
  ));
import { compare, rows } from "../src/models.js";
for (const id of [0, 1])
  test("Validation excludes training records for sample " + id, () => {
    const data = rows(id);
    assert.equal(data.filter((p) => p.test).length, 12);
    const ranked = compare(data);
    assert.equal(ranked.length, 4);
    assert.equal(ranked[0].name.startsWith("Linear"), id === 0);
    for (const r of ranked) {
      assert.ok(Number.isFinite(r.mae) && r.mae >= ranked[0].mae);
      const changed = compare(
        data.map((p) => (p.test ? { ...p, y: -500 } : p)),
      ).find((x) => x.name === r.name);
      assert.equal(changed.predict(20), r.predict(20));
    }
  });
import { profile, experience, certifications, skills } from "../src/data.js";
test("public contacts, internship titles and skills", () => {
  assert.match(profile.phone.replaceAll(" ", ""), /^\+91\d{10}$/);
  assert.deepEqual(experience.map(job => job.role), ["Intern", "Intern", "Python Intern"]);
  assert.equal(new Set(experience.map(job=>job.employer)).size, experience.length);
  assert.ok(skills.every(group=>group.keywords.length>=3));
  assert.equal(certifications.length,6);
});
