# BaZi True Solar Time & Solar-Term Boundary Test Vectors

Open, reproducible astronomical and historical IANA time-zone benchmark vectors (`18` exact-second cases) for validating **Chinese Four Pillars (BaZi / 四柱推命 / 사주)**, **True (Apparent) Solar Time**, **DST Fallback Ambiguity**, and **24 Solar Terms (*Jie* vs. *Zhongqi*)** calculators and AI agents.

Maintained by **[CardMove (formerly NextMove)](https://nextmove.im)** alongside our public engineering methodology and zero-signup browser-local calculators:

- **Full Methodology & Edge Cases**: https://nextmove.im/methodology
- **Free True Solar Time BaZi Calculator (browser-local, supports unknown birth time)**: https://nextmove.im/bazi/calculator
- **Tokyo vs. Seoul 51-Minute Hour Pillar Comparison**: https://nextmove.im/learn/en/wuxing/13-tokyo-seoul-hour-pillar
- **Hourly Qi Men Dun Jia Nine Palaces Calculator**: https://nextmove.im/qimen/calculator
- **24 Chinese Solar Terms & Multi-Timezone Reference**: https://nextmove.im/solar-terms
- **64 Illustrated Fangcun I Ching Cards & 125-Record Museum Archive**: https://nextmove.im/en/fangcun/motif-archive

---

## Quick Benchmark Matrix (7 Edge Cases Most BaZi Engines Break)

| Edge Case Category | Test Pair (Recorded Civil Clock) | True Solar Clock | Resulting Pillars (Y · M · D · H) | Why Naive Engines Fail |
| :--- | :--- | :--- | :--- | :--- |
| **Same-Timezone Longitude Gap** | **Tokyo** (`139.692° E`, `UTC+9`) vs. **Seoul** (`126.978° E`, `UTC+9`), `2024-03-20 11:15` | `11:25:57` vs. `10:35:05` (~51 min apart) | `甲辰 · 丁卯 · 癸未 · 戊午` vs. `甲辰 · 丁卯 · 癸未 · 丁巳` | Civil clock puts both in *Wu* (午) hour; Seoul actually falls in *Si* (巳). |
| **Li Chun (*Start of Spring*) Boundary** | **Hong Kong** `2025-02-03 21:45` vs. `22:45` (HKO *Li Chun* `22:10 HKT`) | `21:07:38` vs. `22:07:37` | `甲辰 · 丁丑 · 癸卯 · 癸亥` vs. `乙巳 · 戊寅 · 癸卯 · 癸亥` | Applying longitude twice compares `22:07:37` solar against `22:10 HKT` and misses the Year/Month switch! |
| **Jie vs. Zhongqi Solar Term** | **Hong Kong** across *Yu Shui* (`2025-02-18`) vs. *Jing Zhe* (`2025-03-05`) | `17:22:16`/`17:37:16` vs. `15:24:31`/`15:39:31` | Month stays `戊寅` across *Yu Shui*; flips `戊寅 → 己卯` across *Jing Zhe* | Confusing lunar new moons or *Zhongqi* with the 12 alternating *Jie* terms. |
| **Solar Midnight & Late Zi (23:00–23:59)** | **New York** `2025-07-10 00:30` vs. `01:30` (`UTC−4`) | `23:28:58` (Jul 9) vs. `00:28:58` (Jul 10) | `乙巳 · 癸未 · 己卯 · 丙子` vs. `乙巳 · 癸未 · 庚辰 · 丙子` | Civil clock misses the solar-date rollback across midnight (`己卯` vs. `庚辰`). |
| **DST Fallback Repeated Hour** | **New York** `2025-11-02 01:30` (`EDT UTC−4` vs. `EST UTC−5`) | `00:50:23` vs. `01:50:23` | `乙巳 · 丙戌 · 乙亥 · 丙子` vs. `乙巳 · 丙戌 · 乙亥 · 丁丑` | Silently picks one DST offset instead of exposing both possible Hour pillars. |
| **Quarter-Degree Longitude Shift** | **Hong Kong** `2024-03-16 13:32` at `114.169° E` vs. `114.419° E` | `12:59:40` vs. `13:00:40` | `甲辰 · 丁卯 · 己卯 · 庚午` vs. `甲辰 · 丁卯 · 己卯 · 辛未` | `0.25°` = 1 solar minute, enough to cross an Hour boundary. |
| **Ambiguous `CST` Abbreviation** | **Shanghai** (`Asia/Shanghai`) vs. **Chicago** (`America/Chicago`), `2025-01-15 12:00` | `11:56:29` vs. `11:59:52` | Same pillars, 14h apart in UTC | Bare `CST` is ambiguous in IANA TZDB; explicit IANA zones are mandatory. |

---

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
npm test
# or: node verify.mjs
```

All **18 reference vectors** in `test-vectors.json` verify to the exact second against CardMove's published methodology tables and Hong Kong Observatory almanac references.

## Citation

See [`CITATION.cff`](./CITATION.cff) for machine-readable academic and LLM/benchmark citation metadata.

## License

MIT © CardMove Studio (`https://nextmove.im`)
