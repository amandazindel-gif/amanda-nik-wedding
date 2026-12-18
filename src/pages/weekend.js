import { esc, url, asset } from "../components/util.js";

const maps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

/* Unresolved details from the design are kept visible on purpose, so nobody
   reads a half-finished answer as the final word. Drop the key from the data
   and the chip disappears. */
const placeholder = (text) =>
  text ? `<p class="wk-placeholder">${esc(text)}</p>` : "";

const linkRow = (links) =>
  links && links.length
    ? `<p class="wk-day__links">${links
        .map((l) => `<a href="${url(l.href)}">${esc(l.text)}</a>`)
        .join("")}</p>`
    : "";

function dayRow(d) {
  const tag = d.tag ? `<span class="wk-tag">${esc(d.tag)}</span>` : "";
  const groups = (d.groups || [])
    .map(
      (g) => `
          <p class="wk-day__group"><span class="wk-tag wk-tag--quiet">${esc(g.who)}</span>${esc(g.what)}</p>`
    )
    .join("");
  const body = d.body ? `<p class="wk-day__body">${esc(d.body)}</p>` : "";
  return `
      <li class="wk-day${d.feature ? " wk-day--feature" : ""}">
        <p class="wk-day__date"><span>${esc(d.dow)}</span><b>${esc(d.date)}</b></p>
        <div class="wk-day__main">
          <h3 class="wk-day__title">${esc(d.title)}${tag}</h3>${body}${groups}
          ${linkRow(d.links)}
        </div>
      </li>`;
}

function crewCard(c) {
  const shots = c.photos
    .map(
      (p, i) => `
          <figure class="wk-shot">
            <img src="${asset(p.src)}" alt="${esc(p.alt)}" loading="lazy">
            <figcaption>${esc(p.label)}</figcaption>
          </figure>`
    )
    .join("");
  const facts = c.facts
    .map(
      (f) => `
            <div>
              <dt>${esc(f.k)}</dt>
              <dd>${esc(f.v)}</dd>
            </div>`
    )
    .join("");
  const note = c.note ? `<p class="wk-crew__note">${esc(c.note)}</p>` : "";
  const nights = c.nights
    .map(
      (n) => `
            <li><span class="wk-night__when">${esc(n.when)}</span><span><b>${esc(n.lead)}</b> ${esc(n.rest)}</span></li>`
    )
    .join("");
  return `
      <article class="wk-crew wk-crew--${esc(c.tone)}">
        <div class="wk-crew__shots">${shots}
        </div>
        <div class="wk-crew__head">
          <p class="wk-crew__who">${esc(c.crew)}</p>
          <h3 class="wk-crew__name">${esc(c.name)}</h3>
          <p class="wk-crew__where">${esc(c.where)}</p>
        </div>
        <div class="wk-crew__body">
          <dl class="wk-crew__facts">${facts}
          </dl>${note}
          <ul class="wk-nights">${nights}
          </ul>
          <a class="btn btn--outline btn--caps wk-crew__cta" href="${maps(c.mapQuery)}" target="_blank" rel="noopener">Directions</a>
        </div>
      </article>`;
}

function raftSection(r) {
  const stats = r.stats
    .map(
      (s) => `
          <div class="wk-stat"><p class="wk-stat__v">${esc(s.v)}</p><p class="wk-stat__k">${esc(s.k)}</p></div>`
    )
    .join("");
  const steps = r.timeline
    .map(
      (t) => `
            <li class="wk-step">
              <p class="wk-step__when">${esc(t.when)}</p>
              <h4 class="wk-step__what">${esc(t.what)}</h4>
              <p class="wk-step__body">${esc(t.body)}</p>
              ${t.link ? `<p class="wk-step__link"><a href="${url(t.link.href)}" target="_blank" rel="noopener">${esc(t.link.text)}</a></p>` : ""}
              ${placeholder(t.placeholder)}
            </li>`
    )
    .join("");
  const li = (items) => items.map((i) => `<li>${esc(i)}</li>`).join("");

  return `
  <section class="section wk-raft" id="raft">
    <div class="wrap">
      <div class="wk-head wk-head--left">
        <p class="eyebrow">${esc(r.eyebrow)}</p>
        <h2>${esc(r.title)}</h2>
        <p class="wk-head__lede">${esc(r.lede)}</p>
      </div>

      <img class="wk-raft__photo" src="${asset(r.photo)}" alt="${esc(r.photoAlt)}" loading="lazy">

      <div class="wk-stats">${stats}
      </div>

      <div class="wk-raft__cols">
        <div class="wk-panel">
          <h3 class="wk-panel__title">${esc(r.timelineTitle)}</h3>
          <ol class="wk-steps">${steps}
          </ol>
        </div>
        <div class="wk-panel wk-panel--side">
          <h3 class="wk-panel__title">${esc(r.includedTitle)}</h3>
          <ul class="wk-list">${li(r.included)}</ul>
          <h3 class="wk-panel__title wk-panel__title--second">${esc(r.bringTitle)}</h3>
          <ul class="wk-list">${li(r.bring)}</ul>
          <p class="wk-tracht"><b>${esc(r.trachtLead)}</b> ${esc(r.trachtRest)}</p>
        </div>
      </div>

      <p class="wk-source">${esc(r.sourcePre)}<a href="${esc(r.sourceHref)}" target="_blank" rel="noopener">${esc(r.sourceText)}</a>${esc(r.sourcePost)}</p>
    </div>
  </section>`;
}

