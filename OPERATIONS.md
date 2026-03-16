# Operations

## Current setup

- Hosting: GitHub Pages
- Repo: `shiningl0/Shining-Zhang`
- Entry file: [index.html](/Users/shining/Desktop/Shining-Zhang/index.html)

## Recommended workflow

### Content workflow

1. Draft content in plain text first
2. Update structured data, not layout first
3. Preview locally
4. Commit
5. Push to `main`
6. Verify published page

### Daily update workflow

Do not keep writing feed items directly inside `index.html`.

Target workflow:

1. Add one item to `data/feed.json`
2. Put image into `assets/`
3. Add external link
4. Push

This turns “daily updates” into data entry instead of HTML surgery.

## Domain work

When you are ready to buy the domain, the clean path is:

1. confirm final brand name
2. check domain availability
3. buy domain
4. add `CNAME` file to repo
5. point DNS to GitHub Pages
6. enable HTTPS
7. test apex and `www`

I will handle the exact DNS records when you pick the registrar and the final domain.

## Upgrade order

1. Fix positioning and real content
2. Replace fake feed with real linked entries
3. Split layout from content
4. Add custom domain
5. Add repeatable update routine

## Definition of done for next version

- clear positioning in first screen
- real contact methods
- at least 3 real proof items
- feed items with real links
- SEO basics added
- content no longer hard-coded in one JS array
