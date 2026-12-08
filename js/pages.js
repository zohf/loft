window.LOFT = window.LOFT || {};
(function (L) {
  const { img, money } = L;
  const h = (r) => `#/${r}`;
  const stars = '<span class="stars">★★★★★</span>';

  const head = (crumb, title, sub) => `
    <section class="wrap phead">
      <div class="crumb">${crumb}</div>
      <div class="phead__row">
        <h1 class="display h-xl">${title}</h1>
        ${sub ? `<p class="muted lead" style="max-width:400px;margin:0">${sub}</p>` : ""}
      </div>
    </section>`;

  const card = (p) => `
    <article class="card" data-go="${p.soon ? "" : "product"}" ${p.soon ? 'data-act="notify"' : ""}>
      <div class="card__img ${p.fit === "contain" ? "card__img--contain" : ""}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.soon ? '<span class="tag">Coming soon</span>' : ""}
        ${!p.soon && p.id !== "station-150" ? `<button class="btn btn--dark card__add" data-act="add" data-id="${p.id}">Add to bag</button>` : ""}
      </div>
      <div class="card__row"><span class="card__name">${p.name}</span><span class="card__price">${p.price ? money(p.price) : "Coming soon"}</span></div>
      <div class="muted small">${p.desc}</div>
    </article>`;

  const postCard = (p) => `
    <article class="post" data-go="reviews/${p.slug}">
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <div class="meta"><span class="label label--red">${p.cat}</span><span class="label muted">${p.date}</span></div>
      <h3 class="display h-s" style="font-size:32px;line-height:1.05">${p.title}</h3>
      <p class="muted" style="margin:0">${p.excerpt}</p>
      <span class="link" style="align-self:flex-start">Read more →</span>
    </article>`;

  const band = () => `
    <section class="band"><div class="wrap band__in">
      <h2 class="display h-s" style="font-size:clamp(26px,3vw,40px)">Team logos, names and custom runs. Make the Station 150 yours.</h2>
      <button class="link" data-act="custom" style="color:#fff;white-space:nowrap">Customize your bag →</button>
    </div></section>`;

  /* ---------------- HOME (one layout per direction) ---------------- */
  const ucData = {
    fun: [["Mountain biking", "mountain-bike"], ["Paintball", "paintball"], ["Skydiving", "skydiving"]],
    work: [["Photographers", "camera"], ["Field crews", "van"], ["Drone pilots", "airfield"]],
  };
  L.ucGrid = (tab) => ucData[tab].map(([t, i]) => `
    <div class="uc"><img src="${img(i)}" alt="${t}" loading="lazy"><span class="display h-s">${t}</span></div>`).join("");

  const hero = () => `
    <section class="hero" id="hero">
      <div class="hero__bg" style="background-image:url(${img("bags-rolling")})"></div>
      <video class="hero__vid" src="assets/video/hero.mp4" poster="${img("hero-poster")}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>
      <div class="wrap hero__in">
        <div class="label hero__eyebrow">Rolling duffle · Field workstation</div>
        <h1 class="display h-xxl">Station 150</h1>
        <p class="lead hero__sub">The STATION 150 gives you SPACE for all your gear and a PLACE to use it.</p>
        <div class="hero__cta">
          <a class="btn btn--red" href="${h("product")}">Shop Station 150 — $650</a>
          <a class="btn btn--line" href="#story" data-scroll="story">See how it works</a>
        </div>
      </div>
    </section>`;

  const specs = () => `
    <div class="wrap"><div class="specs reveal">
      <div><b>150 L</b><span class="label muted">Capacity</span></div>
      <div><b>34″</b><span class="label muted">Work surface</span></div>
      <div><b>Oversized</b><span class="label muted">Wheels</span></div>
      <div><b>Weatherproof</b><span class="label muted">Build</span></div>
    </div></div>`;

  const valueProp = () => `
    <section class="sec wrap"><div class="vp">
      <div class="reveal"><div class="label label--red" style="margin-bottom:16px">Why LOFT</div>
        <h2 class="display h-l">Built for movement. Designed for deployment.</h2></div>
      <div class="reveal"><p class="lead muted">Engineered with a Department of Defense background and tested in the field. One bag that carries everything, then becomes the place you work from.</p>
        <p style="margin-top:24px"><a class="link" href="${h("about")}">Our story →</a></p></div>
    </div></section>`;

  const storySteps = [["Carry", "Rolls on oversized wheels over gravel and curbs. A 150-liter duffle that goes where you go."],
    ["Open", "Unzip the full lid to a deep interior with room for cases, cords and lenses."],
    ["Stand", "The legs lock and the bag lifts to table height in seconds."],
    ["Work", "A 34-inch surface wherever you set up: tailgate, trailhead or production set."]];
  const story = (fig) => `
    <section class="sec sec--alt story" id="story"><div class="wrap">
      <div class="story__grid">
        <div class="story__stage" id="stage">
          ${["station-1", "station-2", "station-3", "van"].map((n, i) => `<img src="${img(n)}" class="${i ? "" : "is-on"}" data-i="${i}" alt="">`).join("")}
        </div>
        <div class="story__steps">
          ${storySteps.map(([t, d], i) => `
            <div class="step ${i ? "" : "is-on"}" data-i="${i}"><div class="step__in"><span class="step__n">${fig ? "Fig. " : ""}0${i + 1}</span><h2 class="display h-l">${t}</h2><p class="lead muted" style="max-width:420px">${d}</p></div></div>`).join("")}
        </div>
      </div>
    </div></section>`;

  const shopSec = (n = 4) => `
    <section class="sec wrap">
      <div class="sec-head"><h2 class="display h-m">Shop the system</h2><a class="link" href="${h("shop")}">View all →</a></div>
      <div class="grid ${n === 3 ? "g3" : "g4 keep2"}">${L.products.slice(0, n).map(card).join("")}</div>
    </section>`;

  const useCases = () => `
    <section class="sec sec--alt" id="use-cases"><div class="wrap">
      <div class="sec-head"><h2 class="display h-m">Use it your way</h2>
        <div class="tabs" style="margin:0"><button class="chip is-on" data-act="uc" data-tab="fun">Fun</button><button class="chip" data-act="uc" data-tab="work">Work</button></div></div>
      <div class="grid g3" id="ucgrid">${L.ucGrid("fun")}</div>
    </div></section>`;

  const onSet = () => `
    <section class="split">
      <div class="split__img" style="background-image:url(${img("onset-poster")})"><video class="split__vid" src="assets/video/onset.mp4" poster="${img("onset-poster")}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video></div>
      <div class="split__txt sec--inv"><div class="label" style="opacity:.7">On set</div>
        <h2 class="display h-l">From the trailhead to the production set</h2>
        <p class="lead" style="opacity:.8;max-width:460px">The same bag that rolls through a parking lot becomes the bench you build the shot on.</p>
        <a class="link" href="${h("reviews")}" style="align-self:flex-start">See it in use →</a></div>
    </section>`;

  const mil = () => `
    <section class="sec wrap" id="mil-tac"><div class="vp">
      <div><div class="label label--red" style="margin-bottom:16px">Military / Tactical</div><h2 class="display h-l">Built to a military standard</h2></div>
      <div><p class="lead muted">Quote requests, specs and fleet orders for government and tactical teams.</p>
        <p style="margin-top:24px"><button class="btn btn--dark" data-act="toast" data-msg="The Mil / Tac page is not part of this prototype yet.">Request a quote</button></p></div>
    </div></section>`;

  const social = () => `
    <section class="sec sec--alt"><div class="wrap">
      <div class="sec-head"><h2 class="display h-m">Follow along</h2><a class="link" data-act="toast" data-msg="Live Instagram feed connects in the build.">Instagram →</a></div>
      <div class="insta">${["mountain-bike", "camera", "paintball", "skydiving", "airfield", "van"].map((n) => `<img src="${img(n)}" alt="" loading="lazy">`).join("")}</div>
    </div></section>`;

  const compare = () => `
    <section class="sec sec--inv"><div class="wrap">
      <div class="label" style="margin-bottom:16px">Compare</div><h2 class="display h-l" style="margin-bottom:32px">Station 150 vs. Scout</h2>
      <table class="table"><thead><tr><th></th><th>Station 150</th><th>Scout</th></tr></thead><tbody>
        ${[["Capacity", "150 L", "150 L"], ["Work surface", "34 in", "34 in"], ["Oversized wheels", "Yes", "Yes"], ["Weatherproofing", "Yes", "No"], ["Accessories", "Full accessory system", "Bag only"], ["Price", "$650", "Lower, TBD"]].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
      </tbody></table></div></section>`;

  /* A: Field Editorial. Calm, photo-led, story scroll. */
  const homeA = () => hero() + specs() + valueProp() + story(false) + shopSec(4) + useCases() + onSet() + mil() + social() + band();

  /* B: Technical Spec. Figures, mode cards, spec tables, comparison. */
  const rows = (list) => list.map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join("");
  const modes = () => `
    <section class="sec wrap">
      <div class="sec-head"><div><div class="label label--red" style="margin-bottom:12px">Operating modes</div><h2 class="display h-l">Three modes. One bag.</h2></div>
        <p class="muted" style="max-width:360px;margin:0">Every dimension on one page. The Station 150 changes shape without changing parts.</p></div>
      <div class="grid g3 cells">${[
        ["Mode 01", "Transport", "station-2", [["Capacity", "150 L"], ["Wheels", "Oversized"], ["Build", "Weatherproof"]]],
        ["Mode 02", "Open", "station-3", [["Lid", "Full access"], ["Interior", "Pouches + foam"], ["Panels", "MOLLE"]]],
        ["Mode 03", "Stand", "station-1", [["Surface", "34 in"], ["Legs", "Locking"], ["Setup", "Seconds"]]],
      ].map(([m, t, i, r]) => `<article class="cell reveal"><div class="label muted">${m}</div><h3 class="display h-m" style="font-size:44px;margin:8px 0 16px">${t}</h3><img src="${img(i)}" alt="" loading="lazy"><div class="kvs">${rows(r)}</div></article>`).join("")}</div>
    </section>`;
  const materials = () => `
    <section class="sec sec--alt"><div class="wrap">
      <div class="sec-head"><div><div class="label label--red" style="margin-bottom:12px">Materials &amp; hardware</div><h2 class="display h-l">Specified, not decorated.</h2></div></div>
      <div class="grid g3 cells">${[
        ["Fabric", "bags-rolling", [["Finish", "Weatherproof"], ["Use", "Rain, dust, mud"]]],
        ["Wheels", "station-2", [["Size", "Oversized"], ["Terrain", "Gravel, curbs"]]],
        ["Hardware", "station-3", [["Parts", "Precision machined"], ["Fit", "Locks into place"]]],
      ].map(([t, i, r]) => `<article class="cell reveal"><img src="${img(i)}" alt="" loading="lazy" style="aspect-ratio:4/3;object-fit:cover"><h3 class="display h-m" style="font-size:36px;margin:16px 0 8px">${t}</h3><div class="kvs">${rows(r)}</div></article>`).join("")}</div>
    </div></section>`;
  const homeB = () => hero() + specs() + modes() + story(true) + materials() + compare() + shopSec(4) + useCases() + band();

  /* C: Expedition Bold. Full-bleed chapters with giant numbers. */
  const marquee = () => {
    const w = ["Paintball", "Mountain biking", "Skydiving", "Photography", "Drone pilots", "Field crews", "Overlanding"];
    const t = w.map((x) => `<span>${x}</span>`).join("");
    return `<div class="marquee" aria-hidden="true"><div class="marquee__track">${t}${t}</div></div>`;
  };
  const chapters = () => [
    ["01", "Carry", "Rolls on oversized wheels over gravel and curbs. A 150-liter duffle that goes where you go.", "bags-rolling", "l", "50% 55%"],
    ["02", "Deploy", "Legs lock, the lid opens, and a 34-inch surface appears wherever you stop.", "airfield", "r", "50% 28%"],
    ["03", "Work", "Cases, cords and cameras stay organized and within reach, so the job comes first.", "camera", "l", "50% 45%"],
  ].map(([n, t, d, i, side, pos]) => `
    <section class="chapter chapter--${side}" style="background-image:url(${img(i)});background-position:${pos}">
      <div class="wrap chapter__in">
        <div class="chapter__txt reveal"><div class="label">Chapter ${n}</div><h2 class="display h-xl">${t}</h2><p class="lead">${d}</p>
          <a class="link" href="${h("product")}" style="color:#fff">Shop Station 150 →</a></div>
        <div class="chapter__n display" aria-hidden="true">${n}</div>
      </div>
    </section>`).join("");
  const bigNums = () => `
    <section class="sec sec--inv"><div class="wrap grid g4 keep2">${[["150 L", "Capacity"], ["34″", "Work surface"], ["3", "Colors"], ["1", "Bag, many jobs"]].map(([a, b]) => `<div class="reveal"><div class="display h-xxl">${a}</div><div class="label" style="margin-top:8px">${b}</div></div>`).join("")}</div></section>`;
  const buyBox = () => {
    const f = L.product("station-150");
    return `
    <section class="feature">
      <div class="feature__img"><img src="${f.img}" alt="Station 150"></div>
      <div class="feature__txt">
        <span class="label muted">Featured · Best seller</span>
        <h2 class="display h-xl">Station 150</h2>
        <p class="lead muted">A 150-liter rolling duffle that becomes a 34-inch field workstation in seconds.</p>
        <div class="sw">${f.colors.map(([n, c]) => `<button data-act="color" data-c="${n}" style="background:${c}" class="${L.store.get().color === n ? "is-on" : ""}" aria-label="${n}"></button>`).join("")}<span class="muted small" id="colorname">${L.store.get().color}</span></div>
        <div class="price"><b>${money(650)}</b><span class="muted small">or 4 payments of $162.50 with Klarna</span></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn--red" data-act="add" data-id="station-150" data-color="1">Add to bag</button><a class="btn btn--line" href="${h("product")}">Product details →</a></div>
      </div>
    </section>`;
  };
  const accSec = () => `
    <section class="sec wrap">
      <div class="sec-head"><h2 class="display h-m">Accessories</h2><a class="link" href="${h("accessories")}">View all →</a></div>
      <div class="grid g3">${L.products.filter((p) => p.cat === "accessories" && !p.soon).map(card).join("")}</div>
    </section>`;
  const homeC = () => hero() + marquee() + chapters() + bigNums() + buyBox() + accSec() + mil() + social() + band();

  const homes = { a: homeA, b: homeB, c: homeC };
  L.home = () => (homes[document.documentElement.dataset.theme] || homeA)();

  /* ---------------- SHOP ---------------- */
  L.shop = (filter = "all") => {
    const list = L.products.filter((p) => filter === "all" || p.cat === filter);
    const f = L.product("station-150");
    return `
    ${head('<a href="#/">Home</a>  /  Shop', "Shop the system", "One bag today. A growing system of accessories and, soon, new models. Everything ships free in the US.")}
    <div class="bar"><div class="wrap bar__in">
      <div class="tabs" style="margin:0">${[["all", "All  5"], ["station", "Station 150"], ["accessories", "Accessories"], ["gifts", "Gift cards"]].map(([k, t]) => `<button class="chip ${filter === k ? "is-on" : ""}" data-act="filter" data-f="${k}">${t}</button>`).join("")}</div>
      <span class="label">Sort: Featured ▾</span></div></div>
    ${filter === "all" || filter === "station" ? `
    <section class="feature">
      <div class="feature__img"><img src="${f.img}" alt="Station 150"></div>
      <div class="feature__txt">
        <span class="label muted">Featured · Best seller</span>
        <h2 class="display h-xl">Station 150</h2>
        <p class="lead muted">A 150-liter rolling duffle that becomes a 34-inch field workstation in seconds. Built to a military standard for photographers, overlanders and field crews.</p>
        <div class="sw">${f.colors.map(([n, c], i) => `<button data-act="color" data-c="${n}" style="background:${c}" class="${L.store.get().color === n ? "is-on" : ""}" aria-label="${n}"></button>`).join("")}<span class="muted small" id="colorname">${L.store.get().color}</span></div>
        <div class="price"><b>${money(650)}</b><span class="muted small">or 4 payments of $162.50 with Klarna</span></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn--red" data-act="add" data-id="station-150" data-color="1">Add to bag</button><a class="btn btn--line" href="${h("product")}">Product details →</a></div>
        <div class="mini"><div><b>150 L</b><span class="muted small">Capacity</span></div><div><b>34″</b><span class="muted small">Work surface</span></div><div><b>IP-rated</b><span class="muted small">Weatherproof</span></div></div>
      </div>
    </section>` : ""}
    ${filter === "gifts" ? `<section class="wrap sec"><p class="lead muted">Gift cards are sold on the current site and will carry over in the build.</p></section>` : ""}
    ${filter !== "station" && filter !== "gifts" ? `
    <section class="sec wrap">
      <div class="sec-head"><h2 class="display h-m">Accessories</h2><a class="link" href="${h("accessories")}">View all →</a></div>
      <div class="grid g4 keep2">${list.filter((p) => p.cat === "accessories").map(card).join("")}</div>
    </section>` : ""}
    ${filter === "all" ? `
    <section class="split sec--inv" style="background:var(--inv)">
      <div class="split__txt"><span class="label" style="opacity:.7">Coming soon</span>
        <h2 class="display h-xl">Station 150 Scout</h2>
        <p class="lead" style="opacity:.85;max-width:480px">The same Station 150 without the added-in accessories, at a better price point. Compare the two side by side when it lands.</p>
        <button class="btn btn--line" style="align-self:flex-start" data-act="notify">Notify me</button></div>
      <div class="split__img" style="background-image:url(${img("station-2")});background-color:#fff"></div>
    </section>` : ""}
    ${band()}`;
  };

  /* ---------------- ACCESSORIES ---------------- */
  L.accessories = () => `
    ${head('<a href="#/">Home</a>  /  <a href="#/shop">Shop</a>  /  Accessories', "Accessories", "Totes, pouches, foam and more. Everything is built to fit the Station 150 and grows with the system.")}
    <div class="bar"><div class="wrap bar__in"><div class="tabs" style="margin:0">${["All  4", "Totes", "Pouches", "Foam", "Hardware"].map((t, i) => `<button class="chip ${i ? "" : "is-on"}" data-act="toast" data-msg="Category filters are live in the WooCommerce build.">${t}</button>`).join("")}</div></div></div>
    <section class="wrap" style="padding:56px 64px 72px">
      <div class="phead__row" style="margin:0 0 32px"><span class="muted small">Showing 4 results</span><span class="label">Sort: Featured ▾</span></div>
      <div class="grid g4 keep2">${L.products.filter((p) => p.cat === "accessories").map(card).join("")}</div>
    </section>
    <section class="feature"><div class="feature__img" style="min-height:420px"><img src="${img("station-1")}" alt=""></div>
      <div class="feature__txt"><span class="label muted">Need the bag first?</span><h2 class="display h-l">Everything here fits the Station 150.</h2>
        <p class="lead muted">Start with the bag, then add the tote, pouches and foam as your kit grows.</p>
        <a class="btn btn--red" style="align-self:flex-start" href="${h("product")}">Shop Station 150</a></div></section>
    ${band()}`;

  /* ---------------- PRODUCT ---------------- */
  L.product_ = (ui) => {
    const p = L.product("station-150");
    const gal = ["station-1", "station-2", "station-3", "van"];
    return `
    <div class="wrap crumb" style="padding-top:28px;padding-bottom:20px"><a href="#/">Home</a>  /  <a href="#/shop">Shop</a>  /  Station 150</div>
    <section class="wrap pdp">
      <div class="gal"><div class="gal__main"><img id="galmain" src="${img(gal[ui.gal || 0])}" alt="Station 150"></div>
        <div class="gal__thumbs">${gal.map((g, i) => `<button class="${i === (ui.gal || 0) ? "is-on" : ""}" data-act="gal" data-i="${i}"><img src="${img(g)}" alt=""></button>`).join("")}</div></div>
      <div class="buy">
        <span class="label muted">Rolling duffle · Field workstation</span>
        <h1 class="display h-xl">Station 150</h1>
        <div>${stars} <a class="muted small" href="#reviews" data-scroll="pdp-reviews">Read reviews</a></div>
        <div class="price"><b>${money(650)}</b><span class="muted small">or 4 payments of $162.50 with Klarna</span></div>
        <p class="muted lead" style="margin:0">A 150-liter rolling duffle that becomes a 34-inch field workstation. Oversized wheels, precision hardware, and a weatherproof build.</p>
        <div class="rule"><div style="display:flex;gap:6px;margin-bottom:10px"><span class="label muted">Color</span><b class="small" id="colorname">${L.store.get().color}</b></div>
          <div class="sw">${p.colors.map(([n, c]) => `<button data-act="color" data-c="${n}" style="background:${c}" class="${L.store.get().color === n ? "is-on" : ""}" aria-label="${n}"></button>`).join("")}</div></div>
        <div class="row2"><div class="qty"><button data-act="pqty" data-d="-1">−</button><span id="pq">${ui.qty || 1}</span><button data-act="pqty" data-d="1">+</button></div>
          <button class="btn btn--red" data-act="add" data-id="station-150" data-color="1" data-qty="pq">Add to bag · ${money(650)}</button></div>
        <div class="wallets"><button class="btn" data-act="toast" data-msg="Apple Pay appears here via the payment gateway.">&#63743; Pay</button><button class="btn" data-act="toast" data-msg="Google Pay appears here via the payment gateway.">G Pay</button><button class="btn" data-act="toast" data-msg="Klarna appears here via the payment gateway.">Klarna</button></div>
        <p class="muted small" style="margin:0">Free shipping in the US. Every order is covered by our return policy.</p>
      </div>
    </section>

    <section class="sec sec--alt"><div class="wrap">
      <div class="sec-head"><h2 class="display h-l">Carry. Open. Stand. Work.</h2><a class="link" href="${h("")}" data-scroll="story">Watch it transform →</a></div>
      <div class="grid g4 keep2">${[["01", "Carry", "Rolls on oversized wheels over gravel and curbs.", "station-1"], ["02", "Open", "Unzip the full lid to the 150-liter interior.", "airfield"], ["03", "Stand", "The legs lock and the bag lifts to table height.", "station-3"], ["04", "Work", "A 34-inch surface wherever you set up.", "van"]].map(([n, t, d, i]) => `
        <div class="reveal"><img src="${img(i)}" style="aspect-ratio:310/360;object-fit:cover;width:100%;background:#fff" alt=""><div style="display:flex;gap:10px;align-items:baseline;margin:14px 0 6px"><span class="step__n">${n}</span><h3 class="display h-s">${t}</h3></div><p class="muted small" style="margin:0">${d}</p></div>`).join("")}</div>
    </div></section>

    <section class="sec wrap"><div class="grid g3">${[["Oversized wheels", "Big wheels that roll over what small ones stop at.", "bags-rolling"], ["Weatherproof", "Sealed fabric and zips built for rain, dust and mud.", "airfield"], ["Precision components", "Machined hardware you can feel lock into place.", "station-3"]].map(([t, d, i]) => `
      <div class="reveal"><img src="${img(i)}" style="aspect-ratio:420/320;object-fit:cover;width:100%;background:#fff" alt=""><h3 class="display h-m" style="margin:16px 0 8px;font-size:40px">${t}</h3><p class="muted" style="margin:0">${d}</p></div>`).join("")}</div></section>

    <section class="sec sec--inv"><div class="wrap">
      <div class="label" style="margin-bottom:16px">Compare</div><h2 class="display h-l" style="margin-bottom:32px">Station 150 vs. Scout</h2>
      <table class="table"><thead><tr><th></th><th>Station 150</th><th>Scout</th></tr></thead><tbody>
        ${[["Capacity", "150 L", "150 L"], ["Work surface", "34 in", "34 in"], ["Oversized wheels", "Yes", "Yes"], ["Weatherproofing", "Yes", "No"], ["Accessories", "Full accessory system", "Bag only"], ["Price", "$650", "Lower, TBD"]].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
      </tbody></table></div></section>

    <section class="sec wrap" id="pdp-reviews">
      <div class="sec-head"><h2 class="display h-m">What owners say</h2><a class="link" href="${h("reviews")}">All reviews →</a></div>
      <div class="grid g3">${[["Rolls like luggage, works like a bench. It replaced three cases on every shoot.", "Photographer"], ["The oversized wheels make loading in gravel lots painless, and the surface is a real place to work.", "Overlander"], ["Everything has a place, and it all stays dry. Setup takes seconds.", "Field crew lead"]].map(([q, w]) => `<div class="quote">${stars}<p style="margin:0">${q}</p><span class="muted small">${w} · Verified buyer</span></div>`).join("")}</div>
    </section>

    <section class="wrap" style="padding-bottom:96px">
      <div class="sec-head"><h2 class="display h-m">Complete the system</h2><a class="link" href="${h("accessories")}">Shop accessories →</a></div>
      <div class="grid g4 keep2">${L.products.filter((p) => p.cat === "accessories").map(card).join("")}</div>
    </section>`;
  };

  /* ---------------- ABOUT ---------------- */
  L.about = () => `
    <section class="wrap" style="padding-top:96px;padding-bottom:64px"><div class="label muted" style="margin-bottom:28px">About LOFT Gear</div>
      <h1 class="display h-xl" style="max-width:1100px;font-size:clamp(48px,6.6vw,96px)">Built for movement. Designed for deployment.</h1></section>
    <img src="${img("airfield")}" alt="" style="width:100%;height:640px;object-fit:cover;object-position:center 26%">
    <section class="wrap sec"><div class="vp" style="align-items:start"><h2 class="display h-m">Our story</h2>
      <div style="display:flex;flex-direction:column;gap:20px" class="lead muted">
        <p style="margin:0">LOFT Gear builds field equipment for people who work where the infrastructure ends. The Station 150 grew from a simple problem: gear needs to travel like luggage and work like a bench.</p>
        <p style="margin:0">Engineered with a Department of Defense background and tested by photographers, overlanders, field crews and first responders, it gives you space for all your gear and a place to use it.</p></div></div></section>
    <section class="wrap" style="padding-bottom:96px"><div class="grid g3">${[["01", "Carry", "Roll it anywhere. Oversized wheels and a rugged build.", "station-2"], ["02", "Load", "Room for all your gear and a place to keep it organized.", "station-3"], ["03", "Deploy", "Open to a 34-inch work surface in seconds.", "van"]].map(([n, t, d, i]) => `
      <div class="reveal"><img src="${img(i)}" style="aspect-ratio:416/380;object-fit:cover;width:100%;background:#fff" alt=""><div style="display:flex;gap:10px;align-items:baseline;margin:14px 0 6px"><span class="step__n">${n}</span><h3 class="display h-m" style="font-size:40px">${t}</h3></div><p class="muted" style="margin:0">${d}</p></div>`).join("")}</div></section>
    <section class="sec sec--inv"><div class="wrap grid g4">${[["150 L", "Capacity"], ["34″", "Work surface"], ["3", "Colors"], ["US", "Designed and supported"]].map(([a, b]) => `<div><div class="display h-xl">${a}</div><div class="label" style="margin-top:8px">${b}</div></div>`).join("")}</div></section>
    <section class="wrap sec"><div class="sec-head" style="margin:0;align-items:center"><h2 class="display h-l">Ready to elevate your pursuit?</h2>
      <div style="display:flex;gap:12px;flex-wrap:wrap;flex-shrink:0"><a class="btn btn--red" href="${h("product")}">Shop Station 150</a><button class="btn btn--line" data-act="toast" data-msg="Contact page is not part of this prototype yet.">Contact us</button></div></div></section>
    ${band()}`;

  /* ---------------- REVIEWS ---------------- */
  L.reviews = (filter = "All") => {
    const list = L.posts.filter((p) => filter === "All" || p.cat === filter || (filter === "Customer reviews" && p.cat === "Customer"));
    const feat = L.posts[0];
    return `
    ${head('<a href="#/">Home</a>  /  Reviews', "Reviews", "Press, customer reviews and field reports on the Station 150.")}
    <div class="bar"><div class="wrap bar__in"><div class="tabs" style="margin:0">${["All", "Press", "Customer reviews", "Field report"].map((t) => `<button class="chip ${filter === t ? "is-on" : ""}" data-act="rfilter" data-f="${t}">${t}</button>`).join("")}</div></div></div>
    ${filter === "All" ? `
    <section class="wrap" style="padding-top:56px;padding-bottom:56px"><div class="vp" style="grid-template-columns:1.4fr 1fr;gap:48px;cursor:pointer" data-go="reviews/${feat.slug}">
      <img src="${feat.img}" alt="" style="width:100%;height:480px;object-fit:cover">
      <div style="display:flex;flex-direction:column;gap:18px"><div style="display:flex;gap:10px"><span class="label label--red">${feat.cat}</span><span class="label muted">${feat.date}</span></div>
        <h2 class="display h-l">${feat.title}</h2><p class="lead muted" style="margin:0">${feat.excerpt}</p><span class="link" style="align-self:flex-start">Read the review →</span></div></div></section>` : ""}
    <section class="wrap" style="padding-top:${filter === "All" ? 48 : 56}px;padding-bottom:72px;border-top:${filter === "All" ? 1 : 0}px solid var(--bd)">
      <div class="grid g3" style="row-gap:48px">${(filter === "All" ? L.posts.slice(1) : list).map(postCard).join("") || '<p class="muted">No posts yet.</p>'}</div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:56px">${["1", "2", "3", "→"].map((n, i) => `<button class="chip ${i ? "" : "is-on"}" data-act="toast" data-msg="Pagination is handled by the Loop Grid in WordPress.">${n}</button>`).join("")}</div>
    </section>${band()}`;
  };

  L.post = (slug) => {
    const p = L.posts.find((x) => x.slug === slug) || L.posts[0];
    const related = L.posts.filter((x) => x.slug !== p.slug).slice(0, 3);
    return `
    <section class="wrap" style="padding-top:56px;padding-bottom:40px"><div class="crumb"><a href="#/">Home</a>  /  <a href="#/reviews">Reviews</a>  /  ${p.cat}</div>
      <div style="display:flex;gap:12px;margin:20px 0"><span class="label label--red">${p.cat}</span><span class="label muted">${p.date}</span><span class="label muted">LOFT Gear field notes</span></div>
      <h1 class="display h-xl" style="max-width:1100px">${p.title}</h1></section>
    <img src="${img("bags-rolling")}" alt="" style="width:100%;height:600px;object-fit:cover">
    <div class="wrap"><article class="article">
      <p style="margin:0">The Station 150 rolls out of the truck like any other duffle, and that is the point. On a long shoot day the bag carries the kit, then becomes the place you work from, so nothing gets set down in the dirt.</p>
      <p style="margin:0" class="muted">Open the lid and the 150-liter interior swallows cases, cords and lenses. Pull the legs, lock them, and the same bag stands at table height with a 34-inch surface ready for a laptop or a tray of tools.</p>
      <div class="pull"><p class="display h-m" style="margin:0 0 12px;text-transform:none;line-height:1.05">“It carries the kit, then becomes the bench.”</p><span class="label muted">Photographer · Verified buyer</span></div>
      <img src="${img("camera")}" alt="" style="width:100%;height:420px;object-fit:cover">
      <p style="margin:0" class="muted">Oversized wheels handled gravel and curbs without complaint, and the weatherproof build shrugged off the first drizzle. It earns its place in the field.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">${["Station 150", "Photography", "Field report"].map((t) => `<span class="chip">${t}</span>`).join("")}</div>
    </article></div>
    <section class="callout"><img src="${img("station-1")}" alt=""><div style="flex:1"><span class="label muted">Reviewed product</span><div class="display h-m">Station 150</div><span class="muted small">$650 · 4 payments of $162.50 with Klarna</span></div><a class="btn btn--red" href="${h("product")}">Shop Station 150</a></section>
    <section class="sec wrap"><div class="sec-head"><h2 class="display h-m">More reviews</h2><a class="link" href="${h("reviews")}">All reviews →</a></div>
      <div class="grid g3">${related.map(postCard).join("")}</div></section>${band()}`;
  };

  /* ---------------- CART ---------------- */
  L.cartSummary = () => {
    const s = L.store;
    return `
      <h3 class="display h-s" style="font-size:36px">Bag total</h3>
      <div class="tot"><span class="muted">Subtotal</span><span>${money(s.subtotal())}</span></div>
      ${s.discount() ? `<div class="tot"><span class="muted">Discounts</span><span>−${money(s.discount())}</span></div>` : ""}
      <div class="tot"><span class="muted">Shipping</span><span>Free</span></div>
      <div class="tot"><span class="muted">Tax</span><span>Calculated at checkout</span></div>
      <div class="tot tot--big"><span class="display h-s" style="font-size:28px">Total</span><b>${money(s.total())}</b></div>
      <a class="btn btn--red btn--block" href="${h("checkout")}">Proceed to checkout</a>
      <div class="wallets"><button class="btn" data-act="toast" data-msg="Apple Pay appears here via the payment gateway.">&#63743; Pay</button><button class="btn" data-act="toast" data-msg="Google Pay appears here via the payment gateway.">G Pay</button><button class="btn" data-act="toast" data-msg="PayPal appears here via the payment gateway.">PayPal</button></div>
      <span class="muted small">Pay over time with Klarna at checkout.</span>`;
  };

  L.cart = () => {
    const s = L.store.get();
    const n = L.store.count();
    return `
    ${head('<a href="#/">Home</a>  /  Cart', "Your bag", `${n} item${n === 1 ? "" : "s"}`)}
    ${s.cart.length ? `
    <section class="wrap cartgrid">
      <div><div class="line line--head label"><span></span><span>Product</span><span>Price</span><span>Qty</span><span>Subtotal</span></div>
        ${s.cart.map((i) => {
          const p = L.product(i.id);
          return `<div class="line"><img src="${p.img}" alt=""><div><div class="display h-s" style="font-size:30px">${p.name}</div>${i.color ? `<div class="muted small">Color: ${i.color}</div>` : ""}<button class="muted small" data-act="remove" data-k="${i.key}" style="margin-top:4px;text-decoration:underline">Remove</button></div>
            <span>${money(p.price)}</span>
            <div class="qty"><button data-act="cqty" data-k="${i.key}" data-d="-1">−</button><span>${i.qty}</span><button data-act="cqty" data-k="${i.key}" data-d="1">+</button></div>
            <b>${money(p.price * i.qty)}</b></div>`;
        }).join("")}
        <div style="display:flex;gap:12px;padding-top:28px"><div class="field" style="width:300px"><input id="coupon" placeholder="Coupon code (try LOFT10)"></div><button class="btn btn--line" data-act="coupon">Apply coupon</button></div>
        ${s.coupon ? `<p class="small" style="color:var(--ac)">Coupon ${s.coupon} applied.</p>` : ""}
      </div>
      <aside class="box" id="sum">${L.cartSummary()}</aside>
    </section>
    <section class="wrap" style="padding-bottom:96px"><div class="sec-head"><h2 class="display h-m">You may also need</h2></div>
      <div class="grid g4 keep2">${L.products.filter((p) => p.cat === "accessories").map(card).join("")}</div></section>`
    : `<section class="wrap" style="padding-bottom:120px"><p class="lead muted">Your bag is empty.</p><p style="margin-top:20px"><a class="btn btn--red" href="${h("shop")}">Shop the system</a></p></section>`}`;
  };

  /* ---------------- CHECKOUT ---------------- */
  L.checkoutSummary = () => {
    const s = L.store;
    return `
      ${L.store.get().cart.map((i) => { const p = L.product(i.id); return `<div class="sumline"><img src="${p.img}" alt=""><div style="flex:1"><b>${p.name}</b>${i.color ? `<div class="muted small">${i.color}</div>` : ""}${i.qty > 1 ? `<div class="muted small">Qty ${i.qty}</div>` : ""}</div><span>${money(p.price * i.qty)}</span></div>`; }).join("")}
      <div class="alt-bg" style="display:flex;gap:10px;padding:20px 0;border-top:1px solid var(--bd);border-bottom:1px solid var(--bd)"><div class="field" style="flex:1"><input id="coupon" placeholder="Discount code"></div><button class="btn btn--dark" data-act="coupon">Apply</button></div>
      <div class="tot" style="border:0;padding:0"><span class="muted">Subtotal</span><span>${money(s.subtotal())}</span></div>
      ${s.get().survey ? `<div class="tot" style="border:0;padding:0"><span class="muted">Survey discount</span><span>−${money(Math.round(s.subtotal() * 5) / 100)}</span></div>` : ""}
      ${s.get().coupon ? `<div class="tot" style="border:0;padding:0"><span class="muted">Coupon ${s.get().coupon}</span><span>−${money(Math.round(s.subtotal() * 10) / 100)}</span></div>` : ""}
      <div class="tot" style="border:0;padding:0"><span class="muted">Shipping</span><span>Free</span></div>
      <div class="tot tot--big" style="border-top:1px solid var(--bd);padding-top:16px"><span class="display h-s" style="font-size:28px">Total</span><b>${money(s.total())}</b></div>
      <span class="muted small">4 payments of ${money(s.total() / 4)} with Klarna</span>`;
  };

  L.checkout = () => {
    if (!L.store.get().cart.length) return `<section class="wrap sec"><p class="lead muted">Your bag is empty.</p><p style="margin-top:20px"><a class="btn btn--red" href="#/shop">Shop the system</a></p></section>`;
    const fld = (l, ph = "", id = "") => `<label class="field">${l}<input ${id ? `id="${id}"` : ""} placeholder="${ph}"></label>`;
    return `
    <div class="co">
      <form class="co__form" id="coform" onsubmit="return false">
        <div><h3 class="display h-s" style="font-size:32px;margin-bottom:16px">Express checkout</h3>
          <div class="wallets"><button type="button" class="btn" data-act="toast" data-msg="Apple Pay appears here via the payment gateway.">&#63743; Pay</button><button type="button" class="btn" data-act="toast" data-msg="Google Pay appears here via the payment gateway.">G Pay</button><button type="button" class="btn" data-act="toast" data-msg="PayPal appears here via the payment gateway.">PayPal</button></div>
          <p class="muted small" style="text-align:center;margin:14px 0 0">— or continue below —</p></div>
        <div style="display:flex;flex-direction:column;gap:16px"><h3 class="display h-s" style="font-size:32px">Contact</h3>${fld("Email", "you@example.com")}<label class="small muted"><input type="checkbox"> Email me news and offers</label></div>
        <div style="display:flex;flex-direction:column;gap:16px"><h3 class="display h-s" style="font-size:32px">Delivery</h3>
          <div class="frow">${fld("First name")}${fld("Last name")}</div>${fld("Address")}<div class="frow">${fld("City")}${fld("State")}${fld("ZIP code")}</div></div>
        <div style="display:flex;flex-direction:column;gap:16px"><h3 class="display h-s" style="font-size:32px">Shipping method</h3>
          <label style="display:flex;justify-content:space-between;border:1px solid var(--tp);padding:16px"><span><input type="radio" checked> Free shipping (US)</span><b>Free</b></label></div>
        <div style="display:flex;flex-direction:column;gap:16px"><h3 class="display h-s" style="font-size:32px">Payment</h3>
          <div class="pay" id="pay">
            <div><label><input type="radio" name="pm" checked data-act="pm"> Credit or debit card</label>
              <div class="pay__body alt-bg" data-body="card">${fld("Card number", "1234 1234 1234 1234")}<div class="frow">${fld("Expiry", "MM / YY")}${fld("CVC", "CVC")}</div></div></div>
            <div><label><input type="radio" name="pm" data-act="pm"> Klarna: pay in 4 or later</label></div>
            <div><label><input type="radio" name="pm" data-act="pm"> PayPal</label></div>
          </div></div>
        <div style="display:flex;flex-direction:column;gap:12px"><h3 class="display h-s" style="font-size:32px">How will you use your bag?</h3>
          <span class="muted small">Optional. Tell us and unlock a discount on this order.</span>
          <div style="display:flex;gap:10px;flex-wrap:wrap" id="survey">${["Photography", "Overlanding", "Paintball", "Mountain biking", "Field crew", "Other"].map((t) => `<button type="button" class="chip" data-act="survey">${t}</button>`).join("")}</div></div>
        <button type="button" class="btn btn--red btn--block" data-act="place" id="placebtn">Place order · ${money(L.store.total())}</button>
        <span class="muted small">By placing your order you agree to the terms and privacy policy.</span>
      </form>
      <aside class="co__sum" id="sum">${L.checkoutSummary()}</aside>
    </div>`;
  };

  /* ---------------- ACCOUNT ---------------- */
  L.login = () => `
    ${head('<a href="#/">Home</a>  /  My account', "My account", "Sign in to view orders, track shipments and manage your details.")}
    <section class="wrap grid g2" style="gap:48px;padding-bottom:120px;align-items:start">
      <form class="cardbox" onsubmit="return false"><h2 class="display h-m">Sign in</h2>
        <label class="field">Email or username<input></label><label class="field">Password<input type="password"></label>
        <div style="display:flex;justify-content:space-between" class="small muted"><label><input type="checkbox"> Remember me</label><a style="color:var(--tp)" data-act="toast" data-msg="Password reset is handled by WooCommerce.">Lost your password?</a></div>
        <button class="btn btn--dark btn--block" data-go="account">Sign in</button></form>
      <form class="cardbox alt-bg" style="background:var(--alt);border-color:transparent" onsubmit="return false"><h2 class="display h-m">Create account</h2>
        <p class="muted" style="margin:0">Track orders, save addresses and check out faster.</p>
        <label class="field">Email address<input></label><button class="btn btn--red btn--block" data-go="account">Register</button></form>
    </section>`;

  L.account = (tab = "Dashboard") => {
    const orders = L.store.get().orders.concat(L.orders).sort((a, b) => 0);
    const all = [...L.store.get().orders, ...L.orders.slice().reverse()];
    return `
    ${head('<a href="#/">Home</a>  /  My account', "My account")}
    <section class="wrap acct">
      <nav class="acct__nav">${["Dashboard", "Orders", "Downloads", "Addresses", "Account details", "Log out"].map((t) => `<a class="${t === tab ? "is-on" : ""}" data-act="atab" data-t="${t}">${t}</a>`).join("")}</nav>
      <div style="display:flex;flex-direction:column;gap:40px">
        ${tab === "Dashboard" || tab === "Orders" ? `
        <p class="lead muted" style="margin:0">Hello, Alex. Here is a look at your recent orders. Manage addresses and account details from the menu.</p>
        <div><h3 class="display h-m" style="font-size:36px;margin-bottom:12px">Recent orders</h3>
          <table class="otable"><thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th><th></th></tr></thead><tbody>
            ${all.map((o) => `<tr><td><b>${o.n}</b></td><td>${o.date}</td><td>${o.status}</td><td>${money(o.total)}</td><td><a class="link" data-act="toast" data-msg="Order detail is a WooCommerce template.">View →</a></td></tr>`).join("")}</tbody></table></div>` : ""}
        ${tab === "Dashboard" || tab === "Addresses" ? `
        <div class="grid g2">${["Billing address", "Shipping address"].map((t) => `<div class="box" style="gap:10px"><span class="label muted">${t}</span><div>Alex Morgan<br>48 Ridgeline Rd<br>Boulder, CO 80301</div><a class="link" style="align-self:flex-start" data-act="toast" data-msg="Address editing is a WooCommerce template.">Edit →</a></div>`).join("")}</div>` : ""}
        ${tab === "Downloads" || tab === "Account details" ? `<p class="muted">This tab uses the standard WooCommerce template and is not designed separately.</p>` : ""}
      </div>
    </section>`;
  };
})(window.LOFT);
