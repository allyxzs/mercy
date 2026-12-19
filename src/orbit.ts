// Simplified educational orbital model for Mercury (Kepler + vis-viva).
export const mercury = {
  period: 88,
  semiMajorKm: 57_909_050,
  eccentricity: 0.2056,
  muSun: 1.3271244e11,
  perihelionAU: 0.307,
  aphelionAU: 0.467,
};
export const AU_KM = 149_597_870.7;

export function solveEccentricAnomaly(mean: number): number {
  let e = mean;
  for (let i = 0; i < 8; i++) {
    e -= (e - mercury.eccentricity * Math.sin(e) - mean) /
      (1 - mercury.eccentricity * Math.cos(e));
  }
  return e;
}

export function orbitState(day: number): { anomaly: number; distanceKm: number; distanceAU: number; velocityKmS: number } {
  const mean = (day / mercury.period) * Math.PI * 2;
  const anomaly = solveEccentricAnomaly(mean);
  const a = mercury.semiMajorKm;
  const distanceKm = a * (1 - mercury.eccentricity * Math.cos(anomaly));
  const velocityKmS = Math.sqrt(mercury.muSun * (2 / distanceKm - 1 / a));
  return { anomaly, distanceKm, distanceAU: distanceKm / AU_KM, velocityKmS };
}
