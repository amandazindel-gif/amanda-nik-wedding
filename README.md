# Amanda & Nik · Schliersee, 17 June 2027

The wedding website. Ten pages, a live RSVP that writes to a Google Sheet, and
Daisy, the couple's dog, answering guest questions in a chat widget.

Built as a plain static site so it can live on GitHub Pages for free, forever,
with nothing to keep running.

| | |
|---|---|
| **Pages** | `/` · `/story/` · `/schedule/` · `/travel/` · `/stay/` · `/explore/` · `/wear/` · `/guests/` · `/faq/` · `/rsvp/` |
| **Unlisted** | `/weekend-before/` — the Munich weekend. Built like any other page, but deliberately left out of `NAV_LINKS`, so it appears in neither the nav nor the footer. The link gets handed out directly. Nothing hides it from someone who has the URL. You pick a crew first and the page shows only that one; `?path=nik` or `?path=amanda`, optionally with `&day=fri|sat|sun`, links straight to it. |
| **Stack** | Node build script, no dependencies. Plain HTML, CSS and ES modules out the other end. |
| **Hosting** | GitHub Pages, deployed by GitHub Actions on every push to `main`. |
| **RSVP** | Google Apps Script web app → the guest-list spreadsheet. |
| **Ask Daisy** | Optional serverless proxy to the Anthropic API, with an offline fallback. |

---

## Editing the content

**Almost everything guests read lives in one file: [`src/data/wedding-data.js`](src/data/wedding-data.js).**
Schedule, hotels, things to do, restaurants, FAQs, map pins, dress codes, the
pack list, the home-page chapters. Change it there and every page that uses it
updates on the next build.

Things that are *not* in that file, because they appear exactly once:

| What | Where |
|---|---|
| Home-page hero, the "three things to do quickly" block, the closing RSVP block | [`src/pages/home.js`](src/pages/home.js) |
| Amanda's and Nik's story copy | [`src/pages/story.js`](src/pages/story.js) |
| Travel page route steps and the "getting around" cards | [`src/pages/travel.js`](src/pages/travel.js) |
| The Munich weekend: both crews' hotels and days, raft day, raft FAQ | `weekend` in [`src/data/wedding-data.js`](src/data/wedding-data.js) |
| June weather numbers | [`src/pages/wear.js`](src/pages/wear.js) |
| Colours, type, spacing | [`src/styles/site.css`](src/styles/site.css) (design tokens live at the top) |

### Hotel room rates

The "Click for Pricing" popup on `/stay/` reads the `rooms` array on each hotel
in the data file. It is a **snapshot**, taken from the
[Rooming list sheet](https://docs.google.com/spreadsheets/d/161W4yq-Ahl9EYWwiVPo1ebxaEvRLr68EbLHrzChCxZE/edit),
deduplicated from one row per physical room to one row per room type. Prices
are per room per night.

It is deliberately **not** pulled live. That sheet also records guest names and
who is staying in which room; feeding the page from it would mean publishing
the lot. When rates change, edit `rooms` in the data file and push.

A hotel with no `rooms` simply shows no pricing button.

Photos go in `public/assets/`. Reference them as `assets/<name>.jpg` — the build
adds the right prefix.

```bash
npm run dev     # build, then preview on http://localhost:4173
npm run build   # just build into dist/
```

No `npm install` needed. Node 18 or newer.

---

## Deploying

The site deploys itself from `main`. **Vercel** is the host;
[`vercel.json`](vercel.json) tells it to run `node build.mjs` and publish
`dist/`. Every push redeploys, and every branch gets a preview URL.

One-time setup, if the project is ever reconnected: vercel.com → **Add New →
Project** → import `amandazindel-gif/amanda-nik-wedding`. The settings come
from `vercel.json`, so take the defaults. Make sure Vercel is linked to the
**amandazindel-gif** GitHub account, not a work one.

A custom domain goes in **Project → Settings → Domains**; Vercel issues the
certificate and prints the DNS records to add.

### Environment variables

The build reads three, all optional:

- `BASE_URL` — the path the site is served from. Defaults to `/`, which is
  right for Vercel. GitHub Pages project sites need `/<repo>/`, because every
  link and image is prefixed with it.
- `SITE_ORIGIN` — used to write `sitemap.xml`. On Vercel this is derived from
  `VERCEL_PROJECT_PRODUCTION_URL` automatically.
- `CNAME` — writes a `CNAME` file. Only needed for GitHub Pages; on Vercel
  domains are configured in the dashboard.

### The GitHub Pages workflow

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) still exists and
publishes the same build to
`amandazindel-gif.github.io/amanda-nik-wedding`. Keep one host or the other:
running both means two live copies that can drift. To retire Pages, delete the
workflow and set **Settings → Pages → Source: None**.

