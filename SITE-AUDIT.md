# Site Audit

Repository: [Shining-Zhang](/Users/shining/Desktop/Shining-Zhang)
Primary file: [index.html](/Users/shining/Desktop/Shining-Zhang/index.html)

## Current state

- The site is a single-file GitHub Pages page with inline CSS and inline JS.
- The visual tone is warm and friendly, but the information architecture is still a draft.
- There is no content source, no structured data file, no publish workflow, and no custom domain config.

## What already works

- The page loads fast because it is static.
- The layout is mobile-safe enough for a first version.
- The design direction is clear: personal brand + creative + food exploration.
- Contact by email is already available.

## Main problems

### 1. Positioning is too broad

Current hero copy mixes sales, creative planning, food exploration, photography, editing, and podcasting in one layer.

Reference:
- [index.html:131](/Users/shining/Desktop/Shining-Zhang/index.html#L131)
- [index.html:133](/Users/shining/Desktop/Shining-Zhang/index.html#L133)

Impact:
- Visitors cannot tell within 5 seconds what you actually sell, for whom, and why they should contact you.

### 2. No proof, only claims

The page says you can do sales, planning, content, and food exploration, but it shows no case studies, no metrics, no client types, no portfolio samples, and no process.

Reference:
- [index.html:162](/Users/shining/Desktop/Shining-Zhang/index.html#L162)
- [index.html:186](/Users/shining/Desktop/Shining-Zhang/index.html#L186)

Impact:
- The page reads like a profile card, not a trust-building professional site.

### 3. “Latest feed” is fake-static

The feed is hard-coded in JavaScript and all “查看” links are dead.

Reference:
- [index.html:269](/Users/shining/Desktop/Shining-Zhang/index.html#L269)
- [index.html:280](/Users/shining/Desktop/Shining-Zhang/index.html#L280)

Impact:
- This is the first thing that will make the site feel unmaintained.

### 4. Contact conversion is weak

There is no primary action like:
- book a call
- request a collaboration
- download portfolio
- add WeChat via QR

LinkedIn and WeChat are placeholders.

Reference:
- [index.html:242](/Users/shining/Desktop/Shining-Zhang/index.html#L242)

### 5. SEO and sharing are underbuilt

Missing or weak:
- meta description
- Open Graph / social share tags
- favicon
- canonical URL
- structured data

Reference:
- [index.html:3](/Users/shining/Desktop/Shining-Zhang/index.html#L3)

### 6. Long-term maintenance will become painful

Everything is inside one file:
- content
- design
- feed data
- behavior

Impact:
- Every update is manual
- Easy to break layout
- Hard to maintain daily/weekly updates

## Recommended target structure

### Phase 1: content upgrade

Rebuild the page around these blocks:

1. Hero
- one clear role
- one clear audience
- one clear CTA

2. About
- your background
- how you work
- your point of view

3. Services
- 2 to 4 clear service lines
- each with deliverables

4. Selected work
- 3 strong cases
- each with problem, action, result

5. Content hub
- food notes
- city/event picks
- personal essays or observations

6. Contact / collaboration
- email
- WeChat QR
- optional Xiaohongshu / LinkedIn / Instagram / Bilibili

### Phase 2: structure upgrade

Keep GitHub Pages, but move from one-file editing to:

- `index.html`
- `assets/`
- `data/feed.json`
- `content/`
- `README.md`

If updates become frequent, migrate later to a static site generator. Do not do that before the content model is stable.

### Phase 3: domain and publishing

- buy a custom domain
- add `CNAME`
- enable HTTPS
- define an update routine

## Recommended content direction

You need to choose one primary identity.

Best options:

1. Personal brand with business intent
- creative planner / content strategist / local culture curator

2. Creator portfolio
- food, city discoveries, short-form content, visual storytelling

3. Hybrid professional page
- services first, lifestyle content second

For conversion, option 3 is usually the strongest.

## Immediate next actions

1. Replace vague self-description with a one-line positioning statement.
2. Add 3 real cases, even if each is only 120 to 180 words.
3. Replace fake feed entries with real links or remove the section temporarily.
4. Add real contact endpoints.
5. Separate content from layout so daily updates become feasible.
