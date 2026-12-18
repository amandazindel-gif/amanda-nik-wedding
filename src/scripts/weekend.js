/* The weekend-before page.

   State is four attributes on <main data-weekend>: data-path, data-tab,
   data-day and data-room. Every panel on the page carries data-for-path /
   data-for-tab / data-for-day / data-for-room, and the stylesheet hides the
   ones that don't match. So this file only ever sets attributes.

   The stylesheet only hides anything once `is-live` is on the root, which this
   file adds. With JavaScript off, nothing is hidden and the whole weekend
   reads straight down the page. */

const root = document.querySelector("[data-weekend]");
if (root) {
  root.classList.add("is-live");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const get = (k) => root.getAttribute("data-" + k) || "";
  const set = (k, v) => root.setAttribute("data-" + k, v);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  /* Keep aria in step with the attributes, so a screen reader hears the same
     state the stylesheet is showing. */
  function sync() {
    const path = get("path"), tab = get("tab"), day = get("day"), room = get("room");
    root.querySelectorAll("[data-path-pick]").forEach((b) => {
      if (b.classList.contains("wk-pathcard")) b.setAttribute("aria-pressed", String(b.dataset.pathPick === path));
    });
    root.querySelectorAll("[data-tab-pick]").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.tabPick === tab))
    );
    root.querySelectorAll("[data-day-pick]").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.dayPick === day))
    );
    root.querySelectorAll("[data-room-pick]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.roomPick === room))
    );
  }

  function pickPath(id, { scroll = true } = {}) {
    set("path", id);
    // Nik's crew all land on Friday; Amanda's mostly on Saturday.
    set("day", id === "amanda" ? "sat" : "fri");
    set("tab", "stay");
    sync();
    if (scroll) setTimeout(() => scrollTo("plan"), 40);
  }

  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-path-pick], [data-tab-pick], [data-day-pick], [data-room-pick], [data-go], [data-strip-prev], [data-strip-next]");
    if (!el || !root.contains(el)) return;

    if (el.dataset.pathPick) return pickPath(el.dataset.pathPick);
    if (el.dataset.tabPick) { set("tab", el.dataset.tabPick); return sync(); }
    if (el.dataset.dayPick) { set("day", el.dataset.dayPick); return sync(); }
    if (el.dataset.roomPick) { set("room", el.dataset.roomPick); return sync(); }

    if (el.dataset.go) {
      const to = el.dataset.go;
      // The raft lives inside Sunday, so get there before scrolling to it.
      if (to === "raft" || to === "raft-faq") {
        if (!get("path")) return scrollTo("path");
        set("day", "sun");
        set("tab", "days");
        sync();
        return setTimeout(() => scrollTo(to), 40);
      }
      return scrollTo(to);
    }

    const dir = el.hasAttribute("data-strip-next") ? 1 : -1;
    const wrap = el.closest("[data-strip-wrap]");
    const track = wrap && wrap.querySelector("[data-strip]");
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    let left = track.scrollLeft + dir * track.clientWidth * 0.8;
    if (dir > 0 && track.scrollLeft >= max - 4) left = 0;      // wrap to the start
    if (dir < 0 && track.scrollLeft <= 4) left = max;          // and to the end
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  });

  /* ?path=nik&day=sun lets us hand someone a link straight to their weekend. */
  const q = new URLSearchParams(location.search);
  const wanted = q.get("path");
  if (wanted === "nik" || wanted === "amanda") {
    pickPath(wanted, { scroll: false });
    // A link that names a day means "show me that day", not the hotel.
    const d = q.get("day");
    if (d === "fri" || d === "sat" || d === "sun") { set("day", d); set("tab", "days"); }
  }
  sync();
}