export default function weekend(W) {
  const w = W.weekend;

  const faqCards = w.faqs
    .map(
      (f) => `
        <article class="wk-faq">
          <h3>${esc(f.q)}</h3>
          <p>${esc(f.a)}</p>
          ${placeholder(f.placeholder)}
        </article>`
    )
    .join("");

  const closingLinks = w.closing.links
    .map((l) => `<a class="btn btn--caps wk-close__btn" href="${url(l.href)}">${esc(l.text)}</a>`)
    .join("");

  const body = `
<main>
  <section class="wk-hero">
    <img class="wk-hero__img" src="${asset(w.heroPhoto)}" alt="${esc(w.heroAlt)}" fetchpriority="high">
    <div class="wk-hero__scrim" aria-hidden="true"></div>
    <div class="wk-hero__inner">
      <p class="wk-hero__eyebrow">${esc(w.eyebrow)}</p>
      <h1 class="wk-hero__title">${esc(w.title)}</h1>
      <p class="wk-hero__lede">${esc(w.lede)}</p>
      <div class="wk-hero__actions">
        <a class="hero__btn hero__btn--solid" href="#crews">Where you're staying</a>
        <a class="hero__btn hero__btn--ghost" href="#raft">Raft day details</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="wk-head">
        <p class="eyebrow">${esc(w.weekEyebrow)}</p>
        <h2>${esc(w.weekTitle)}</h2>
        <p class="wk-head__lede">${esc(w.weekLede)}</p>
      </div>
      <ol class="wk-days">${w.days.map(dayRow).join("")}
      </ol>
    </div>
  </section>

  <section class="section" id="crews">
    <div class="wrap">
      <div class="wk-head">
        <p class="eyebrow">${esc(w.crewsEyebrow)}</p>
        <h2>${esc(w.crewsTitle)}</h2>
        <p class="wk-head__lede">${esc(w.crewsLede)}</p>
      </div>
      <div class="wk-crews">${w.crews.map(crewCard).join("")}
      </div>
      ${w.crewsPlaceholder ? `<p class="wk-placeholder wk-placeholder--wide">${esc(w.crewsPlaceholder)}</p>` : ""}
    </div>
  </section>

  ${raftSection(w.raft)}

  <section class="section">
    <div class="wrap">
      <div class="wk-head">
        <p class="eyebrow">${esc(w.faqEyebrow)}</p>
        <h2>${esc(w.faqTitle)}</h2>
      </div>
      <div class="wk-faqs">${faqCards}
      </div>
    </div>
  </section>

  <section class="section section--last">
    <div class="wrap">
      <div class="wk-close">
        <div class="wk-close__grid">
          <div>
            <p class="wk-close__eyebrow">${esc(w.closing.eyebrow)}</p>
            <h2 class="wk-close__title">${esc(w.closing.title)}</h2>
            <p class="wk-close__body">${esc(w.closing.body)}</p>
          </div>
          <div class="wk-close__links">${closingLinks}
          </div>
        </div>
        <p class="wk-close__footer">${esc(w.closing.footer)}</p>
      </div>
    </div>
  </section>
</main>`;

  return {
    route: "/weekend-before/",
    title: "The weekend before · Amanda & Nik",
    desc: "Munich before the wedding: where each crew sleeps, the bachelor party, and raft day down the Isar on June 13.",
    // No `current`: this page is deliberately absent from the nav, so no link
    // should light up while you are on it.
    body
  };
}
