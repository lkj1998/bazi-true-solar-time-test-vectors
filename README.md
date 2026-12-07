# BaZi True Solar Time & Solar-Term Boundary Test Vectors

Open, reproducible astronomical and historical time-zone test vectors for validating **Chinese Four Pillars (BaZi)**, **True (Apparent) Solar Time**, and **24 Solar Terms (*Jie* vs. *Zhongqi*)** calculators.

Maintained by **[CardMove (formerly NextMove)](https://nextmove.im)** alongside our public engineering methodology and zero-signup browser-local calculators:

- **Full Methodology & Edge Cases**: https://nextmove.im/methodology
- **Free True Solar Time BaZi Calculator (runs locally in your browser)**: https://nextmove.im/bazi/calculator
- **24 Chinese Solar Terms & Multi-Timezone Reference**: https://nextmove.im/solar-terms
- **Hourly Qi Men Dun Jia Nine Palaces Calculator**: https://nextmove.im/qimen/calculator
- **64 Illustrated Fangcun I Ching Cards & 125-Record Museum Archive**: https://nextmove.im/en/fangcun/motif-archive

---

## Why These Test Vectors Exist

Most consumer BaZi and Chinese Almanac apps silently treat civil clock time as solar time—breaking on:

1. **Longitude & Equation of Time offsets** (e.g., Tokyo `139.69° E` vs. Seoul `126.98° E` sharing `UTC+09:00` yet differing by ~51 solar minutes; or a `0.25°` longitude shift crossing an Hour pillar boundary).
2. **Ambiguous time-zone abbreviations** (rejecting bare `CST` in favor of explicit IANA identifiers like `Asia/Shanghai` vs. `America/Chicago`).
3. **Solar-term *Jie* vs. *Zhongqi* boundaries** (e.g., Month pillar stays invariant across *Yu Shui* / Rain Water, and switches across *Jing Zhe* / Awakening of Insects).
4. **Historical DST fallback & non-DST civil-clock gaps** (e.g., New York repeated `01:30`, Nepal 1986 `+15m` jump, Samoa 2011 date-line skip).

## Equation of Time Model

Angles are in radians and `n` is the UTC ordinal day (`1..365/366`):

```text
B = 2π × (n − 81) / 365
E(n) = 9.87 sin(2B) − 7.53 cos(B) − 1.50 sin(B)
E = E(today) + (E(tomorrow) − E(today)) × utcDayFraction
Apparent Solar Time = recordedClockTime + 4 × longitude − utcOffset + E
```

## Run Zero-Dependency Verification (Node 20+)

```bash
node verify.mjs
```

All 10 reference vectors in `test-vectors.json` verify to the exact second against CardMove's published methodology tables and Hong Kong Observatory almanac references.

## License

MIT © CardMove Studio (`https://nextmove.im`)
