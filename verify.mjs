import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataset = JSON.parse(fs.readFileSync(path.join(__dirname, "test-vectors.json"), "utf8"));

function ordinalDayUtc(year, monthIndex, day) {
  const start = Date.UTC(year, 0, 1);
  const current = Date.UTC(year, monthIndex, day);
  return Math.floor((current - start) / 86400000) + 1;
}

function eotAtOrdinalDay(n) {
  const b = (2 * Math.PI * (n - 81)) / 365;
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}

function computeApparentSolarClock(recordedLocal, utcOffsetMinutes, longitudeDeg) {
  const [datePart, timePart] = recordedLocal.split("T");
  const [y, m, d] = datePart.split("-").map(Number);
  const [hh, mm, ss] = timePart.split(":").map(Number);
  const utcMs = Date.UTC(y, m - 1, d, hh, mm, ss) - utcOffsetMinutes * 60000;
  const utcDate = new Date(utcMs);
  const nToday = ordinalDayUtc(utcDate.getUTCFullYear(), utcDate.getUTCMonth(), utcDate.getUTCDate());
  const utcDayFraction = (utcDate.getUTCHours() * 3600 + utcDate.getUTCMinutes() * 60 + utcDate.getUTCSeconds()) / 86400;
  const eToday = eotAtOrdinalDay(nToday);
  const eTomorrow = eotAtOrdinalDay(nToday + 1);
  const eotMinutes = eToday + (eTomorrow - eToday) * utcDayFraction;
  const solarDate = new Date(utcMs + Math.round((4 * longitudeDeg + eotMinutes) * 60000));
  return [
    solarDate.getUTCHours(),
    solarDate.getUTCMinutes(),
    solarDate.getUTCSeconds(),
  ]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}

let passed = 0;
let failed = 0;

for (const v of dataset.vectors) {
  const actual = computeApparentSolarClock(v.recordedLocal, v.utcOffsetMinutes, v.longitudeDeg);
  const ok = actual === v.expectedApparentSolarClock;
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "PASS" : "FAIL"} | ${v.id} | expected=${v.expectedApparentSolarClock} | actual=${actual}`);
}

console.log(`\nSummary: ${passed}/${dataset.vectors.length} vectors exact-second match.`);
if (failed > 0) process.exit(1);
