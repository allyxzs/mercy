import { test } from "node:test";
import assert from "node:assert/strict";
import { mercury, solveEccentricAnomaly, orbitState } from "../src/orbit.ts";

test("perihelion at day 0 matches documented 0.31 AU and ~58.9 km/s", () => {
  const s = orbitState(0);
  assert.ok(Math.abs(s.distanceAU - mercury.perihelionAU) < 0.005, s.distanceAU);
  assert.ok(Math.abs(s.velocityKmS - 58.9) < 0.5, s.velocityKmS);
});

test("aphelion near half period matches documented 0.47 AU, slower", () => {
  const s = orbitState(mercury.period / 2);
  assert.ok(Math.abs(s.distanceAU - mercury.aphelionAU) < 0.005, s.distanceAU);
  assert.ok(s.velocityKmS < orbitState(0).velocityKmS);
  assert.ok(Math.abs(s.velocityKmS - 38.9) < 0.5, s.velocityKmS);
});

test("distance stays within perihelion..aphelion across the year", () => {
  for (let day = 0; day < mercury.period; day++) {
    const { distanceAU } = orbitState(day);
    assert.ok(distanceAU >= mercury.perihelionAU - 0.005, `${day}: ${distanceAU}`);
    assert.ok(distanceAU <= mercury.aphelionAU + 0.005, `${day}: ${distanceAU}`);
  }
});

test("Kepler solver satisfies E - e*sin(E) = M", () => {
  for (const mean of [0, 0.5, 1.5, Math.PI, 4.5, 6]) {
    const E = solveEccentricAnomaly(mean);
    assert.ok(Math.abs(E - mercury.eccentricity * Math.sin(E) - mean) < 1e-9, mean);
  }
});

test("year wraps: day 88 equals day 0", () => {
  assert.ok(Math.abs(orbitState(88).distanceAU - orbitState(0).distanceAU) < 1e-9);
});
