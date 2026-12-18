import { esc, url, asset } from "../components/util.js";

const maps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

/* Line icons lifted from the design handoff, drawn in the current text colour
   so a step can sit on any background. */
const ICONS = {
  map: '<polygon points="3,6 9,4 15,6 21,4 21,18 15,20 9,18 3,20"/><line x1="9" y1="4" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="20"/>',
  bed: '<path d="M2 19v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M2 15h20"/><path d="M5 9V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M13 9V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  stein: '<rect x="5" y="7" width="10" height="13" rx="2"/><rect x="16" y="10" width="3.5" height="6" rx="1.5"/><line x1="5" y1="11" x2="15" y2="11"/>',
  plane: '<polygon points="3,13 21,4 14,21 11,14"/>',
  parasol: '<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><line x1="12" y1="6" x2="12" y2="9"/><line x1="5.6" y1="10.6" x2="7.4" y2="12.4"/><line x1="18.4" y1="10.6" x2="16.6" y2="12.4"/>',
  towers: '<path d="M6 21V9.5a2 2 0 0 1 4 0V21"/><path d="M14 21V9.5a2 2 0 0 1 4 0V21"/><line x1="8" y1="4" x2="8" y2="7.5"/><line x1="16" y1="4" x2="16" y2="7.5"/><line x1="10" y1="14" x2="14" y2="14"/><line x1="3" y1="21" x2="21" y2="21"/>',
  waves: '<path d="M2 9c1.7 0 1.7-1.5 3.3-1.5S7 9 8.7 9s1.6-1.5 3.3-1.5S13.7 9 15.3 9s1.7-1.5 3.4-1.5S20.3 9 22 9"/><path d="M2 14c1.7 0 1.7-1.5 3.3-1.5S7 14 8.7 14s1.6-1.5 3.3-1.5 1.7 1.5 3.3 1.5 1.7-1.5 3.4-1.5S20.3 14 22 14"/><path d="M2 19c1.7 0 1.7-1.5 3.3-1.5S7 19 8.7 19s1.6-1.5 3.3-1.5 1.7 1.5 3.3 1.5 1.7-1.5 3.4-1.5S20.3 19 22 19"/>',
  cutlery: '<path d="M7 3v5a2 2 0 0 0 4 0V3"/><line x1="9" y1="3" x2="9" y2="21"/><path d="M17 21V3c-1.9 1.2-3 3.6-3 7v3h3"/>',
  cocktail: '<path d="M5 4h14l-7 8z"/><line x1="12" y1="12" x2="12" y2="20"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="15.5" y1="4" x2="17.5" y2="1.5"/>',
  house: '<polyline points="3,11 12,4 21,11"/><polyline points="5,10 5,20 19,20 19,10"/><rect x="10" y="14" width="4" height="6"/>',
  bus: '<rect x="3" y="5" width="18" height="11" rx="2.5"/><circle cx="7.5" cy="19" r="2"/><circle cx="16.5" cy="19" r="2"/>',
  note: '<circle cx="7" cy="18" r="3"/><line x1="10" y1="18" x2="10" y2="4"/><line x1="10" y1="4" x2="19" y2="6.5"/>',
  fork: '<line x1="7" y1="3" x2="7" y2="21"/><line x1="4" y1="3" x2="4" y2="9"/><line x1="10" y1="3" x2="10" y2="9"/><line x1="17" y1="3" x2="17" y2="21"/><line x1="14" y1="3" x2="20" y2="3"/>',
  slide: '<polyline points="3,6 10,6 21,18"/><path d="M3 20c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
};