To build a GitHub Pages copy locally:

```bash
BASE_URL=/amanda-nik-wedding/ npm run build
```

---

## The RSVP

1. A guest types their first and last name on `/rsvp/`.
2. The page `GET`s the Apps Script URL, which returns **names, plus-one info
   and each invitation's latest reply** — attendance, meal and dietary notes.
   No phone numbers, emails, song requests, notes or addresses leave the sheet;
   those stay behind the directory passphrase.
3. Names are matched case- and accent-insensitively against each party's
   members, nicknames (`also`) and named plus-one. One match opens that whole
   party; several offer a "did you mean" list; none offers a manual reply.
4. An invitation that has already replied lands on a "you've already replied"
   screen showing what they chose. **Change your reply** opens the form
   prefilled with those answers; the newest reply is the one that counts.
5. Submitting `POST`s one JSON payload; the script appends one row per guest to
   a tab called **RSVPs**, creating it if needed.

The server side is [`server/rsvp-apps-script.gs`](server/rsvp-apps-script.gs).
Setup steps are in its header. **To redeploy after editing it:** Apps Script →
Deploy → Manage deployments → edit the deployment → New version. The `/exec`
URL stays the same, so nothing in this repo changes.

Two things worth knowing:

- Apps Script web apps don't answer CORS preflight, so the POST goes out as
  `text/plain` with a JSON body in `no-cors` mode. That is deliberate — don't
  "fix" it to `application/json`, it will stop working. It also means the
  browser can't read the response, only confirm the request left.
- If `sheetScriptUrl` is empty, the page falls back to the sample `invitees[]`
  list in the data file.

### The guest directory

The Guests page is **not** edited in this repo. It fetches
`sheetScriptUrl + "?directory=1"` on load, and the Apps Script returns the
**Guest list** tab of the spreadsheet — name, side, phone and email, for the
rows marked *Show on website*. Everything else — meals, dietary needs, song
requests, notes — stays in the sheet.

The script owns two tabs:

| Tab | What it is |
|---|---|
| **RSVPs** | Every reply as it came in, one row per guest. An append-only log; don't edit it. |
| **Guest list** | The shared contact list, one row per person. **Safe to edit.** |

`Guest list` is the one the website reads, so what you type there is what
guests see. Tidy a phone number, fix a spelling, or set **Show on website** to
`No` to hide someone. The script updates a person's row when they RSVP, matched
on name, so nobody gets duplicated.

Two rules worth knowing:

- **The guest's own latest choice wins.** A `No` you set by hand holds until
  that person RSVPs again — so someone who opts out and later changes their
  mind reappears, as they should.
- **Blank fields don't overwrite.** Someone re-replying to change a meal won't
  wipe the number they gave you last time.

**Sheet menu → Wedding site → Rebuild guest list from RSVPs** rebuilds the tab
from the log. Use it the first time, or if the tab ever drifts.

This is deliberate: pasting guests' phone numbers into `wedding-data.js` would
commit them to a public repo forever, git history included. Keeping them in the
sheet means you can correct or remove someone and the page follows.

### The passphrase

The directory is **behind a passphrase**, and the lock is on the Apps Script,
not on the page. That matters: the script URL appears in the page source, so a
password on the page alone would stop nobody. Without the passphrase the script
returns `{locked:true}` and no guest data at all.

Set it in **Apps Script → Project Settings (the cog) → Script properties**:

| Property | Value |
|---|---|
| `DIRECTORY_PASSPHRASE` | whatever word you tell your guests |

It is deliberately **not** in this repository, which is public. The website
never knows it either — a guest types it, and their browser remembers it so
they only do that once. Case and spaces are ignored.

**If the property is not set, the directory stays locked for everyone.** That
is the safe default: a missing passphrase must not mean open access.

To change it later, edit the property. Guests whose saved passphrase stops
working are simply asked for it again.

The RSVP name lookup is a separate call and stays open, as it must be for
guests to find their invitation. It only ever returns names and plus-one info.

On the RSVP, phone and email are asked **per person**, so a couple replying
together don't end up sharing one number. "Side" is asked once for the party.

