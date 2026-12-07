# Attribution

## OpenJLPT

Japanese vocabulary, kanji, and grammar used in Study Desk lists, reviews, and drills.

- Project: [OpenJLPT](https://github.com/evanclan/OpenJLPT)
- License: **CC BY-SA 4.0**
- Vocab: full N5–N1 (`openjlpt-n5-seed.json` … `openjlpt-n1-seed.json`) — ~7,811 words
- Grammar: full N5–N1 (`grammar-jp.json`) — ~526 points, adapted into fill-in drills
- Kanji: N5–N1 (`openjlpt-kanji-n5` … `openjlpt-kanji-n1`)
- Upstream NOTICE / sources (JMdict, KANJIDIC2, Waller lists, Tatoeba) must be respected when redistributing or modifying (ShareAlike).

> Vocabulary, kanji and grammar data from OpenJLPT (CC BY-SA 4.0).

## CEFR-J + Octanove (EN vocab)

English vocabulary seed for the EN learning path.

- Dataset mirror: [olp-en-cefrj](https://github.com/openlanguageprofiles/olp-en-cefrj)
- Source: CEFR-J Wordlist Version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies (TUFS)
- Advanced C1/C2 profile: Octanove / Open Language Profiles CEFR-J-style lists (see import script)
- Seed file: `src/data/cefrj-vocab-seed.json` — A1–C2 (~9.9k headword·POS entries)
- Official downloads / terms: [cefr-j.org](https://www.cefr-j.org/download.html) — research and commercial use with proper citation; copyright belongs to Tono Laboratory at TUFS

> English vocabulary levels from the CEFR-J Wordlist (TUFS / Open Language Profiles) plus Octanove C1/C2.

EN grammar drills in `grammar-en.json` are original unofficial CEFR-style items (A1–C2), not from CEFR-J.  
Band mocks in `mocks-by-band.json` are generated unofficial practice (not JLPT/IELTS exams).

Study Desk also tracks **primary-level vocab cover %**, supports **load-full-level** SRS fill, and **band promote** when path progress + mocks pass thresholds — still unofficial practice.

## Japan Heritage + Culture JP

Culture explorer seed: [code4fukui/japan-heritage](https://github.com/code4fukui/japan-heritage) (MIT).  
Base stories in `src/data/japan-heritage-seed.json` plus Study Desk original culture notes (festivals, food, arts). Official story links go to Agency for Cultural Affairs pages where applicable.

Japan region map outlines: simplified GeoJSON adapted from [aoheart/Japan-regions](https://github.com/aoheart/Japan-regions) (OSM / name-suggestion-index). Paths baked into `src/data/japan-region-paths.json`.

## Chinese (HSK 3.0)

- Word lists / pinyin / EN gloss: [itsyujay/hsk3-vocabulary](https://github.com/itsyujay/hsk3-vocabulary) (**CC BY 4.0** — credit HanziDrill / itsyujay) → `hsk{1..6}-seed.json`, `hsk-hanzi-{1..6}.json`
- Vietnamese senses (when present): [OpenCidian](https://github.com/OpenCidian/opencidian-data) (**CC BY-SA 4.0**)
- Grammar drills: Study Desk original HSK-style items (`grammar-zh.json`) — not official HSK exams

See also [`docs/DATA_SOURCE_LICENSE.md`](docs/DATA_SOURCE_LICENSE.md).

## Culture — China

- UNESCO World Heritage list via [Atlas of China](https://www.atlasofchina.com/) open data (**CC BY 4.0**) → `china-heritage-seed.json` (+ Study Desk editorial stories)
- China macro-region map: province outlines via [Aliyun Datav areas_v3](https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json), dissolved to 7 regions → `china-region-paths.json`

## Photography

Landing hero references Unsplash photo credit as shown in the Figma Make export (Chris Vasquez).

## Libraries

- Next.js, React — respective open licenses
- `ts-fsrs` — MIT
