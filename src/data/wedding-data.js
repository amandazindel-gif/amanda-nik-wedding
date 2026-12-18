/* =========================================================================
   AMANDA & NIK · SCHLIERSEE 2027 — SITE DATA
   Everything guests read lives in this one file. Edit here, every page updates.
   Items marked PLACEHOLDER still need confirming.

   Internal links are written as site routes ("/wear/"). The build prefixes
   them with BASE_URL, so they keep working under a project Pages path.
   ========================================================================= */

export const wedding = {
  weddingISO: "2027-06-17T15:00:00+02:00",     /* PLACEHOLDER · ceremony start */
  rsvpDeadline: "January 31, 2027",
  contactEmail: "hello@amandaandnik.com",      /* PLACEHOLDER · contact address */

  /* Google Sheet connector: paste the Apps Script Web app URL (ends in /exec). Empty = use the invitees list below. */
  sheetScriptUrl: "https://script.google.com/macros/s/AKfycbxTkjIbzqGDjIIbpVETZ7dJrapkjjKNys2h1hhmMXHRMDWX0nSaDf860MTc23gtXKHsqQ/exec",

  /* Ask Daisy proxy. Empty = the chat answers from the built-in keyword fallback only.
     See server/daisy-worker.js. Never put an API key in this file. */
  daisyEndpoint: "",

  /* Shown on the RSVP confirmation to guests who opted into the directory, so
     they have the password for the Guests page. It must match the
     DIRECTORY_PASSPHRASE script property in the Apps Script.
     Note: this ships in the site, so anyone reading the page source can find
     it. It keeps the list off search engines and away from casual visitors
     rather than making it genuinely secret. Leave empty to show no code. */
  guestListCode: "treece2027",

  /* ============================================================
     GUEST LIST — PLACEHOLDER DATA. Replace from your spreadsheet.
     One entry per invited party (household). The RSVP page looks up
     whichever name a guest types and pulls up their whole party.
       id            any unique string (row id from the sheet is fine)
       members       every invited person by full name
       plusOneName   name of a known partner, or "" if unnamed
       plusOneOpen   true = they may add a guest we don't have a name for
     Aliases/nicknames go in "also" so lookups still match.
     Only used when sheetScriptUrl is empty or unreachable.
     ============================================================ */
  invitees: [
    { id: "P001", members: ["Sample Guest", "Sample Partner"], plusOneOpen: false, also: ["Sam"] },
    { id: "P002", members: ["Example Person"], plusOneOpen: true, also: [] },
    { id: "P003", members: ["Test Family Adult One", "Test Family Adult Two"], plusOneOpen: false, also: [] }
  ],

  /* Meal choices shown per person on the RSVP */
  mealOptions: [
    { id: "beef", label: "Bavarian BBQ" },
    { id: "veg", label: "Vegetarian" },
    { id: "vegan", label: "Vegan" }
  ],

  /* Venue photography, courtesy of stoegeralm.de.
     TODO before launch: with permission, download these into public/assets and
     swap the URLs for local paths (npm run fetch-venue-photos does the download). */
  venuePhotos: [
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/400.jpg", alt: "The Stögeralm hut and meadow above the Schliersee" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/hs1.jpg", alt: "Wedding tables set up at the Stögeralm" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/gal_30.jpg", alt: "View over the valley from the alm" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/img_0100.jpg", alt: "Inside the Stögeralm hut" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/405.jpg", alt: "The alm terrace" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/hs21.jpg", alt: "A celebration at the Stögeralm" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/img_0164.jpg", alt: "Alpine meadow around the alm" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/300.jpg", alt: "The Stögeralm in summer" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/410.jpg", alt: "Mountains around the Schliersee" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/hs6.jpg", alt: "Dinner service at the alm" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/402.jpg", alt: "The alm and surrounding peaks" },
    { src: "https://www.stoegeralm.de/index_files/vlb_images1/305.jpg", alt: "Evening at the Stögeralm" }
  ],

  /* Photos of the Markus Wasmeier museum. The Schedule page shows these on the
     Wednesday tab, and venuePhotos on Thursday and Friday. */
  museumPhotos: [
    { src: "assets/explore-museum.jpg", alt: "Historic farmhouses at the Markus Wasmeier Open-Air Museum" },
    { src: "assets/museum-farmhouse.jpg", alt: "A timbered Bavarian farmhouse at the museum, red geraniums along the balcony and a carved wooden water trough out front" },
    { src: "assets/museum-chapel.jpg", alt: "A small wooden chapel with a bell tower beside the gravel path, mist hanging over the hills behind" },
    { src: "assets/museum-goats.jpg", alt: "A horned goat looking up from the pasture at the museum, the rest of the herd grazing behind" },
    { src: "assets/welcome-wirtshaus.jpg", alt: "The traditional inn at the Markus Wasmeier Open-Air Museum" },
    { src: "assets/museum-stilts.jpg", alt: "Amanda laughing as she tries a pair of wooden stilts outside the museum barn" }
  ],

  /* Photos for the Friday recovery day, shown on the Schedule page's third tab. */
  recoverPhotos: [
    { src: "assets/recover-lake-deck.jpg", alt: "A lakeside deck with blue bean bags and a swim platform over the water, mountains across the Schliersee" },
    { src: "assets/recover-jetty.jpg", alt: "Nik standing at the end of a wooden jetty looking out over the lake on a bright afternoon" },
    { src: "assets/recover-pool.jpg", alt: "The lakeside pool with red and cream parasols, loungers lined up along the water" },
    { src: "assets/recover-overlook.jpg", alt: "Amanda sitting on a wall above the lake in the sunshine, the Schliersee and the mountains behind her" },
    { src: "assets/recover-bench.jpg", alt: "Someone sitting on a bench under a chestnut tree with a drink, watching the light on the water" }
  ],

  days: [
    {
      id: "wed", weekday: "Wed", dateLabel: "16", short: "Welcome", title: "Welcome party",
      longDate: "Wednesday, June 16, 2027",
      intro: "Arrive Tuesday or Wednesday and take some time to explore. The lakes and mountains here are breathtaking. Then on Wednesday evening, we'll welcome everyone to Bavaria with a proper Bavarian party.",
      venue: {
        label: "The welcome party",
        name: "Markus Wasmeier Open-Air Museum",
        blurb: "A living museum of old Bavarian farmhouses, a brewery and an inn, one train stop from Schliersee.",
        credit: "",
        photos: "museum"
      },
      events: [
        { icon: "train", time: "5:00–5:30 PM", start: "17:00", end: "17:30", title: "Train to the museum", place: "Schliersee Bahnhof → Fischhausen-Neuhaus", blurb: "One stop on the BRB around the lake. We'll ride together.", dress: "Your welcome party outfit.", transport: "Meet on the platform at Schliersee Bahnhof. Buy a single ticket to Fischhausen-Neuhaus at the blue machine on the platform (cards and cash) or in the MVGO app before you board.", note: "It's a short, flat walk from Fischhausen-Neuhaus station to the museum.", mapsUrl: "https://www.google.com/maps/place/Schliersee,+Bahnhof/@47.7352694,11.8598473,19z/data=!4m6!3m5!1s0x479d8a518a823e0d:0xd717a7e3a91b5c24!8m2!3d47.7355007!4d11.8607954", link: { label: "Get the MVGO app", href: "https://www.mvg.de/services/mobile-services/mvgo.html" } },
        { icon: "museum", time: "5:30–6:30 PM", start: "17:30", end: "18:30", title: "Museum tour", place: "Markus Wasmeier Open-Air Museum", blurb: "A guided walk through historic Upper Bavarian farmhouses, rebuilt beam by beam in a meadow by the lake.", dress: "Comfortable shoes. The paths are gravel and grass.", transport: "A short walk from Fischhausen-Neuhaus station.", note: "Founded by Olympic ski champion Markus Wasmeier, the museum brings old farm life back to life, with a working brewery, bakery and Wirtshaus.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Markus%20Wasmeier%20Freilichtmuseum%2C%20Brunnbichl%205%2C%2083727%20Schliersee-Neuhaus%2C%20Germany" },
        { icon: "beer", time: "6:30–10:00 PM", start: "18:30", end: "22:00", title: "Welcome party", place: "Markus Wasmeier Open-Air Museum", blurb: "Finger foods, drinks, and some minglin'.", dress: "Tracht highly encouraged.", transport: "You're already there.", note: "Adults only.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Markus%20Wasmeier%20Freilichtmuseum%2C%20Brunnbichl%205%2C%2083727%20Schliersee-Neuhaus%2C%20Germany", link: { label: "What to wear", href: "/wear/" } },
        { icon: "train", time: "10:45–10:50 PM", start: "22:45", end: "22:50", title: "Last train back", place: "Fischhausen-Neuhaus → Schliersee Bahnhof", blurb: "The last train back into Schliersee. Don't miss it!", dress: "—", transport: "One stop back to Schliersee from Fischhausen-Neuhaus. Buy your return at the machine on the platform or in the MVGO app before you board.", note: "We'll walk over to the station together.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bahnhof%20Fischhausen-Neuhaus%2C%20Schliersee" }
      ]
    },
    {
      id: "thu", weekday: "Thu", dateLabel: "17", short: "Wedding", title: "The wedding day",
      longDate: "Thursday, June 17, 2027",
      intro: "Up the mountain to Stögeralm. Ceremony in the meadow, then food, mountains and dancing until the wee hours.",
      venue: {
        label: "The venue",
        name: "Stögeralm",
        blurb: "A family alm above the Schliersee: meadow, long wooden tables, a hut that has seen a lot of dancing.",
        credit: "Photos: stoegeralm.de",
        photos: "venue"
      },
      events: [
        { icon: "bus", time: "2:00 PM", start: "14:00", title: "Shuttles to the alm", place: "Meeting point: Terofal", blurb: "Meet outside the Terofal in the middle of the village, where we're staying, and we'll take you up to the venue.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Terofal%20Boutique%20Hotel%2C%20Xaver-Terofal-Platz%202%2C%2083727%20Schliersee%2C%20Germany" },
        { icon: "coffee", time: "2:30–3:00 PM", start: "14:30", end: "15:00", title: "Welcome coffee and cake", place: "Stögeralm", blurb: "A traditional Bavarian afternoon: Kaffee und Kuchen, with a view." },
        { icon: "rings", time: "3:30 PM", start: "15:30", title: "Ceremony", place: "Stögeralm", blurb: "In the meadow, at the same site as the venue." },
        { icon: "beer", time: "4:45 PM", start: "16:45", title: "Cocktails", place: "Stögeralm", blurb: "Can Nik successfully tap the barrel?" },
        { icon: "fork", time: "6:00 PM", start: "18:00", title: "Dinner", place: "Stögeralm", blurb: "Long tables, local food, and toasts." },
        { icon: "music", time: "Until 2:00 AM", start: "20:00", title: "Party and shuttles down", place: "Stögeralm → Schliersee", blurb: "Shuttles back to the village at 11:00 PM, midnight and 2:00 AM." }
      ]
    },
    {
      id: "fri", weekday: "Fri", dateLabel: "18", short: "Recover", title: "Recovery day",
      longDate: "Friday, June 18, 2027",
      intro: "A day to recover and relax. Nothing formal planned.",
      venue: {
        label: "The slow day",
        name: "Down by the lake",
        blurb: "Swim off a dock, sit in the sun, hit the spa, or do nothing at all. We'll be somewhere along the water, so come find us.",
        credit: "",
        photos: "recover"
      },
      events: []
    }
  ],

  /* lat/lng are approximate — nudge them if a pin sits slightly off */
  pins: [
    { kind: "Wedding", name: "Stögeralm", address: "Stögeralm 1, 83727 Schliersee, Germany", lat: 47.7012, lng: 11.8622, desc: "The alm above the lake. Meadow ceremony, long tables, dancing. Shuttles from the village.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=St%C3%B6geralm%201%2C%2083727%20Schliersee%2C%20Germany" },
    { kind: "Airport", name: "Munich Airport (MUC)", address: "Munich Airport, Nordallee 25, 85356 München-Flughafen, Germany", lat: 48.3537, lng: 11.7750, desc: "Where you'll land. About an hour to Schliersee by train or car.", mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Munich+Airport+(MUC)&destination=Schliersee,+Germany" },
    { kind: "Train station", name: "Schliersee station", address: "47.7355007,11.8607954", lat: 47.7355007, lng: 11.8607954, desc: "Trains from Munich arrive here. It's a few minutes' walk into the village, and the wedding shuttles leave from outside the Terofal, not the station.", mapsUrl: "https://www.google.com/maps/place/Schliersee,+Bahnhof/@47.7352694,11.8598473,19z/data=!4m6!3m5!1s0x479d8a518a823e0d:0xd717a7e3a91b5c24!8m2!3d47.7355007!4d11.8607954" },
    { kind: "Hotel", name: "Seehotel Schlierseer Hof", address: "Seehotel Schlierseer Hof, Seestraße 21, 83727 Schliersee, Germany", lat: 47.7346, lng: 11.8583, desc: "Right on the water, with a terrace made for a pre-dinner drink.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Seehotel%20Schlierseer%20Hof%2C%20Seestra%C3%9Fe%2021%2C%2083727%20Schliersee%2C%20Germany" },
    { kind: "Hotel", name: "Terofal Boutique Hotel", address: "Terofal Boutique Hotel, Xaver-Terofal-Platz 2, 83727 Schliersee, Germany", lat: 47.7371, lng: 11.8592, desc: "Where Amanda and Nik are staying, with some of the family. Small and characterful, in the middle of the village, and the wedding-day shuttles leave from outside it.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Terofal%20Boutique%20Hotel%2C%20Xaver-Terofal-Platz%202%2C%2083727%20Schliersee%2C%20Germany" },
    { kind: "To do", name: "Markus Wasmeier open-air museum", address: "Markus Wasmeier Freilichtmuseum, Brunnbichl 5, 83727 Schliersee-Neuhaus, Germany", lat: 47.7100, lng: 11.8760, desc: "Old Bavarian farmhouses rebuilt in a meadow, with a proper Wirtshaus and beer garden.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Markus%20Wasmeier%20Freilichtmuseum%2C%20Brunnbichl%205%2C%2083727%20Schliersee-Neuhaus%2C%20Germany" }
  ],

  hotels: [
    /* Room rates come from the "Rooming list" sheet, deduplicated to one row
       per room type. Prices are per room per night. Guest names are in that
       sheet too and deliberately stay out of here, since this file is public. */
    { rooms: [
        { type: "Single", details: "One bed, no balcony", perNight: "€132" },
        { type: "Single", details: "One bed, with balcony", perNight: "€146" },
        { type: "Small double", details: "Queen 160 cm bed, no balcony", perNight: "€198" },
        { type: "Double", details: "180 cm bed, no balcony", perNight: "€218" },
        { type: "Double, lake view", details: "Double bed 180 to 200 cm, balcony or terrace", perNight: "€284" },
        { type: "Triple", details: "Large room with lake view. Double bed 180 to 200 cm plus a bunk bed, coffee and tea, bathrobes. Price is for two; a third person costs extra.", perNight: "€340" },
        { type: "Family room", details: "Bedroom and living room, some separated by a door. One 180 to 200 cm bed plus a bunk bed, one bathroom, 45 m².", perNight: "€346" }
      ],
      tier: "On the lake", price: "€€", name: "Seehotel Schlierseer Hof", address: "Seehotel Schlierseer Hof, Seestraße 21, 83727 Schliersee, Germany", lat: 47.7346, lng: 11.8583, photo: "assets/hotel-seehotel.jpg", photoAlt: "The Seehotel Schlierseer Hof on the lakeshore, with parasols and a jetty on the water", gallery: [{ src: "assets/hotel-seehotel-room.jpg", alt: "Sun pouring through an open balcony door onto wicker chairs, the lake and pool below" }, { src: "assets/hotel-seehotel-pool.jpg", alt: "The lakeside pool with red parasols, mountains across the water" }, { src: "assets/hotel-seehotel-dock.jpg", alt: "A lounge deck with beanbags and net hammocks over the lake" }], desc: "The classic lakeside stay. Rooms with a water view, a spa, and a terrace you won't want to leave. It's the largest property, and where the bulk of attendees will be staying.", distance: "5 min walk to the village · 3 to 5 min drive to the alm", availableDates: "June 16–18", availableNote: "Nights before or after can be requested.", paymentNote: "80% of the total is due before the cancellation deadline, which is 28 days before you arrive.", breakfast: true, bookEmail: "info@schlierseerhof.de", bookPhone: "+49 (0) 8026 92 92 00", websiteUrl: "https://www.schlierseerhof.de/", bookingUrl: "https://www.google.com/search?q=Seehotel+Schlierseer+Hof", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Seehotel%20Schlierseer%20Hof%2C%20Seestra%C3%9Fe%2021%2C%2083727%20Schliersee%2C%20Germany" },
    /* Not offered to guests: this is where Amanda, Nik and some of the family
       are staying. listed:false keeps it off the Stay page while leaving its
       photos, rates and map pin intact. */
    { listed: false, rooms: [
        { type: "Standard", details: "Double, one bed, no balcony", perNight: "€206" },
        { type: "Standard +", details: "Double, one bed, balcony, side lake view", perNight: "€226" },
        { type: "Superior", details: "Double, one bed, some with a balcony", perNight: "€256" },
        { type: "DeLuxe", details: "Double, one bed, balcony, lake view", perNight: "€296" },
        { type: "Wellness", details: "Double, one bed, sauna, balcony, lake view", perNight: "€326" }
      ],
      tier: "Village", price: "€€€", name: "Terofal Boutique Hotel", address: "Terofal Boutique Hotel, Xaver-Terofal-Platz 2, 83727 Schliersee, Germany", lat: 47.7371, lng: 11.8592, photo: "assets/hotel-terofal.jpg", photoAlt: "The painted Terofal building in Schliersee village beside the maypole and its beer garden", gallery: [{ src: "assets/hotel-terofal-room.jpg", alt: "A Terofal room through open windows, pine panelling and an orange velvet throw" }, { src: "assets/hotel-terofal-view.jpg", alt: "The view from a Terofal balcony: the maypole, the yellow church and the lake" }, { src: "assets/hotel-terofal-breakfast.jpg", alt: "Terofal breakfast: fruit, ham, brown bread, a heart-topped cappuccino and a glass of sekt" }, { src: "assets/hotel-terofal-pretzel.jpg", alt: "Nik peering through a pretzel at breakfast in the Terofal dining room" }], desc: "Small, warm and very Bavarian, above a beer garden next to the Maibaum in the middle of the village.", distance: "In the village · 3 to 5 min drive to the alm", availableDates: "June 16–19", availableNote: "Nights before or after can be requested.", breakfast: true, bookEmail: "info@terofal-schliersee.de", bookPhone: "+49 8026 92921-0", websiteUrl: "https://www.terofal-schliersee.de/", bookingUrl: "https://www.google.com/search?q=Terofal+Schliersee", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Terofal%20Boutique%20Hotel%2C%20Xaver-Terofal-Platz%202%2C%2083727%20Schliersee%2C%20Germany" },
    { tier: "Apartments on the lake", price: "€", name: "Der Johanneshof", address: "Der Johanneshof, 83727 Schliersee, Germany", photo: "assets/hotel-johanneshof.jpg", photoAlt: "The Johanneshof from above: a white and timber Bavarian house with an orange roof and a wide sun terrace", desc: "Five self-catering apartments right on the water, a few steps from the middle of the village. Each sleeps four, and one of them takes six across three bedrooms, so it suits a family or two couples sharing. Booked direct with the owner, no booking fee.", distance: "On the lake · a few minutes' walk to the village", breakfast: true, minNights: 3,  bookingLabel: "Book direct", bookingUrl: "https://stayfritz.com/der-johanneshof", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Der%20Johanneshof%2C%2083727%20Schliersee%2C%20Germany" },
    { tier: "Village hotel", price: "€", name: "Das Maximilian", address: "Das Maximilian, Carl-Schwarz-Straße 17, 83727 Schliersee, Germany", photo: "assets/hotel-maximilian.jpg", photoAlt: "The dark timber chalet of the Landhotel Maximilian above a lawn with sun loungers and green parasols, wooded hills behind", desc: "A nineteen-room hotel in the heart of the village, 350 metres from the lake. Mostly doubles, with a handful of suites that accommodate three or four guests. Booked direct with the owner, no booking fee.", distance: "In the village · 350 m to the lake", breakfast: true, minNights: 3,  bookingLabel: "Book direct", bookingUrl: "https://stayfritz.com/hotel-das-maximilian-schliersee", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Carl-Schwarz-Stra%C3%9Fe%2017%2C%2083727%20Schliersee%2C%20Germany" },
    { tier: "Apartments", price: "€€", name: "Vrbo & Airbnb around the lake", photo: "assets/hotel-apartments.jpg", photoAlt: "A restored Bavarian farmhouse holiday let with green shutters and a carved wooden balcony", desc: "Good for families and groups: kitchens, balconies, and space to sprawl. Filter for step-free access if you need it. Keep in mind the hotels above all include an elaborate breakfast, and these won't.", distance: "Walkable if you stay in Schliersee", bookingLabel: "Search Vrbo", bookingUrl: "https://www.vrbo.com/search?q=Schliersee&destination=Schliersee%2C+Bavaria%2C+Germany&regionId=4438&latLong=47.734966%2C11.862529&adults=2&sort=RECOMMENDED", altBookingLabel: "Search Airbnb", altBookingUrl: "https://www.airbnb.com/s/Schliersee--Germany/homes" }
  ],

  /* Eat & drink — its own section on the Explore page */
  food: [
    { kind: "Village · Bavarian", name: "Ratskeller", photo: "assets/food-ratskeller-garden.jpg", photoAlt: "The Augustiner Ratskeller beer garden under blue parasols, a waiter in Lederhosen carrying glasses", gallery: [{ src: "assets/food-ratskeller-gate.jpg", alt: "The Augustiner Ratskeller Biergarten gate with a gingerbread heart, steps up from the square" }, { src: "assets/explore-biergarten.jpg", alt: "Beer-garden benches with blue parasols and geraniums in Schliersee village" }], desc: "Traditional Bavarian cooking in the middle of the village. Our pick for a nice lunch outside, or a nice sit-down dinner inside.", url: "https://www.ratskeller-schliersee.de/", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ratskeller%20Schliersee" },
    { kind: "Lakeside · Beer garden", name: "Hofhaus am See", photo: "assets/food-hofhaus.jpg", photoAlt: "The Hofhaus am See terrace with parasols and flowering chestnut trees, the lake and mountains behind", desc: "A lovely restaurant right on the water serving traditional Bavarian food, with a patio and indoor seating.", url: "http://www.hofhaus-am-see.de/", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hofhaus%20am%20See%20Schliersee" },
    { kind: "Up the mountain · Bavarian", name: "Schliersbergalm", photo: "assets/explore-schliersberg-beer.jpg", photoAlt: "Amanda taking a swig of beer at the Schliersbergalm, the lake far below", gallery: [{ src: "assets/explore-schliersberg-pool.jpg", alt: "The Schliersbergalm pool on the meadow above the lake" }], desc: "A hotel sitting above the village with lunch and a biergarten to enjoy the views.", url: "http://www.schliersbergalm.com/", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Schliersbergalm%2C%20Schliersee" },
    { kind: "Village · Italian", name: "Aqua Ristorante", photo: "assets/food-aqua-pizza.jpg", photoAlt: "A margherita with fresh basil and an Aperol spritz on an outdoor table at Aqua Ristorante", desc: "A Neapolitan-run Italian near the station. Fish, pasta and very good pizza. Closed Tuesdays and Wednesdays.", url: "https://www.aquaristorante.de/", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Aqua%20Ristorante%2C%20Bahnhofstra%C3%9Fe%202%2C%2083727%20Schliersee" },
    { kind: "Lakeside · Café", name: "Café Milchhäusl", photo: "assets/explore-cafe-cake.jpg", photoAlt: "Cappuccino, marble cake and a berry tart on a sunny café table", desc: "On the water by the Kurpark, three minutes from the station. Kaiserschmarrn, strudel, Weißwurst breakfast, and rowboats and SUPs to rent.", url: "https://www.milchhaeusl-schliersee.de/", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Milchh%C3%A4usl%2C%20Kurweg%204%2C%2083727%20Schliersee" },
    { kind: "Day trip · Café", name: "Café Winklstüberl", photo: "assets/food-winkl-cake.jpg", photoAlt: "Coffee in floral Winklstüberl china next to a thick slice of nut braid", gallery: [{ src: "assets/food-winkl-terrace.jpg", alt: "The busy geranium-lined terrace of Café Winklstüberl under its old timber farmhouse" }], desc: "A short drive into the Leitzach valley for enormous slices of cake on a terrace full of geraniums. Worth the detour.", url: "https://www.winklstueberl.de/", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Winklst%C3%BCberl%2C%20Fischbachau" }
  ],

  explore: [
    { kind: "Lake", name: "Schliersee lakefront", photo: "assets/explore-lakefront.jpg", photoAlt: "Sunbathers and a moored sailboat on the grassy Schliersee lido, mountains across the water", gallery: [{ src: "assets/explore-lake-shore.jpg", alt: "The pebble shore of the Schliersee under big clouds, mountains reflected in the water" }, { src: "assets/explore-lake-bench.jpg", alt: "A bench under a linden tree looking over a flower-hung fence to the lake" }], desc: "Swim, rent a paddle board, row the boat, ride the e-bike, or just take a walk around the lake.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Schliersee+See" },
    { kind: "View", name: "Schliersbergalm cable car", address: "Schliersbergalm Bahn, Dekan-Maier-Weg 10, 83727 Schliersee, Germany", lat: 47.7333, lng: 11.8686, photo: "assets/explore-cable-car.jpg", photoAlt: "A Schliersbergbahn gondola above green slopes with the lake and peaks beyond", gallery: [{ src: "assets/explore-schliersberg-pool.jpg", alt: "The Schliersbergalm pool on the meadow with the whole lake and Wörth island below" }, { src: "assets/explore-schliersberg-amanda.jpg", alt: "Amanda grinning with an Ayinger beer, the lake far below" }, { src: "assets/explore-schliersberg-beer.jpg", alt: "Amanda taking a swig of beer on the wall at the Schliersbergalm" }, { src: "assets/explore-schliersberg-gondola.jpg", alt: "A retired gondola cabin by the summer toboggan track, a gondola gliding over the lake" }], desc: "Take the cable car up, enjoy lunch and a beer, and then take the alpine slide down.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Schliersbergalm%20Bahn%2C%20Dekan-Maier-Weg%2010%2C%2083727%20Schliersee%2C%20Germany" },
    { kind: "Spa", name: "Vitalwelt / monte mare", photo: "assets/explore-spa.jpg", photoAlt: "The Vitalwelt spa in Schliersee from above, outdoor pool and sun terraces beside the village", desc: "Pools and saunas. The right answer to a wedding hangover.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=monte+mare+Schliersee" },
    { kind: "Stroll", name: "The bench above the church", photo: "assets/explore-village-bench.jpg", photoAlt: "A wooden bench under a chestnut tree looking down on Schliersee's yellow church and the lake", gallery: [{ src: "assets/explore-church.jpg", alt: "The yellow St. Sixtus church tower with a winding path and mountains behind" }], desc: "A five minute walk uphill from the village to get this view.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pfarrkirche+St.+Sixtus+Schliersee" },
    { kind: "Day trip", name: "Tegernsee & Bräustüberl", photo: "assets/explore-tegernsee.jpg", photoAlt: "Boats moored along the flower-lined promenade at Rottach-Egern on the Tegernsee", desc: "Twenty minutes away, featuring a monastery beer hall and a lake to walk around. Known as the boujee spot of the area.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Br%C3%A4ust%C3%BCberl+Tegernsee" },
    { kind: "Hike", name: "Wallbergbahn & Brecherspitz", photo: "assets/explore-wallberg.jpg", photoAlt: "The Wallberg cable-car top station and chapel on a green alpine ridge with peaks beyond", desc: "Cable car for the easy version, Brecherspitz ridge hike for the adventurous. Incredible views of the area, and much higher than the Schliersbergalm cable car.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Wallbergbahn" },
    { kind: "Ride", name: "Alpenroller alpine coaster", photo: "assets/explore-alpenroller.jpg", photoAlt: "Alpine coaster carts lined up at the Schliersbergalm above the lake, giant chess board beside them", gallery: [{ src: "assets/explore-schliersberg-gondola.jpg", alt: "The green toboggan track snaking down the meadow toward the lake" }], desc: "Alpine slides that take you back down to the neighborhood, then a short walk back into town. Fun with great views!", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Schliersbergalm+Alpenroller" },
    { kind: "Day trip", name: "Eibsee & Garmisch", photo: "assets/explore-garmisch-kiss.jpg", photoAlt: "Amanda and Nik kissing on a mountain lookout high above Garmisch-Partenkirchen", gallery: [{ src: "assets/explore-eibsee.jpg", alt: "Amanda and Nik on the turquoise shore of the Eibsee under the Zugspitze" }, { src: "assets/explore-garmisch-terrace.jpg", alt: "A sunny mountain-restaurant terrace with red tables facing the Wetterstein range" }, { src: "assets/explore-garmisch-hut.jpg", alt: "A Bavarian flag flying over a hut terrace, forest and Karwendel peaks beyond" }], desc: "About 90 minutes west. The impossibly turquoise Eibsee under the Zugspitze, then a cable car above Garmisch for lunch with a view.", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Eibsee" }
  ],

  /* GUEST DIRECTORY
     Normally leave this empty. The Guests page fetches the real directory from
     the RSVP sheet at runtime (sheetScriptUrl + "?directory=1"), so contact
     details stay in the spreadsheet and never get committed to this repo.
     Anything listed here is rendered as a seed and replaced once that fetch
     lands; it is only useful for a guest who can't use the RSVP form.
     { name: "Jane Doe", phone: "+1 303 555 0134", email: "jane@example.com" } */
  guests: [],

  /* Shown at the top of the Guests page, above the directory. Unlike the
     directory this is not behind the password, so a guest who hasn't got it
     can still reach you. Remove an entry to drop it from the page. */
  hosts: [
    { name: "Amanda", phone: "+1 630 303 4619", email: "amandazindel@gmail.com" },
    { name: "Nik", phone: "+1 303 902 7259", email: "niktreece@yahoo.com" }
  ],

  faqs: [
    { cat: "Logistics", q: "Is my passport OK?", a: "It needs to be valid for at least three months after you leave the EU, and issued within the last ten years. Check early!" },
    { cat: "Logistics", q: "Cash or card?", a: "Many places will accept credit cards, but there are still some restaurants, cafés, etc. that prefer cash. Bring a couple of hundred euros, or take some out at the ATM in town." },
    { cat: "Logistics", q: "Do I need to tip?", a: "Service is included. Rounding up, or about 5–10% for a nice meal, is normal and appreciated." },
    { cat: "Attire", q: "What is the attire for the wedding?", a: "", link: { pre: "See ", text: "what to wear", href: "/wear/", post: " for details and inspo." } },
    { cat: "Attire", q: "Do I really need Tracht for Wednesday?", a: "No, but it's highly encouraged. It's genuinely fun and a great way to experience the local culture. We'll share links to shops, plus an option to rent." },
    { cat: "Attire", q: "What's the weather like in June?", a: "Beautiful and moody. Days around 22°C / 72°F, evenings on the mountain closer to 10°C / 50°F, and the odd afternoon thunderstorm. Bring layers!" },
    { cat: "Wedding events", q: "What if it rains?", a: "Only the ceremony spot changes. We'll move it under the awnings and umbrellas at the venue." },
    { cat: "Wedding events", q: "Can I bring my kids?", a: "Sorry, we're keeping this one adults only for both nights! We know that's a big ask when you're traveling so far, so tell us if you need help finding a local sitter. Some guests are bringing their kids along with a family member or sitter to watch them during the wedding events." },
    { cat: "Logistics", q: "How accessible is the alm?", a: "There's vehicle access to the top and a step-free route to the ceremony seating, dinner and dancing, plus an accessible toilet. Tell us if you require any specific support." },
    { cat: "Odds & ends", q: "Does Daisy get to come?", a: "She lobbied hard, but no. She'll be holding down the couch at home until we're back." },
    { cat: "Odds & ends", q: "Any gifts?", a: "There's no registry for a reason. We're already asking a lot for you to be here, so we don't want anything but your presence." },
    { cat: "Odds & ends", q: "More questions?", a: "Just text Nik or Amanda if you have any questions! We're trying to fill our website with as much detail as possible to make logistics as seamless as possible." }
  ],

  /* ---------- Home page chapters ---------- */
  chapters: [
    { when: "Anytime before Wednesday, June 16", title: "You land in Munich", body: "Arrive whenever your flights allow. Nothing is scheduled until Wednesday night, but we would recommend guests arrive in Schliersee on Tuesday or Wednesday morning to explore the town. It's about an hour from Munich to Schliersee by train or car.", where: "MUC → Schliersee", href: "/travel/", cta: "Plan the journey", photo: "assets/munich-marienplatz.jpg", photoAlt: "Munich's Marienplatz at dusk, the New Town Hall spire and the Frauenkirche towers above the rooftops" },
    { when: "Tuesday, June 15 – Wednesday, June 16", title: "Explore Schliersee", body: "Take some time to enjoy the beautiful village of Schliersee. There is so much to do and explore on the lake, in the mountains, or just walking around town.", where: "Schliersee", href: "/explore/", cta: "Explore Schliersee", photo: "assets/schliersee-village-lake.jpg", photoAlt: "Schliersee village and its lake at golden hour, church spire below a meadow and the surrounding peaks" },
    { when: "Wednesday, June 16", title: "The welcome party", body: "To kick off the wedding, we wanted to get everyone together for a casual, but very Bavarian, welcome party. What better setting than a traditional Bavarian village? We want to immerse everyone into the culture, so traditional tracht, dirndl and lederhosen, are strongly encouraged.", where: "Markus Wasmeier Freilichtmuseum Schliersee", href: "/schedule/", cta: "Welcome party details", photo: "assets/welcome-wirtshaus.jpg", photoAlt: "Rows of weathered wooden beer tables on the grass outside the Wirtshaus zum Woferlhof, a timbered Bavarian farmhouse inn" },
    { when: "Thursday, June 17", title: "Up to the alm", body: "Shuttles will take guests from town up to the wedding ceremony and reception venue. The ceremony will be held in the meadow, so bring comfortable shoes, but make sure you also wear your party pants because we have the venue until 2am.", where: "Stögeralm", href: "/schedule/", cta: "The wedding day", photo: "assets/stoegeralm-ceremony-terrace.jpg", photoAlt: "Ceremony set-up at the Stögeralm: wooden benches, a floral arch and the Schliersee below" },
    { when: "Friday, June 18", title: "The slow day", body: "No need to check out and get out of town after a long night. Sleep in and take the day in town at your own pace. Ride the cable car, take a swim, or hit the spa, whatever you haven't gotten to yet. There are plenty of spots around the lake where we can congregate and pick up where we left off. :)", where: "Schliersee & the lake", href: "/explore/", cta: "Things to do", photo: "assets/hotel-seehotel-dock.jpg", photoAlt: "A lakeside deck at the Seehotel with bean bags, a hammock net over the water and a swim ladder, mountains beyond", filter: "brightness(1.18) contrast(1.04) saturate(1.08)" },
    { when: "Saturday, June 19", title: "Home, or onwards", body: "There are trains back to Munich all morning. Or don't? In Germany, Tegernsee, Spitzingsee and Neuschwanstein Castle are all within reach. Across the border in Austria, Salzburg and Innsbruck are an easy trip away. You came a long way, so enjoy your time as much as you can!", where: "Wherever your heart desires", href: "/explore/", cta: "Extend the trip", photo: "assets/bavaria-valley-train.jpg", photoAlt: "A train winding through a green Bavarian valley below the Alps" }
  ],

  /* ---------- Our Story ---------- */
  storyPhotos: [
    { src: "assets/us-oktoberfest.jpg", alt: "Amanda in a dirndl and Nik in lederhosen at the Oktoberfest gates in Munich", place: "Munich", country: "Germany" },
    { src: "assets/us-capetown.jpg", alt: "Arms out on a rock high above Cape Town at sunset", place: "Lion's Head", country: "South Africa" },
    { src: "assets/us-botswana.jpg", alt: "Amanda and Nik in the delta with an elephant grazing behind them", place: "Okavango Delta", country: "Botswana" },
    { src: "assets/us-greece-beach.jpg", alt: "Clinking spritzes on sun loungers at a Greek beach", place: "Milos", country: "Greece" },
    { src: "assets/us-sunrise.jpg", alt: "A summit selfie at sunrise above the clouds", place: "Boquete", country: "Panama" },
    { src: "assets/us-helicopter.jpg", alt: "Grinning in a helicopter over the falls", place: "Victoria Falls", country: "Zimbabwe" },
    { src: "assets/us-acropolis.jpg", alt: "Amanda and Nik in front of the Parthenon in Athens", place: "Athens", country: "Greece" },
    { src: "assets/us-lobster.jpg", alt: "Holding up lobsters on a boat at sunset", place: "Halifax", country: "Nova Scotia" },
    { src: "assets/us-south-africa.jpg", alt: "Amanda and Nik in matching blue shweshwe outfits in a garden", place: "Pretoria", country: "South Africa", objectPosition: "50% 68%", scale: 1.4, transformOrigin: "52% 58%" }
  ],

  /* Countries on the Our Story map. Names must match world-atlas@2
     countries-110m `properties.name`; a few appear more than once because the
     atlas and everyday usage disagree on the spelling.

     56 unique countries between the two of them, of which 10 were visited
     together (countriesTogether below) and the rest by one or the other. */
  countriesVisited: ["United States of America", "Canada", "Mexico", "Costa Rica", "Guatemala", "Panama", "Brazil", "Bahamas", "Morocco", "South Africa", "Botswana", "Zimbabwe", "Mauritius", "Austria", "Italy", "Spain", "France", "United Kingdom", "Ireland", "Portugal", "Belgium", "Greece", "Croatia", "New Zealand", "China", "Vietnam", "Thailand", "Japan", "India", "Zambia", "Czechia", "Czech Rep.", "Czech Republic", "Hungary", "Iceland", "Netherlands", "Slovakia", "Switzerland", "Puerto Rico", "Ghana", "Nicaragua", "Belize", "United Arab Emirates", "South Korea", "Korea", "Myanmar", "Turkey", "Türkiye", "Sweden", "Honduras", "North Macedonia", "Macedonia", "Ukraine", "Aruba", "Hong Kong", "Sint Maarten", "Gibraltar", "Turks and Caicos", "Vatican City", "Singapore"],

  /* Spellings the atlas and everyday usage disagree on. Grouped so the map key
     doesn't count one country twice. */
  countryAliases: [
    ["Czechia", "Czech Rep.", "Czech Republic"],
    ["South Korea", "Korea"],
    ["Turkey", "Türkiye"],
    ["North Macedonia", "Macedonia"]
  ],

  /* The ones they travelled together, drawn in the darker green. Puerto Rico
     is counted separately from the US here, the way the flag apps count it. */
  countriesTogether: ["Canada", "United States of America", "United Kingdom", "Greece", "Germany", "South Africa", "Botswana", "Zambia", "Zimbabwe", "Puerto Rico", "Panama"],

  /* Island states too small for the 1:110m geometry, drawn as dots. */
  mapIslands: [
    { name: "Mauritius", lonLat: [57.55, -20.35] },
    { name: "Bahamas", lonLat: [-77.4, 24.5] },
    { name: "Azores", lonLat: [-28.0, 38.5] },
    { name: "Gibraltar", lonLat: [-5.35, 36.14] },
    { name: "Turks and Caicos", lonLat: [-71.8, 21.7] },
    { name: "Puerto Rico", lonLat: [-66.4, 18.2] },
    { name: "Vatican City", lonLat: [12.45, 41.9] },
    { name: "Singapore", lonLat: [103.82, 1.35] },
    { name: "Aruba", lonLat: [-69.97, 12.52] },
    { name: "Hong Kong", lonLat: [114.17, 22.32] },
    { name: "Sint Maarten", lonLat: [-63.05, 18.04] }
  ],

  /* ---------- What to wear ---------- */
  dressCodes: [
    {
      id: "tracht",
      eyebrow: "Wednesday · Welcome party",
      title: "Tracht strongly encouraged",
      intro: "Tracht is traditional Bavarian dress: the dirndl and the lederhosen. People here wear it for festivals, weddings and big nights out. It is normal, not a costume. We'd love the whole room in it for the welcome party. It's the most Bavarian way to kick off the week!",
      theme: "sage",
      photos: [
        { src: "assets/wear-tracht-barrels.jpg", alt: "Amanda in a sage dirndl and Nik in a green vest and lederhosen in front of the Hofbräu beer wagon at Oktoberfest", objectPosition: "50% 92%" },
        { src: "assets/wear-tracht-spin.jpg", alt: "Amanda twirling with Nik under the Paulaner tower at Oktoberfest", objectPosition: "50% 85%" },
        { src: "assets/wear-tracht-beer.jpg", alt: "Amanda and Nik drinking from beer steins in an Oktoberfest tent", objectPosition: "50% 40%" }
      ],
      dos: ["Dirndls with a blouse", "Lederhosen (vest not required)"],
      donts: ["A cheap costume off Amazon. If you'd rather not buy one when you arrive, you can rent for 50–60 euros. These will be delivered to the hotel."],
      /* PLACEHOLDER · shop and rental links to come. Until then the card shows
         linksNote instead of buttons. */
      links: [],
      linksNote: "More info coming soon!"
    },
    {
      id: "alpine",
      eyebrow: "Thursday · Wedding day",
      title: "Alpine cocktail",
      theme: "blush",
      photos: [
        { src: "assets/wear-garden-formal.jpg", alt: "A couple dressed for a garden wedding at night: an off-shoulder floral midi dress with strappy sandals, and a light linen suit with an open collar and no tie", objectPosition: "50% 30%" },
        { src: "assets/wear-garden-party.jpg", alt: "Guests at a backyard garden party in floral midi dresses and light suits", objectPosition: "50% 70%" },
        { src: "assets/wear-garden-couple.jpg", alt: "A couple in a pale blue satin midi dress and a linen jacket with white trousers in a formal garden", objectPosition: "50% 50%" },
        { src: "assets/wear-garden-tent.jpg", alt: "Wedding guests on a lawn by a white tent in long pink and coral dresses and blue suits", objectPosition: "50% 60%" },
        { src: "assets/wear-garden-pastels.jpg", alt: "Five guests in long pastel dresses in sage, light blue, mint floral, pistachio and pink lace in a garden", objectPosition: "50% 75%" }
      ],
      dos: ["Midi and long dresses, any colors or patterns", "Summer or linen suits (jackets and ties not required)", "A light jacket or wrap for the evening", "Bring flats and/or strongly consider block heels"],
      donts: ["Black tie", "Stilettos. There's grass and gravel."],
      links: [{ label: "Pinterest board", href: "https://www.pinterest.com/amandaz1216/wedding-attire/" }]
    },
    {
      id: "lake",
      eyebrow: "Friday · Chill day",
      title: "Lake casual",
      theme: "paper",
      photos: [{ src: "assets/explore-lakefront.jpg", alt: "The Schliersee lakefront on a summer day", objectPosition: "50% 50%" }],
      dos: ["Shorts and a swimsuit", "Athleisure or comfy layers", "Gym shoes for walking/hiking", "A fleece and a rain layer"],
      donts: [],
      links: []
    }
  ],

  /* Left column reads down to "A fun fact or a bad joke", right to "Party pants". */
  packList: [
    "Shoes: flats, block heels, hiking/walking shoes",
    "A jacket or shawl for evenings (10°C / 50°F is normal)",
    "Light rain layer, just in case",
    "Sunscreen and sunglasses",
    "Swimsuit for the lake or the spa",
    "Some euros in cash",
    "Your passport (valid 3+ months past your return)",
    "A plug adapter (Europlug, type C/F)",
    "A fun fact or a bad joke",
    "Party pants"
  ],

  /* ---------- Ask Daisy ---------- */
  /* The Munich weekend before the wedding. Its own page at /weekend-before/,
     deliberately kept out of the nav: the link is handed out directly.

     The page asks you to pick a path first, then shows only that crew's hotel
     and days. Sunday is shared, so the raft blocks live outside `paths`. */
  weekend: {
    eyebrow: "The weekend before · June 11 to 14, 2027 · Munich",
    title: "Prost, Munich!",
    lede: ["Consider this the pre-game, Bavarian style.", "We'll float into wedding week from there ;)"],
    heroPhoto: "assets/munich-marienplatz.jpg",
    heroAlt: "Munich at sunset from above: the Frauenkirche towers and the New Town Hall over Marienplatz",
    heroPosition: "60% 40%",
    heroActions: [
      { text: "Pick your path", target: "path", solid: true },
      { text: "Raft day details", target: "raft" }
    ],

    pathEyebrow: "Pick your path",
    pathTitle: "Whose crew are you joining?",
    pathLede: "Tap one to see your hotel and your weekend, day by day. Everyone meets up for the raft on Sunday.",

    dayTabs: [
      { id: "fri", weekday: "Fri", date: "11" },
      { id: "sat", weekday: "Sat", date: "12" },
      { id: "sun", weekday: "Sun", date: "13" }
    ],

    paths: [
      {
        id: "nik",
        tone: "forest",
        who: "Nik",
        cardTitle: "Nik's Bachelor Party",
        cardMeta: "Schwabinger Wahrheit · fly in Friday, June 11",
        cardCta: "See Nik's weekend",
        cardPhoto: "assets/path-nik-pretzel.jpg",
        cardPhotoAlt: "Young Nik in a blue shirt, holding a giant pretzel and a glass of orange juice",
        cardPhotoPosition: "50% 45%",
        headEyebrow: "Nik's crew",
        headTitle: "Nik's Bachelor Party",
        headBody: "Munich has been brewing beer and throwing epic parties for centuries. We've got some catching up to do.",
        switchText: "Switch to Amanda's path",
        tabShorts: { fri: "Arrive", sat: "Bachelor", sun: "Raft" },
        stay: {
          eyebrow: "Where we're staying",
          name: "Schwabinger Wahrheit",
          nameHref: "https://www.geisel-privathotels.de/en/schwabinger-wahrheit",
          where: "by Geisel · Hohenzollernstraße 5 · Schwabing",
          photos: [
            { src: "assets/weekend-schwabinger-courtyard.jpg", alt: "The hotel's bright courtyard, with a sun deck, red deck chairs and the jacuzzi terrace" },
            { src: "assets/weekend-schwabinger-bar.jpg", alt: "The lobby bar, a long glowing counter under wooden ceiling slats with the hotel's red logo on the wall" },
            { src: "assets/weekend-schwabinger-restaurant.jpg", alt: "The restaurant, with wooden tables, a carved log bench and a big painted mural" },
            { src: "assets/weekend-schwabinger-jacuzzi.jpg", alt: "Two guests relaxing in the courtyard jacuzzi on a sunny wooden terrace", objectPosition: "60% 50%" },
            { src: "assets/weekend-schwabinger-sauna.jpg", alt: "A light wood sauna with a big window looking out onto the courtyard trees" }
          ],
          intro: "A modern, family-run hotel in the heart of Schwabing, one of Munich's liveliest neighborhoods. The English Garden is about a five-minute walk away. Also a courtyard jacuzzi and sauna to sweat out our demons.",
          facts: [
            { k: "Check in", v: "Friday, June 11" },
            { k: "Check out", v: "Monday, June 14" }
          ],
          roomsLabel: "Room types",
          roomsLead: "Let Nik know which one you're doing.",
          roomsNotes: [
            { lead: "Team rooms", text: " are for the solo travelers, and anyone whose spouse is staying with Amanda's crew. They're already booked at €55 per bed, per night. Just pay Nik back." },
            { lead: "Private rooms", text: " are for couples, or anyone who'd rather skip what's sure to be incredible pillow talk (nerd). You will need to book directly. These aren't booked and there's no room block, so prices and availability change (last quote was starting at €150 a night). There's free cancellation up to 7 days before, so you might as well lock it in.", link: { text: "Book a private room", href: "https://www.geisel-privathotels.de/en/schwabinger-wahrheit" } }
          ],
          rooms: [
            {
              id: "team", label: "Team room",
              photo: "assets/weekend-schwabinger-dorm.jpg",
              alt: "A team room at Schwabinger Wahrheit with single beds tucked into their own wooden nooks, each with a light and drawers",
              lead: "Team room.",
              caption: "Back to our hostel roots, but we've graduated. Six beds per room, each in its own nook, two bathrooms, and a whole lot more comfortable than some of the places we've crashed together."
            },
            {
              id: "private", label: "Private room",
              photo: "assets/weekend-schwabinger-private.jpg",
              alt: "A bright private room at Schwabinger Wahrheit with a double bed under a sloped ceiling and a big window",
              objectPosition: "50% 55%",
              lead: "Private room.",
              caption: "There are lots of different room types, so pick whatever tickles your fancy. Your own space, your own bathroom, and all the privacy you want."
            }
          ],
          mapQuery: "Schwabinger Wahrheit by Geisel, Hohenzollernstraße 5, 80801 München"
        },
        days: {
          fri: {
            title: "Servus, München!",
            date: "Friday, June 11",
            lede: "Fly or train into Munich, check in at Schwabinger Wahrheit, and kick things off",
            steps: [
              {
                icon: "map", kicker: "Arrive", title: "However you get here, just get here",
                body: [
                  { text: "Whether you're flying in from home or hopping over from elsewhere in Europe, here's how to get to the hotel. Don't worry, Uber is an option too." },
                  { lead: "Flying into MUC:", text: " Take the S8 or S1 to Marienplatz, then the U3 or U6 to Giselastraße. The hotel also offers an airport transfer, but that'll be pricier." },
                  { lead: "Training in:", text: " You'll pull into München Hauptbahnhof. Take the U4 or U5 to Odeonsplatz, then the U3 or U6 to Giselastraße." }
                ],
                link: { text: "How to get to the hotel", href: "https://www.geisel-privathotels.de/en/schwabinger-wahrheit/services/arrival" }
              },
              {
                icon: "bed", kicker: "Check in", title: "Schwabinger Wahrheit", place: "Hohenzollernstraße 5 · Schwabing",
                body: [{ text: "Drop your bags. Check-in starts at 3 PM." }]
              },
              {
                icon: "stein", kicker: "Evening", title: "A chill night (in theory)",
                body: [{ text: "Everyone's invited, plus-ones welcome. No idea what we'll do yet, and open for suggestions. Likely bop around this neighborhood. It's night one, so let's attempt to keep some in the tank (key word: attempt)." }]
              }
            ]
          },
          sat: {
            title: "Let's have a day",
            date: "Saturday, June 12",
            lede: "The bachelor party. Only the crew.",
            photos: [
              { src: "assets/munich-marienplatz.jpg", alt: "Munich at sunset from above: the Frauenkirche towers and the New Town Hall over Marienplatz" },
              { src: "assets/weekend-sat-eisbach-surfers.jpg", alt: "Surfers in wetsuits waiting their turn at the Eisbach wave beside an old stone bridge" },
              { src: "assets/weekend-sat-eisbach-float.jpg", alt: "Surfers lining the bank while swimmers float down the Eisbach under green trees" },
              { src: "assets/weekend-sat-chinese-tower.jpg", alt: "The wooden Chinese Tower rising over a packed beer garden in the English Garden" },
              { src: "assets/weekend-sat-hofbraeuhaus.jpg", alt: "The Hofbräuhaus hall, with painted vaulted ceilings, hanging lanterns and a server carrying a fistful of steins between packed tables" },
              { src: "assets/weekend-sat-night-out.jpg", alt: "A packed club with hands in the air and orange smoke cannons going off" }
            ],
            note: "In no particular order, and the plan is still coming together. We'll be leaning heavily on our boy Stephen, who lives there. Also, send any ideas to Mitch, better known as Mitch.",
            steps: [
              { icon: "towers", kicker: "Downtown", title: "Old town and Marienplatz", body: [{ text: "Wander the old town and take in some of Marienplatz. Ten minutes from the hotel on the U-Bahn." }] },
              { icon: "waves", kicker: "English Garden", title: "Surf watching, then a float", body: [{ text: "Walk the English Garden and watch the surfers on the Eisbach. Then hop in, float downstream without a worry in the world, and ride the tram back up to where we started. Apparently floating in the river is prohibited, but it's known as a summer pastime, so let's play that one out." }] },
              { icon: "stein", kicker: "Prost", title: "Beer gardens and beer halls", body: [{ text: "The Chinese Tower beer garden in the English Garden, plus maybe a few of Munich's oldest, most famous beer halls. At one of them, I might even get some practice tapping a barrel." }] },
              { icon: "cutlery", kicker: "Dinner", title: "Group dinner", body: [{ text: "Might be a good idea to eat." }], placeholder: "TBD · dinner spot" },
              { icon: "cocktail", kicker: "After the sun goes down", title: "The night is young", body: [{ text: "We know Europe has some good nightlife to offer." }] },
              { icon: "bed", kicker: "Late", title: "Sleep it off", body: [{ text: "Grab what rest we can. The raft bus leaves early Sunday morning." }] }
            ]
          }
        }
      },
      {
        id: "amanda",
        tone: "terracotta",
        who: "Amanda",
        cardTitle: "Come hang with the bride",
        cardMeta: "KOOS Hotel + Apartments · fly in Friday or Saturday",
        cardCta: "See Amanda's weekend",
        cardPhoto: "assets/path-amanda-1995.jpg",
        cardPhotoAlt: "Little Amanda at the kitchen table in 1995, licking her fingers after a bowl of pasta",
        cardPhotoPosition: "62% 50%",
        headEyebrow: "Amanda's crew + everyone else",
        headTitle: "Come hang with the bride",
        headBody: "Apartments in the city center, a chill Saturday in Munich, and the raft with everyone.",
        switchText: "Switch to Nik's path",
        tabShorts: { fri: "Early", sat: "Hang out", sun: "Raft" },
        stay: {
          eyebrow: "Where you're staying",
          name: "KOOS Hotel + Apartments",
          nameHref: "https://koos-hotel.de/en/",
          where: "Sonnenstraße 18b · city center, by Karlsplatz (Stachus)",
          photos: [
            { src: "assets/weekend-koos-lobby.jpg", alt: "The KOOS lobby with green armchairs, a pink sofa and shelves of books and games" },
            { src: "assets/weekend-koos-lounge.jpg", alt: "The lounge end of the lobby, with floor-to-ceiling windows onto the street" },
            { src: "assets/weekend-koos-breakfast.jpg", alt: "The breakfast room: a long buffet, round tables and windows onto the street" },
            { src: "assets/weekend-koos-room.jpg", alt: "A bright KOOS room with a double bed, a sofa and big windows onto a tree-lined street" },
            { src: "assets/weekend-koos-worktable.jpg", alt: "High tables and stools against a painted floral mural" },
            { src: "assets/weekend-koos-green.jpg", alt: "A woven chair among the lobby's plants" }
          ],
          intro: "A family-run hotel right in the middle of the city, a few minutes' walk from Karlsplatz. The apartments have their own kitchen and washing machine, the lobby is green and full of books and games, and there's a quiet courtyard out the back. It's the first vegan-friendly hotel in Europe, it's climate neutral, and dogs are welcome.",
          facts: [
            { k: "Fly in", v: "Friday, June 11 or Saturday, June 12" },
            { k: "Check in", v: "From 3 PM, guaranteed" },
            { k: "Check out", v: "By 11 AM" },
            { k: "Nearest U-Bahn", v: "Karlsplatz (Stachus) or Sendlinger Tor, a few minutes' walk" }
          ],
          roomsLabel: "Room types",
          roomsLead: "Text Amanda and she'll sort out where you're sleeping. Every one of these has air conditioning, a safe and free WiFi.",
          roomTypes: [
            {
              name: "Double Room Plus",
              meta: "23 m² · up to 2 people · 1 bathroom",
              body: "One room with a double bed that can be split into two singles if you ask. Kitchenette with a fridge, cooktop and microwave, a step-free bathroom with a shower, and a washing machine. The smallest room that still has a kitchen.",
              photo: "assets/weekend-koos-double-plus.jpg",
              alt: "A double room at KOOS with a wide bed, pale wood and a window onto the street"
            },
            {
              name: "1 Room Apartment",
              meta: "29 m² · up to 4 people · 1 bathroom",
              body: "A studio. One room with a double bed, plus a pull-out sofa bed for two more, so everything is in the same space. Kitchenette with a fridge, cooktop and microwave, and a step-free bathroom with a shower.",
              photo: "assets/weekend-koos-apt-1.jpg",
              alt: "A KOOS studio apartment with a bed, a sofa and a kitchenette along one wall"
            },
            {
              name: "2 Room Apartment",
              meta: "34 m² · up to 4 people · 1 bathroom",
              body: "A separate bedroom with a double bed, and a living room with a pull-out sofa bed for two. Kitchenette, step-free bathroom with a shower, and a washing machine. Ask for this one if you want a door between you and whoever is on the sofa.",
              photo: "assets/weekend-koos-apt-2.jpg",
              alt: "A KOOS two-room apartment: a living room with a sofa, a table and a kitchenette"
            },
            {
              name: "3 Room Apartment",
              meta: "70 m² · up to 6 people · 2 bathrooms",
              body: "Two bedrooms with double beds, a living room with a pull-out sofa bed for two, and two step-free bathrooms. Full kitchenette and a TV in every room. This is the one for a group that wants to stay together.",
              photo: "assets/weekend-koos-apt-3.jpg",
              alt: "A KOOS three-room apartment with an open living room and kitchen"
            },
            {
              name: "Rooftop Suite",
              meta: "120 m² · up to 4 people · 2 bathrooms",
              body: "Top floor, with its own lift access. A big living room with an open kitchen, two bedrooms with double beds, a proper dining table, and two bathrooms, one with a whirlpool tub. Off the living room is a furnished 30 m² roof terrace looking out over the city, which is where we are eating on Saturday.",
              photo: "assets/weekend-koos-rooftop.jpg",
              alt: "The KOOS Rooftop Suite: an open living room and kitchen leading out to a roof terrace",
              tag: "Where Amanda is staying"
            }
          ],
          roomsLink: { text: "See all eight room types at KOOS", href: "https://koos-hotel.de/en/rooms/" },
          note: "Amanda has several rooms and apartments reserved, so there's room for plus-ones and friends. Text her and let her know what room type you want, if you don't mind sharing a bed, and she'll get you in the right room!",
          extrasTitle: "Good to know",
          extras: [
            "Your phone is your room key. It comes by email and text, so you can go straight up.",
            "Breakfast runs 7 to 11. Book it online or at reception, it isn't automatically included.",
            "Reception is staffed around the clock, and they'll hold your bags before check-in or after check-out.",
            "KOOS Bowls & Bar is downstairs: bowls from 11:30 to 3, and drinks in the evening.",
            "Guests get 25% off a day pass at body + soul, the gym and spa.",
            "Free WiFi throughout, and you can buy MVV transit tickets at reception.",
            "Rooms have air conditioning, a safe and soundproof windows."
          ],
          mapQuery: "KOOS Hotel & Apartments, Sonnenstraße 18b, 80331 München"
        },
        days: {
          fri: {
            title: "Early arrivals",
            date: "Friday, June 11",
            lede: "Coming in Friday? Check in at KOOS and settle in. The rest of the crew rolls in Saturday.",
            steps: [
              { icon: "plane", kicker: "Arrive", title: "Land at Munich Airport (MUC)", body: [{ text: "Grab the S-Bahn or a taxi into the city center." }] },
              {
                icon: "bed", kicker: "Check in", title: "KOOS Hotel + Apartments", place: "Sonnenstraße 18b · by Karlsplatz (Stachus)",
                body: [{ text: "Drop your bags. Check-in starts at 3 PM." }],
                link: { text: "Open address in Maps", href: "https://www.google.com/maps/search/?api=1&query=KOOS%20Hotel%20%26%20Apartments%2C%20Sonnenstra%C3%9Fe%2018b%2C%2080331%20M%C3%BCnchen" }
              },
              { icon: "parasol", kicker: "Evening", title: "Free night", body: [{ text: "Nothing planned yet. Rest up for Saturday." }], placeholder: "TBD · Friday night plan, if any" }
            ]
          },
          sat: {
            title: "Chill day in Munich",
            date: "Saturday, June 12",
            lede: "More of us land through the day. Breakfast, the old town, lunch up on the rooftop, and a beer garden to finish.",
            photos: [{ src: "assets/munich-marienplatz.jpg", alt: "Munich at sunset from above: the Frauenkirche towers and the New Town Hall over Marienplatz" }],
            steps: [
              {
                icon: "plane", kicker: "Morning", title: "More of us arrive",
                body: [
                  { text: "More guests land through the morning." },
                  { text: "Breakfast at the hotel or somewhere nearby." }
                ],
                placeholder: "TBD \u00b7 spa morning near Old Town"
              },
              {
                icon: "towers", kicker: "Late morning", title: "Stroll around Old Town", place: "Marienplatz",
                body: [{ text: "Wander into the old town and see where it takes you. Marienplatz is about fifteen minutes on foot from the hotel." }]
              },
              {
                icon: "parasol", kicker: "Midday to afternoon", title: "Order food up to Amanda's rooftop", place: "The Rooftop Suite at KOOS",
                body: [
                  { text: "Eat on the rooftop and share a few drinks together. Celebrate the start of the week!" },
                  { text: "More people will be arriving while we are up there." }
                ]
              },
              {
                icon: "stein", kicker: "Late afternoon", title: "Out to a beer garden, and stay for dinner",
                body: [{ text: "Head to one of the big beer gardens and settle in for the evening. The Chinese Tower in the English Garden is the famous one, and Nik's crew may well be there too." }],
                placeholder: "TBD \u00b7 which beer garden"
              }
            ]
          }
        }
      }
    ],

    /* Sunday is the same for both crews. */
    sunday: {
      title: "How the schedule unfolds",
      date: "Sunday, June 13",
      lede: "Both crews together, down the Isar all day. Sleep where you slept the nights before.",
      steps: [
        { icon: "bus", kicker: "Early morning", title: "Bus out of Munich", body: [{ text: "We get picked up at a central spot in Munich and bused about 30 km south to Wolfratshausen, where the raft starts." }], placeholder: "TBD · meeting spot and time" },
        {
          icon: "note", kicker: "Cast off", title: "Board the raft",
          body: [{ text: "The brass band strikes up, the rafter calls \"O'zapft is!\" and we push off. Breakfast comes out on board: Leberkäs, sausages, pretzels and rolls." }],
          photo: { src: "assets/weekend-raft-isar.jpg", alt: "Log rafts full of people drifting down a calm, green stretch of the Isar between wooded hills" }
        },
        { icon: "fork", kicker: "Midday · 2.5 to 3 hrs in", title: "Lunch at Mühltal", body: [{ text: "We pull in at the beer garden at Gasthaus zur Mühle for roast pork and dumplings. An hour or so off the raft. If the weather's bad, lunch moves indoors." }] },
        { icon: "slide", kicker: "Afternoon", title: "The slides", body: [{ text: "Back on the river for the raft slides, including the big one at Mühltal: 365 m long with an 18 m drop. Then past the Georgenstein, a rock sitting right in the middle of the river." }] },
        {
          icon: "pin", kicker: "Around 4 to 5 PM", title: "Land in Thalkirchen",
          body: [{ text: "We tie up at the Floßlände in Thalkirchen, back in Munich. The U3 at Thalkirchen (Tierpark) is a short walk: ride it to Sendlinger Tor for KOOS, or Münchner Freiheit for Schwabinger Wahrheit." }],
          link: { text: "Where we land", href: "https://www.google.com/maps/search/?api=1&query=Zentrall%C3%A4nde%20Thalkirchen%2C%20M%C3%BCnchen" }
        },
        { icon: "bed", kicker: "Sunday night", title: "Same bed as last night", body: [{ text: "We'll see where the wind takes us, but at the end of the night, the plan would be for everyone to sleep where they stayed Friday and Saturday." }] }
      ],
      faqCta: "What to bring + raft FAQ"
    },

    raft: {
      eyebrow: "Sunday, June 13 · Both crews",
      title: "Raft day on the Isar",
      lede: "This is the big one. These things are booked out nearly a year in advance. We'll have our own private giant log raft, a brass band, a wooden barrel keg, and about 30 km of river from Wolfratshausen back into Munich, with wooden raft slides along the way. It's an old Bavarian tradition and an all-day party.",
      photo: "assets/weekend-raft-isar.jpg",
      photoAlt: "Log rafts full of people drifting down a calm, green stretch of the Isar between wooded hills",
      stats: [
        { v: "~30 km", k: "Wolfratshausen to Thalkirchen" },
        { v: "4 to 6 hrs", k: "On the water, depending on the river" },
        { v: "3 slides", k: "The longest is 365 m with an 18 m drop" },
        { v: "Rain or shine", k: "A tarp goes up if it pours" }
      ],
      includedTitle: "What's included",
      included: [
        "Bus from Munich to the start",
        "A live brass band on board",
        "Draft beer, water and lemonade on the raft",
        "Bavarian breakfast on board",
        "Lunch at Mühltal (drinks there are extra)",
        "A beer stein to take home",
        "A toilet on board"
      ],
      bringTitle: "What to bring",
      bring: [
        "Sturdy closed shoes. They stay on all day.",
        "Casual clothes you don't mind getting wet",
        "A rain layer, just in case",
        "Sunscreen, sunglasses and a hat",
        "Some cash for drinks at lunch",
        "A zip bag or dry bag for your phone"
      ],
      trachtLead: "Tracht?",
      trachtRest: "Fair game, but optional. Save the good stuff for Wednesday.",
      sourcePre: "Want the full rundown? The raft company has the ",
      sourceText: "route and schedule",
      sourceHref: "https://isarflossfahrten.biz/en/route-und-ablauf/",
      sourcePost: "."
    },

    faqEyebrow: "Raft questions",
    faqTitle: "Before you float",
    faqs: [
      { q: "How do I get a spot?", a: "Tell Amanda or Nik you're in. Seats on the raft are limited and we need to give them names by end of January." },
      { q: "What does it cost?", a: "It'll depend on the final count, but roughly €200 per person.", placeholder: "TBD · how to pay" },
      { q: "Where and when do we meet?", a: "A central spot in Munich, early Sunday morning. Each group will head there together.", placeholder: "TBD · meeting spot and time" },
      { q: "How long is it?", a: "Plan on the whole day. It's about 4 to 6 hours on the water depending on the river, and we land back in Munich around 4 or 5 PM." },
      { q: "What if it rains?", a: "It still goes. The crew puts a tarp up over the raft. It's only called off if the river is too high." },
      { q: "Is there a bathroom?", a: "Yes. There's a toilet on board." },
      { q: "Will I get wet?", a: "Maybe a splash on the slides. Wear shoes and clothes you don't mind getting a little wet." },
      { q: "Can I jump in for a swim?", a: "Only if the rafter says so. He knows where the river gets shallow. And no pushing anyone else in." },
      { q: "Can kids come?", a: "The raft isn't suited to kids under 12. Little ones are best off in Munich with a sitter or family for the day." },
      { q: "Where do I sleep Sunday night?", a: "Same place as Friday and Saturday. Schwabinger Wahrheit for Nik's crew, KOOS for everyone else." }
    ],

    onward: {
      eyebrow: "Monday on",
      title: "The in between",
      lede: "Monday and Tuesday are yours. A few ideas:",
      ideas: [
        "Stay in Munich longer",
        "Hop on the train into Austria (Salzburg is 1.5 hours away)",
        "Rent a car and add Liechtenstein to your country count (2.5 hours away)",
        "See the castle that inspired Disney, Neuschwanstein (2 hours away). It might be best as a group tour from Munich. Look into this early."
      ],
      close: "Ask us for ideas, we've been there once or twice. Share your plans in case others are able to tag along. Either way, see you at the lake.",
      links: [
        { text: "Getting to Schliersee", href: "/travel/" },
        { text: "Where to stay there", href: "/stay/" },
        { text: "Wedding week schedule", href: "/schedule/" }
      ],
      photo: "assets/weekend-neuschwanstein.jpg",
      photoAlt: "Neuschwanstein Castle on a forested hill, with lakes and the Alps behind",
      footer: "Questions about the weekend? Just text Nik or Amanda."
    }
  },
  daisyChips: [
    "When and where is the wedding?",
    "How do I get to Schliersee?",
    "What should I wear?",
    "Where should I stay?"
  ]
};

export default wedding;