> **After editing `rsvp-apps-script.gs` you must redeploy it**, or the Guests
> page keeps showing "coming soon": Apps Script → Deploy → Manage deployments →
> edit → **New version** → Deploy. The `/exec` URL doesn't change.
>
> Until that redeploy happens the old script ignores `?directory=1`, the page
> gets no `guests` key back, and it falls back to the "coming soon" panel. That
> is the expected behaviour, not a bug.

### Still to test

The lookup has been checked end to end against the live sheet (it returns the
real party list and opens the right party). **A real submission has not been
sent**, because that writes a row into the live spreadsheet. Before launch,
submit one test RSVP, confirm the row lands on the RSVPs tab, and delete it.

---

## Ask Daisy

The chat widget works in two modes:

- **Without a proxy** (the default): Daisy answers from keyword matching
  against the FAQ in the data file. No network, no cost, no key. Good answers
  for the common questions, nothing more.
- **With a proxy**: set `daisyEndpoint` in the data file to a URL that accepts
  `{ question }` and returns `{ answer }`. [`server/daisy-worker.js`](server/daisy-worker.js)
  is a ready-to-deploy Cloudflare Worker that holds the Anthropic API key,
  builds the prompt server-side, rate-limits by IP and restricts CORS to the
  site origin. Deployment steps are in its header.

**Never put an API key in this repo.** The site is public and so is everything
it ships.

If the proxy is down or slow, the client silently uses the fallback. Daisy's
replies have any em or en dashes stripped, and markdown links like
`[the Travel page](/travel/)` become real in-site links.

---

## Before launch

- [ ] **Venue photos.** The Stögeralm photos on the Schedule and What to Wear
      pages are still hotlinked from `stoegeralm.de`. Get permission, then run
      `npm run fetch-venue-photos` and paste the printed paths into
      `venuePhotos` in the data file.
- [ ] **Confirm the ceremony time** in `weddingISO` — the countdown and the
      calendar maths both read it.
- [ ] **`contactEmail`** is a placeholder.
- [ ] **Tracht shop and rental links** on `/wear/`. The card shows
      "More info coming soon!" until `links` on the tracht dress code has
      entries; add them and the note is replaced by buttons automatically.
- [ ] **Redeploy the Apps Script** with the current `server/rsvp-apps-script.gs`
      (Deploy → Manage deployments → edit → New version). Until you do, the
      Guests page stays on "coming soon" and a guest who has already replied is
      sent back to a blank form instead of their answers.
- [ ] **Send one test RSVP** (see above), with the guest-list box ticked, and
      confirm the person appears on `/guests/`. Then delete the row.
- [ ] Decide whether to deploy the Daisy proxy.

---

## How the build works

`build.mjs` imports the data, renders each page module to
`dist/<route>/index.html`, and copies `public/`, `src/styles/` and
`src/scripts/` across. It also writes `.nojekyll`, a `404.html` that keeps the
nav, and `scripts/daisy-data.js` (the FAQ copy Daisy's fallback needs).

```
build.mjs                 the whole build
serve.mjs                 local preview with clean URLs
src/data/wedding-data.js  ← the content
src/components/           layout, helpers, icons
src/pages/                one module per route
src/styles/site.css       design tokens and every style
src/scripts/              browser code, one file per page plus site.js
public/assets/            photos, the monogram, Daisy, the script font
server/                   Apps Script RSVP backend, Daisy Worker
scripts/                  one-off maintenance scripts
```

Each page module returns `{ route, title, desc, current, body, head?, scripts? }`
and the layout wraps it. Adding a page means writing a module and adding it to
the `PAGES` array in `build.mjs` (and to `NAV_LINKS` in
`src/components/layout.js` if it should appear in the nav).

### Notes for whoever picks this up next

- **The fixed nav measures itself.** Hardcoding its height left a 2px gap above
  the home hero when the logo grew. `site.js` measures the bar and sets both
  `body { padding-top }` and the `--nav-h` custom property, which the home
  scroll-progress bar sits against.
- **`[hidden]` is the toggle everywhere**, and it is forced with `!important`
  because the components set `display` themselves.
- **Fonts**: Playfair Display and Montserrat from Google Fonts, New Icon Script
  self-hosted (licensed `.otf`, plus a `.woff2` generated from it). The
  `@font-face` URL is relative to the stylesheet so it survives a base path.
- **Images** were compressed for the web; the garden-attire screenshots were
  converted from PNG to JPEG, which took them from 9 MB to under 2 MB.
- **d3 and topojson** load from a CDN on the Our Story page only, with subresource
  integrity. If they fail, the map simply doesn't draw.
