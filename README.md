# BaZi True Solar Time & Solar-Term Boundary Test Vectors

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25019485.svg)](https://doi.org/10.5281/zenodo.25019485)
[![Concept DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25019484.svg)](https://doi.org/10.5281/zenodo.25019484)
[![Hugging Face Datasets](https://img.shields.io/badge/Hugging%20Face-Datasets%20CC--BY--4.0-ffd21e)](https://huggingface.co/datasets/cardmove/eastern-cultural-astronomical-datasets)
[![Hugging Face Space](https://img.shields.io/badge/Hugging%20Face-Live%20MCP%20Playground-ff9d00)](https://huggingface.co/spaces/cardmove/bazi-qimen-iching-mcp)
[![PyPI version](https://img.shields.io/pypi/v/cardmove-bazi.svg)](https://pypi.org/project/cardmove-bazi/)
[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](./LICENSE)

Open, reproducible astronomical and historical IANA time-zone benchmark vectors (`22` exact-second cases, **v1.2.0**, CERN Zenodo Academic DOI: [`10.5281/zenodo.25019485`](https://doi.org/10.5281/zenodo.25019485)) + LLM self-audit protocol (`audit-protocol.json`) for validating **Chinese Four Pillars (BaZi / 四柱推命 / 사주)**, **True (Apparent) Solar Time**, **2027 Ding-Wei (Fire Goat) Li Chun cross-date boundaries**, **DST Fallback Ambiguity**, and **24 Solar Terms (*Jie* vs. *Zhongqi*)** calculators and AI agents.

Maintained by **[CardMove (formerly NextMove)](https://nextmove.im)** alongside our public engineering methodology and zero-signup browser-local calculators:

- **2027 22-Vector Accuracy Audit & LLM Benchmark**: https://nextmove.im/methodology/benchmark
- **2027 Fire Goat (Ding-Wei) & Period 9 Readiness Check (EN / JA / KO)**: https://nextmove.im/bazi/2027-fire-goat · [日本語](https://nextmove.im/ja/shichuu-suimei/2027-fire-goat) · [한국어](https://nextmove.im/ko/saju/2027-fire-goat)
- **Interactive 1970–2030 Li Chun vs. Lunar New Year Zodiac Boundary Checker**: https://nextmove.im/learn/en/wuxing/11-chinese-zodiac-bazi-year
- **Full Methodology & Edge Cases**: https://nextmove.im/methodology
- **Free True Solar Time BaZi Calculator (browser-local, supports unknown birth time)**: https://nextmove.im/bazi/calculator
- **Open Cultural & Astronomical JSON Datasets (4 CORS-enabled downloads + 6-config Hugging Face mirror)**: https://nextmove.im/datasets · https://huggingface.co/datasets/cardmove/eastern-cultural-astronomical-datasets
- **Hosted Public Remote MCP Server (Streamable HTTP · Zero Auth)**: `https://nextmove.im/mcp` ([Glama Official Connector (All 5 Tools Grade A)](https://glama.ai/mcp/connectors/io.github.lkj1998/cardmove-bazi-mcp) · [Live Hugging Face Playground Space](https://huggingface.co/spaces/cardmove/bazi-qimen-iching-mcp) · [OpenAPI 3.1](https://nextmove.im/openapi.json))
- **Awesome Eastern Cultural AI (Curated Hub & 22-Vector Accuracy Leaderboard)**: https://github.com/cardmove-ai/awesome-eastern-ai
- **5 Zero-Key AI Agent Skills (`SKILL.md` for Claude Code / Codex / Cursor / Antigravity)**: https://github.com/cardmove-ai/cardmove-agent-skills
- **Open-Source Python SDK for OpenAI / Anthropic / LangChain / CrewAI (PyPI `pip install cardmove-bazi` · MIT)**: https://pypi.org/project/cardmove-bazi/ · https://github.com/lkj1998/cardmove-bazi-python
- **Open-Source CardMove BaZi, Qi Men & I Ching MCP Server (MIT · `npx -y cardmove-bazi-mcp`)**: https://www.npmjs.com/package/cardmove-bazi-mcp · https://github.com/lkj1998/cardmove-bazi-mcp
- **Free Embeddable Lunar Calendar & Daily I Ching Widgets**: https://nextmove.im/embed
- **Tokyo vs. Seoul 51-Minute Hour Pillar Comparison**: https://nextmove.im/learn/en/wuxing/13-tokyo-seoul-hour-pillar
- **Hourly Qi Men Dun Jia Nine Palaces Calculator**: https://nextmove.im/qimen/calculator
- **24 Chinese Solar Terms & Multi-Timezone Reference**: https://nextmove.im/solar-terms
- **64 Illustrated Fangcun I Ching Cards & 125-Record Museum Archive**: https://nextmove.im/en/fangcun/motif-archive

---

## Quick Benchmark Matrix (8 Edge Cases Most BaZi Engines & LLMs Break)

| Edge Case Category | Test Pair (Recorded Civil Clock) | True Solar Clock | Resulting Pillars (Y · M · D · H) | Why Naive Engines & LLMs Fail |
| :--- | :--- | :--- | :--- | :--- |
| **2027 Ding-Wei Cross-Date NYC** | **New York** `2027-02-03 20:30` vs. `21:00` (`EST UTC−5`, Li Chun `20:46:18 EST`) | `20:19:52` vs. `20:49:52` (Feb 3) | `丙午 · 辛丑 · 癸丑 · 壬戌` vs. `丁未 · 壬寅 · 癸丑 · 壬戌` | 2027 Ding-Wei (Fire Goat) begins **Feb 3 evening in North America**, 3 days before CNY (Feb 6)! |
| **2027 Ding-Wei Double-Longitude Trap** | **Hong Kong** `2027-02-04 09:30` vs. `10:00` (Li Chun `09:46:18 UTC+8`) | `08:52:34` vs. `09:22:34` | `丙午 · 辛丑 · 甲寅 · 戊辰` vs. `丁未 · 壬寅 · 甲寅 · 己巳` | At `10:00` HKT, HK solar clock is still `09:22:34` — double-applying longitude misses the 2027 switch! |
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

## Run Zero-Dependency Verification & LLM Hallucination Eval Harness (Node 20+)

### 1. Local Exact-Second Mathematical Audit (`22 / 22`)
```bash
npm test
# or: node verify.mjs
```

### 2. Live Remote MCP Audit (Zero Auth, Zero API Key)
Verify live deterministic compliance against `https://nextmove.im/mcp` (`verify_bazi_test_vectors`):
```bash
npm run eval:mcp
```

### 3. Benchmark Any Frontier or Local LLM Against Raw Calculation Hallucinations
Test any OpenAI-compatible model (OpenAI, DeepSeek, Gemini, OpenRouter, or local Ollama) against the 6 astronomical edge-case prompts in [`audit-protocol.json`](./audit-protocol.json), or run `--mode compare` to compare raw LLM recall side-by-side against CardMove's deterministic MCP:
```bash
# OpenAI / OpenAI-compatible endpoint
OPENAI_API_KEY=sk-... node eval-llm.mjs --mode llm --model gpt-4o

# DeepSeek / OpenRouter / Local Ollama
OPENAI_API_KEY=ollama node eval-llm.mjs --mode llm --base-url http://localhost:11434/v1 --model qwen2.5:14b

# Side-by-side: Raw LLM vs Live CardMove MCP
OPENAI_API_KEY=sk-... node eval-llm.mjs --mode compare --model gpt-4o
```

All **22 reference vectors** in `test-vectors.json` verify to the exact second against CardMove's published methodology tables and Hong Kong Observatory almanac references. Reproducible LLM audit prompts are published in [`audit-protocol.json`](./audit-protocol.json).

## Citation & Zenodo DOI Metadata

Machine-readable citation metadata is provided in [`CITATION.cff`](./CITATION.cff) and [`.zenodo.json`](./.zenodo.json) for CERN Zenodo archival DOI minting.

## License

MIT © CardMove Studio (`https://nextmove.im`)