const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.pin}</svg>`;

const placeholder = (text) => (text ? `<p class="wk-placeholder">${esc(text)}</p>` : "");

const extLink = (l, cls) =>
  `<a class="${cls}" href="${/^https?:/.test(l.href) ? esc(l.href) : url(l.href)}"${
    /^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ""
  }>${esc(l.text)}</a>`;

/* A sideways photo strip. `fit` adds a container query that drops the arrows
   and the swipe hint once every photo is on screen anyway. */
function strip(photos, { fit = false, label = "Photos" } = {}) {
  const figures = photos
    .map(
      (p) => `
            <figure class="wk-strip__fig">
              <img src="${asset(p.src)}" alt="${esc(p.alt)}" loading="lazy"${
                p.objectPosition ? ` style="object-position:${esc(p.objectPosition)}"` : ""
              }>
            </figure>`
    )
    .join("");
  return `
        <div class="wk-strip${fit ? " wk-strip--fit" : ""}" data-strip-wrap>
          <div class="wk-strip__track" data-strip tabindex="0" aria-label="${esc(label)}, scroll sideways for more">${figures}
          </div>
          <div class="wk-strip__fade wk-strip__ui" aria-hidden="true"></div>
          <span class="wk-strip__hint wk-strip__ui" aria-hidden="true">Swipe for more ›</span>
          <button type="button" class="wk-strip__btn wk-strip__btn--prev wk-strip__ui" data-strip-prev aria-label="Previous photo"><span aria-hidden="true">‹</span></button>
          <button type="button" class="wk-strip__btn wk-strip__btn--next wk-strip__ui" data-strip-next aria-label="Next photo"><span aria-hidden="true">›</span></button>
        </div>`;
}

function stepItem(s) {
  const body = s.body
    .map((b) => `<p>${b.lead ? `<b>${esc(b.lead)}</b>` : ""}${esc(b.text)}</p>`)
    .join("");
  return `
              <li class="wk-step">
                <span class="wk-step__icon" aria-hidden="true">${icon(s.icon)}</span>
                <div class="wk-step__body">
                  <p class="wk-step__kicker">${esc(s.kicker)}</p>
                  <h4 class="wk-step__title">${esc(s.title)}</h4>
                  ${s.place ? `<p class="wk-step__place">${esc(s.place)}</p>` : ""}
                  ${body}
                  ${s.link ? `<p class="wk-step__link">${extLink(s.link, "")}</p>` : ""}
                  ${placeholder(s.placeholder)}
                  ${s.photo ? `<img class="wk-step__photo" src="${asset(s.photo.src)}" alt="${esc(s.photo.alt)}" loading="lazy">` : ""}
                </div>
              </li>`;
}

function dayPanel(d, { forPath, forDay, label }) {
  const media = d.photos
    ? d.photos.length > 1
      ? strip(d.photos, { label })
      : `<img class="wk-day__photo" src="${asset(d.photos[0].src)}" alt="${esc(d.photos[0].alt)}" loading="lazy">`
    : "";
  return `
          <div class="wk-day"${forPath ? ` data-for-path="${forPath}"` : ""} data-for-day="${forDay}">
            <div class="wk-day__head">
              <h3 class="wk-day__title">${esc(d.title)}</h3>
              <p class="wk-day__date">${esc(d.date)}</p>
              <p class="wk-day__lede">${esc(d.lede)}</p>
            </div>
            ${media}
            ${d.note ? `<p class="wk-day__note">${esc(d.note)}</p>` : ""}
            <ol class="wk-steps">${d.steps.map(stepItem).join("")}
            </ol>
          </div>`;
}

function stayPanel(p) {
  const s = p.stay;
  const name = s.nameHref
    ? `<a href="${esc(s.nameHref)}" target="_blank" rel="noopener">${esc(s.name)}</a>`
    : esc(s.name);

  const facts = s.facts
    .map((f) => `
              <div>
                <dt>${esc(f.k)}</dt>
                <dd>${esc(f.v)}</dd>
              </div>`)
    .join("");

  const roomNotes = s.roomsNotes
    ? `
              <div class="wk-stay__rooms">
                <dt>${esc(s.roomsLabel)}</dt>
                <dd class="wk-stay__roomslead">${esc(s.roomsLead)}</dd>${s.roomsNotes
                  .map(
                    (n) => `
                <dd><b>${esc(n.lead)}</b>${esc(n.text)}${n.link ? ` ${extLink(n.link, "wk-stay__booklink")}` : ""}</dd>`
                  )
                  .join("")}
              </div>`
    : "";

  // Amanda's crew picks from the hotel's own room types, so each one gets its
  // photo, its size and who it sleeps.
  const roomTypes = s.roomTypes
    ? `
          <div class="wk-types">
            <h4 class="wk-types__title">${esc(s.roomsLabel)}</h4>
            <p class="wk-types__lead">${esc(s.roomsLead)}</p>
            <div class="wk-types__strip" data-strip-wrap>
            <ul class="wk-types__track" data-strip tabindex="0" aria-label="Room types, scroll sideways for more">${s.roomTypes
              .map(
                (t) => `
              <li class="wk-types__item${t.tag ? " wk-types__item--mine" : ""}">
                <img class="wk-types__img" src="${asset(t.photo)}" alt="${esc(t.alt)}" loading="lazy">
                <div class="wk-types__body">
                  ${t.tag ? `<p class="wk-types__tag">${esc(t.tag)}</p>` : ""}
                  <h5 class="wk-types__name">${esc(t.name)}</h5>
                  <p class="wk-types__meta">${esc(t.meta)}</p>
                  <p class="wk-types__text">${esc(t.body)}</p>
                </div>
              </li>`
              )
              .join("")}
            </ul>
              <div class="wk-types__fade" aria-hidden="true"></div>
              <span class="wk-strip__hint" aria-hidden="true">Swipe for more ›</span>
              <button type="button" class="wk-strip__btn wk-strip__btn--prev" data-strip-prev aria-label="Previous room type"><span aria-hidden="true">‹</span></button>
              <button type="button" class="wk-strip__btn wk-strip__btn--next" data-strip-next aria-label="Next room type"><span aria-hidden="true">›</span></button>
            </div>
            ${s.roomsLink ? `<p class="wk-types__more">${extLink(s.roomsLink, "wk-stay__booklink")}</p>` : ""}
          </div>`
    : "";

  const roomPicker = s.rooms
    ? `
          <div class="wk-rooms">
            <div class="wk-rooms__frame">${s.rooms
              .map(
                (r) => `
              <img class="wk-rooms__img" data-for-room="${esc(r.id)}" src="${asset(r.photo)}" alt="${esc(r.alt)}" loading="lazy"${
                  r.objectPosition ? ` style="object-position:${esc(r.objectPosition)}"` : ""
                }>`
              )
              .join("")}
              <div class="wk-rooms__switch" role="group" aria-label="Room type">${s.rooms
                .map(
                  (r) => `
                <button type="button" class="wk-rooms__btn" data-room-pick="${esc(r.id)}" aria-pressed="false">${esc(r.label)}</button>`
                )
                .join("")}
              </div>
            </div>${s.rooms
              .map(
                (r) => `
            <p class="wk-rooms__caption" data-for-room="${esc(r.id)}"><b>${esc(r.lead)}</b> ${esc(r.caption)}</p>`
              )
              .join("")}
          </div>`
    : "";

  const extras = s.extras
    ? `
          <div class="wk-extras">
            <h4 class="wk-extras__title">${esc(s.extrasTitle)}</h4>
            <ul class="wk-list">${s.extras.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>`
    : "";

  return `
      <article class="wk-stay wk-stay--${esc(p.tone)}" data-for-path="${esc(p.id)}" data-for-tab="stay">
        <div class="wk-stay__head">
          <p class="wk-stay__eyebrow">${esc(s.eyebrow)}</p>
          <h3 class="wk-stay__name">${name}</h3>
          <p class="wk-stay__where">${esc(s.where)}</p>
        </div>
        ${strip(s.photos, { fit: s.photos.length < 3, label: "Hotel photos" })}
        <div class="wk-stay__body">
          ${s.intro ? `<p class="wk-stay__intro">${esc(s.intro)}</p>` : ""}
          <dl class="wk-stay__facts">${facts}${roomNotes}
          </dl>
          ${s.note ? `<p class="wk-stay__note">${esc(s.note)}</p>` : ""}
          ${roomPicker}
          ${roomTypes}
          ${extras}
          <p><a class="btn btn--outline wk-stay__map" href="${maps(s.mapQuery)}" target="_blank" rel="noopener">Open address in Maps</a></p>
        </div>
      </article>`;
}

function pathCard(p) {
  return `
        <button type="button" class="wk-pathcard wk-pathcard--${esc(p.tone)}" data-path-pick="${esc(p.id)}" aria-pressed="false">
          <span class="wk-pathcard__media">
            <img src="${asset(p.cardPhoto)}" alt="${esc(p.cardPhotoAlt)}"${
              p.cardPhotoPosition ? ` style="object-position:${esc(p.cardPhotoPosition)}"` : ""
            }>
            <span class="wk-pathcard__badge" data-for-path="${esc(p.id)}">Your path</span>
          </span>
          <span class="wk-pathcard__text">
            <span class="wk-pathcard__who">${esc(p.who)}</span>
            <span class="wk-pathcard__title">${esc(p.cardTitle)}</span>
            <span class="wk-pathcard__meta">${esc(p.cardMeta)}</span>
            <span class="wk-pathcard__cta">${esc(p.cardCta)}</span>
          </span>
        </button>`;
}

function pathHeader(p, other) {
  return `
      <div class="wk-crew wk-crew--${esc(p.tone)}" data-for-path="${esc(p.id)}">
        <div>
          <p class="wk-crew__eyebrow">${esc(p.headEyebrow)}</p>
          <h2 class="wk-crew__title">${esc(p.headTitle)}</h2>
          <p class="wk-crew__body">${esc(p.headBody)}</p>
        </div>
        <button type="button" class="wk-crew__switch" data-path-pick="${esc(other.id)}">${esc(p.switchText)}</button>
      </div>
      <div class="wk-tabs wk-tabs--${esc(p.tone)}" data-for-path="${esc(p.id)}" role="tablist" aria-label="Your weekend">
        <button type="button" class="wk-tabs__btn" role="tab" data-tab-pick="stay" aria-selected="true">Where we're staying</button>
        <button type="button" class="wk-tabs__btn" role="tab" data-tab-pick="days" aria-selected="false">The game plan</button>
      </div>`;
}

function raftBlock(r) {
  const stats = r.stats
    .map((s) => `
            <div class="wk-stat"><p class="wk-stat__v">${esc(s.v)}</p><p class="wk-stat__k">${esc(s.k)}</p></div>`)
    .join("");
  const li = (items) => items.map((i) => `<li>${esc(i)}</li>`).join("");
  return `
        <div class="wk-raft" id="raft" data-for-day="sun">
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
              <h3 class="wk-panel__title">${esc(r.includedTitle)}</h3>
              <ul class="wk-list">${li(r.included)}</ul>
            </div>
            <div class="wk-panel wk-panel--side">
              <h3 class="wk-panel__title">${esc(r.bringTitle)}</h3>
              <ul class="wk-list">${li(r.bring)}</ul>
              <p class="wk-tracht"><b>${esc(r.trachtLead)}</b> ${esc(r.trachtRest)}</p>
            </div>
          </div>
          <p class="wk-source">${esc(r.sourcePre)}<a href="${esc(r.sourceHref)}" target="_blank" rel="noopener">${esc(r.sourceText)}</a>${esc(r.sourcePost)}</p>
        </div>`;
}

export default function weekend(W) {
  const w = W.weekend;
  const [nik, amanda] = w.paths;

  const heroActions = w.heroActions
    .map(
      (a) =>
        `<button type="button" class="hero__btn hero__btn--${a.solid ? "solid" : "ghost"}" data-go="${esc(a.target)}">${esc(a.text)}</button>`
    )
    .join("\n        ");

  const dayTabs = w.dayTabs
    .map(
      (d) => `
          <button type="button" class="wk-daytab" role="tab" data-day-pick="${esc(d.id)}" aria-selected="false">
            <span class="wk-daytab__dow">${esc(d.weekday)}</span>
            <span class="wk-daytab__date">${esc(d.date)}</span>${w.paths
              .map((p) => `
            <span class="wk-daytab__short" data-for-path="${esc(p.id)}">${esc(p.tabShorts[d.id])}</span>`)
              .join("")}
          </button>`
    )
    .join("");

  const dayPanels =
    w.paths
      .map((p) =>
        ["fri", "sat"]
          .map((id) => dayPanel(p.days[id], { forPath: p.id, forDay: id, label: `${p.who}'s ${id === "sat" ? "Saturday" : "Friday"} photos` }))
          .join("")
      )
      .join("") +
    dayPanel(w.sunday, { forPath: null, forDay: "sun", label: "Raft day photos" }).replace(
      "</ol>",
      `</ol>
            <p><button type="button" class="btn btn--forest wk-day__faqcta" data-go="raft-faq">${esc(w.sunday.faqCta)}</button></p>`
    );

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

  const onwardLinks = w.onward.links
    .map((l) => `<a class="btn btn--caps wk-onward__btn" href="${url(l.href)}">${esc(l.text)}</a>`)
    .join("\n            ");

  const body = `
<main class="wk" data-weekend data-path="" data-tab="stay" data-day="fri" data-room="team">
  <section class="wk-hero">
    <img class="wk-hero__img" src="${asset(w.heroPhoto)}" alt="${esc(w.heroAlt)}" fetchpriority="high" style="object-position:${esc(w.heroPosition)}">
    <div class="wk-hero__scrim" aria-hidden="true"></div>
    <div class="wk-hero__inner">
      <p class="wk-hero__eyebrow">${esc(w.eyebrow)}</p>
      <h1 class="wk-hero__title">${esc(w.title)}</h1>
      <p class="wk-hero__lede">${w.lede.map(esc).join("<br>")}</p>
      <div class="wk-hero__actions">
        ${heroActions}
      </div>
    </div>
  </section>

  <section class="section" id="path">
    <div class="wrap">
      <div class="wk-head">
        <p class="eyebrow">${esc(w.pathEyebrow)}</p>
        <h2>${esc(w.pathTitle)}</h2>
        <p class="wk-head__lede">${esc(w.pathLede)}</p>
      </div>
      <div class="wk-pathcards">${w.paths.map(pathCard).join("")}
      </div>
    </div>
  </section>

  <section class="section wk-plan" id="plan" data-plan>
    <div class="wrap">
      ${pathHeader(nik, amanda)}
      ${pathHeader(amanda, nik)}
      ${stayPanel(nik)}
      ${stayPanel(amanda)}

      <div class="wk-days" data-for-tab="days">
        <div class="wk-head">
          <p class="eyebrow">Your days</p>
          <h2>Pick a day</h2>
          <p class="wk-head__lede">Friday to Sunday in Munich. Tap any day to see the plan.</p>
        </div>
        <div class="wk-daytabs" role="tablist" aria-label="Days">${dayTabs}
        </div>
${raftBlock(w.raft)}
${dayPanels}
      </div>
    </div>
  </section>

  <section class="section wk-faqs-section" id="raft-faq" data-for-tab="days" data-for-day="sun">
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
      <div class="wk-onward">
        <div class="wk-onward__grid">
          <div>
            <p class="wk-onward__eyebrow">${esc(w.onward.eyebrow)}</p>
            <h2 class="wk-onward__title">${esc(w.onward.title)}</h2>
            <p class="wk-onward__lede">${esc(w.onward.lede)}</p>
            <ul class="wk-onward__ideas">${w.onward.ideas.map((i) => `
              <li>${esc(i)}</li>`).join("")}
            </ul>
            <p class="wk-onward__close">${esc(w.onward.close)}</p>
          </div>
          <div class="wk-onward__side">
            <img class="wk-onward__photo" src="${asset(w.onward.photo)}" alt="${esc(w.onward.photoAlt)}" loading="lazy">
            <div class="wk-onward__links">
            ${onwardLinks}
            </div>
          </div>
        </div>
        <p class="wk-onward__footer">${esc(w.onward.footer)}</p>
      </div>
    </div>
  </section>
</main>`;

  return {
    route: "/weekend-before/",
    title: "The weekend before · Amanda & Nik",
    desc: "Munich before the wedding: pick Nik's crew or Amanda's, see your hotel and your days, and raft down the Isar on June 13.",
    image: "assets/share-weekend.jpg",
    imageAlt: "A log raft on the Isar packed with people under red umbrellas, a brass band playing on deck",
    // No `current`: the page is deliberately absent from the nav, so no link
    // should light up while you are on it.
    body,
    scripts: ["scripts/weekend.js"]
  };
}
