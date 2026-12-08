(function (L) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const app = $("#app");
  const ui = { gal: 0, qty: 1, shop: "all", rev: "All", tab: "Dashboard", signedIn: sessionStorage.getItem("loft-in") === "1", pending: null };

  /* ---------- theme ---------- */
  const themeKey = "loft-theme";
  function getTheme() {
    const q = new URLSearchParams(location.search).get("theme");
    const t = (q || localStorage.getItem(themeKey) || "a").toLowerCase();
    return L.themes[t] ? t : "a";
  }
  function setTheme(t, push = true) {
    root.dataset.theme = t;
    try { localStorage.setItem(themeKey, t); } catch (e) {}
    if (push) { const u = new URL(location.href); u.searchParams.set("theme", t); history.replaceState(null, "", u); }
    $$(".sw-theme button").forEach((b) => b.classList.toggle("is-on", b.dataset.t === t));
    if (booted && parse().route === "home") render(false);
    const m = $('meta[name="theme-color"]'); if (m) m.content = getComputedStyle(root).getPropertyValue("--bg").trim();
  }

  /* ---------- shell ---------- */
  const logo = (cls = "") => `<img class="logo logo--color ${cls}" src="assets/logo-color.svg" alt="LOFT"><img class="logo logo--rev ${cls}" src="assets/logo-reversed.svg" alt="" aria-hidden="true">`;
  const ICON_BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8h13l-1.1 12H6.6L5.5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
  const ICON_MENU = '<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h22M4 15h22M4 22h22"/></svg>';
  const ICON_CLOSE = '<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l18 18M24 6L6 24"/></svg>';
  const bagN = () => (L.store.count() || "");
  function nav(route) {
    const on = (r) => (route === r ? "is-on" : "");
    const links = `
        <div class="dd"><a href="#/shop" class="${on("shop") || on("product")}">Products</a>
          <div class="dd__panel"><a href="#/product">Station 150<small>Rolling duffle + workstation</small></a><a href="#/shop">Scout<small>Coming soon</small></a></div></div>
        <a href="#/product" class="dd-b ${on("product")}">Station 150</a>
        <a href="#/accessories" class="${on("accessories")}">Accessories</a>
        <a href="#/" data-scroll="use-cases">Use cases</a>
        <a href="#/" data-scroll="mil-tac">Mil / Tac</a>
        <a href="#/reviews" class="${route.startsWith("reviews") ? "is-on" : ""}">Reviews</a>
        <a href="#/about" class="${on("about")}">About</a>`;
    return `
    <div class="ann">Elevate your pursuit™ · Free shipping on the Station 150 · Klarna, Apple Pay, Google Pay accepted</div>
    <header class="nav" id="nav"><div class="wrap nav__in">
      <a href="#/" aria-label="LOFT Gear home">${logo()}</a>
      <nav class="nav__links" id="navlinks">${links}</nav>
      <div class="nav__util">
        <button class="u-text" data-act="search">Search</button>
        <a class="u-text ${on("account")}" href="#/account">Account</a>
        <a href="#/cart" class="bagbtn" id="bag" aria-label="Bag">${ICON_BAG}<span class="bagn">${bagN()}</span></a>
        <button class="nav__menu" data-act="menu" aria-label="Menu" aria-expanded="false">${ICON_MENU}</button>
      </div>
      <div class="menu" id="menu">${links}
        <button data-act="search">Search</button>
        <a href="#/account">Account</a>
        <a href="#/cart">Bag${L.store.count() ? " (" + L.store.count() + ")" : ""}</a>
      </div>
    </div></header>`;
  }
  function checkoutHead() {
    return `<header class="nav"><div class="wrap nav__in" style="border-bottom:1px solid var(--bd)"><a href="#/">${logo()}</a>
      <div class="nav__util"><span class="label">Secure checkout</span><a href="#/cart">← Return to bag</a></div></div></header>`;
  }
  function footer() {
    return `<footer class="foot"><div class="wrap foot__in">
      <div><img class="logo logo--rev" src="assets/logo-reversed.svg" alt="LOFT" style="height:44px;display:block"><p style="color:#bbb;margin:12px 0 0">Elevate your pursuit™</p></div>
      <div><h4>Shop</h4><a href="#/product">Station 150</a><a href="#/accessories">Accessories</a><a data-act="gifts">Gift cards</a></div>
      <div><h4>Learn</h4><a href="#/" data-scroll="story">How it works</a><a data-act="toast" data-msg="The setup guide page is not part of this prototype yet.">Setup guide</a><a href="#/reviews">Reviews</a><a data-act="toast" data-msg="Patents page is not part of this prototype yet.">Patents</a></div>
      <div><h4>Company</h4><a href="#/about">About</a><a data-act="toast" data-msg="Contact page is not part of this prototype yet.">Contact</a><a data-act="toast" data-msg="Return policy page is not part of this prototype yet.">Returns</a><a data-act="toast" data-msg="Privacy policy page is not part of this prototype yet.">Privacy</a></div>
    </div></footer>`;
  }

  /* ---------- routing ---------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    return { route: a || "home", arg: b };
  }
  const titles = { home: "Home", shop: "Shop", product: "Station 150", accessories: "Accessories", about: "About", reviews: "Reviews", cart: "Cart", checkout: "Checkout", account: "My account" };
  let booted = false;
  function render(anim = true) {
    const { route, arg } = parse();
    let body = "";
    if (route === "home") body = L.home();
    else if (route === "shop") body = L.shop(ui.shop);
    else if (route === "product") body = L.product_(ui);
    else if (route === "accessories") body = L.accessories();
    else if (route === "about") body = L.about();
    else if (route === "reviews") body = arg ? L.post(arg) : L.reviews(ui.rev);
    else if (route === "cart") body = L.cart();
    else if (route === "checkout") body = L.checkout();
    else if (route === "account") body = ui.signedIn ? L.account(ui.tab) : L.login();
    else body = L.home();
    const key = route === "reviews" && arg ? "reviews/post" : route;
    app.innerHTML = (route === "checkout" ? checkoutHead() : nav(key)) + `<main class="fade">${body}</main>` + footer();
    document.title = `${titles[route] || "LOFT Gear"} · LOFT Gear prototype`;
    wire(anim);
    if (ui.pending) { const id = ui.pending; ui.pending = null; setTimeout(() => scrollToId(id), 50); }
    else if (anim) window.scrollTo(0, 0);
  }
  function scrollToId(id) { const el = document.getElementById(id); if (el) { const y = el.getBoundingClientRect().top + scrollY - 90; window.scrollTo({ top: y, behavior: "smooth" }); } }
  const go = (r) => { location.hash = "#/" + r; };

  /* ---------- scroll behaviors ---------- */
  let io, so;
  const stagger = ".grid,.insta,.specs,.vp,.pdp,.cartgrid,.feature,.split,.callout,.chapter__in";
  function mark(el, i = 0) { if (!el.classList.contains("reveal")) { el.classList.add("reveal"); el.style.setProperty("--d", Math.min(i, 6) * 80 + "ms"); } }
  function units(el) { const out = []; for (const c of el.children) { if (c.classList.contains("wrap")) out.push(...units(c)); else out.push(c); } return out; }
  function autoReveal() {
    $$("main > *").forEach((top) => {
      if (top.matches(".hero,.story,.marquee,.chapter")) return;
      if (top.tagName === "IMG") { mark(top); return; }
      units(top).forEach((u) => {
        if (u.matches(stagger)) [...u.children].forEach((c, i) => mark(c, i));
        else mark(u);
      });
    });
  }
  function wire(anim = true) {
    if (io) io.disconnect(); if (so) so.disconnect();
    if (anim) autoReveal();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((el) => (anim ? io.observe(el) : el.classList.add("is-in")));
    const hero = $("#hero"); if (hero) requestAnimationFrame(() => hero.classList.add("is-in"));
    const steps = $$(".step");
    if (steps.length) {
      so = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) {
          const i = +e.target.closest(".step").dataset.i;
          steps.forEach((s) => s.classList.toggle("is-on", +s.dataset.i === i));
          $$("#stage img").forEach((im) => im.classList.toggle("is-on", +im.dataset.i === i));
        }
      }), { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach((s) => so.observe(s.querySelector(".step__in") || s));
    }
    onScroll();
  }
  function onScroll() { const n = $("#nav"); if (n) n.classList.toggle("is-stuck", scrollY > 8); }
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- ui helpers ---------- */
  let tt;
  function toast(msg, linkText, href) {
    let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.innerHTML = msg + (linkText ? ` <a href="${href}" style="text-decoration:underline;margin-left:10px">${linkText}</a>` : "");
    t.style.pointerEvents = linkText ? "auto" : "none";
    t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 3200);
  }
  function modal(html, cls = "") {
    const m = document.createElement("div"); m.className = "modal " + cls; m.innerHTML = `<div class="modal__box">${html}</div>`;
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) m.remove(); });
    document.body.appendChild(m); return m;
  }
  const updateBag = () => { const n = $("#bag .bagn"); if (n) n.textContent = L.store.count() || ""; };
  const refreshSum = () => { const s = $("#sum"); if (!s) return; const r = parse().route; s.innerHTML = r === "checkout" ? L.checkoutSummary() : L.cartSummary(); const pb = $("#placebtn"); if (pb) pb.textContent = `Place order · ${L.money(L.store.total())}`; };

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const sc = e.target.closest("[data-scroll]");
    if (sc) {
      e.preventDefault(); const id = sc.dataset.scroll;
      $("#menu")?.classList.remove("is-open");
      if (sc.getAttribute("href") === "#/" && parse().route !== "home") { ui.pending = id; go(""); } else scrollToId(id);
      return;
    }
    const a = e.target.closest("[data-act]");
    if (a) { act(a, e); return; }
    const g = e.target.closest("[data-go]");
    if (g && g.dataset.go) { go(g.dataset.go); }
  });

  function act(el, e) {
    const d = el.dataset;
    switch (d.act) {
      case "toast": toast(d.msg); break;
      case "add": {
        e.stopPropagation();
        const qty = d.qty ? +$("#" + d.qty).textContent : 1;
        L.store.add(d.id, qty, d.color ? L.store.get().color : null);
        updateBag(); toast(`${L.product(d.id).name} added to your bag.`, "View bag", "#/cart"); break;
      }
      case "notify": toast("Thanks. We will let you know when it is available."); break;
      case "uc": $$('[data-act="uc"]').forEach((b) => b.classList.toggle("is-on", b === el)); $("#ucgrid").innerHTML = L.ucGrid(d.tab); break;
      case "filter": ui.shop = d.f; render(false); break;
      case "rfilter": ui.rev = d.f; render(false); break;
      case "gifts": ui.shop = "gifts"; go("shop"); if (parse().route === "shop") render(); break;
      case "color": L.store.setColor(d.c); $$(".sw button").forEach((b) => b.classList.toggle("is-on", b.dataset.c === d.c)); $$("#colorname").forEach((n) => (n.textContent = d.c)); break;
      case "gal": ui.gal = +d.i; $("#galmain").src = $("img", el).src; $$(".gal__thumbs button").forEach((b) => b.classList.toggle("is-on", b === el)); break;
      case "pqty": ui.qty = Math.max(1, (ui.qty || 1) + +d.d); $("#pq").textContent = ui.qty; break;
      case "cqty": { const row = L.store.get().cart.find((i) => i.key === d.k); L.store.setQty(d.k, row.qty + +d.d); updateBag(); render(false); break; }
      case "remove": L.store.remove(d.k); updateBag(); render(false); break;
      case "coupon": {
        const v = $("#coupon").value;
        if (L.store.setCoupon(v)) { toast("Coupon applied."); parse().route === "cart" ? render(false) : refreshSum(); } else toast("That code is not valid. Try LOFT10.");
        break;
      }
      case "survey": {
        el.classList.toggle("is-on");
        const on = $$("#survey .chip.is-on").length > 0;
        const was = L.store.get().survey; L.store.setSurvey(on); refreshSum();
        if (on && !was) toast("Survey discount applied (placeholder 5%).");
        break;
      }
      case "pm": $$("[data-body]").forEach((b) => (b.style.display = el.closest("div").querySelector("[data-body]") ? "" : "none")); break;
      case "place": {
        const f = $("#coform"); const emp = $$("input[placeholder='you@example.com']", f)[0];
        const o = L.store.placeOrder(); ui.signedIn = true; sessionStorage.setItem("loft-in", "1"); ui.tab = "Orders"; updateBag();
        go("account"); toast(`Order ${o.n} placed. This is a prototype, no payment was taken.`); break;
      }
      case "atab":
        if (d.t === "Log out") { ui.signedIn = false; sessionStorage.removeItem("loft-in"); ui.tab = "Dashboard"; render(false); toast("Signed out."); }
        else { ui.tab = d.t; render(false); }
        break;
      case "search": search(); break;
      case "menu": { const m = $("#menu"); const open = m.classList.toggle("is-open"); el.innerHTML = open ? ICON_CLOSE : ICON_MENU; el.setAttribute("aria-expanded", open); break; }
      case "custom":
        modal(`<h3 class="display h-m">Custom orders</h3><p class="muted" style="margin:0">Team logos, names and custom runs. Tell us what you need.</p>
          <label class="field">Team or company<input></label><label class="field">Quantity<input type="number" value="10"></label><label class="field">Email<input></label>
          <button class="btn btn--red btn--block" data-close data-act="toast" data-msg="Request sent. This is a prototype.">Send request</button>`); break;
    }
    if (d.go) go(d.go);
  }

  // login/register buttons carry data-go but also need to sign in
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".cardbox .btn[data-go='account']");
    if (b) { ui.signedIn = true; sessionStorage.setItem("loft-in", "1"); ui.tab = "Dashboard"; }
  }, true);

  function search() {
    const items = [...L.products.map((p) => [p.name, "product", L.money(p.price || 0)]), ["Reviews", "reviews", ""], ["About", "about", ""], ["Accessories", "accessories", ""]];
    const m = modal(`<input id="q" placeholder="Search products and pages" autofocus style="padding:16px;border:1px solid var(--bd);background:var(--bg);width:100%;font-size:18px"><div id="res" style="display:flex;flex-direction:column"></div>`, "search");
    const res = $("#res", m);
    const draw = (q = "") => (res.innerHTML = items.filter((i) => i[0].toLowerCase().includes(q.toLowerCase())).map((i) => `<a href="#/${i[1]}" data-close style="padding:14px 0;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between"><span>${i[0]}</span><span class="muted">${i[2]}</span></a>`).join("") || '<p class="muted">No matches.</p>');
    draw(); $("#q", m).addEventListener("input", (e) => draw(e.target.value)); setTimeout(() => $("#q", m).focus(), 30);
  }

  addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".modal").forEach((m) => m.remove()); });
  addEventListener("hashchange", () => { $$(".modal").forEach((m) => m.remove()); render(); });

  /* ---------- boot ---------- */
  const sw = document.createElement("div"); sw.className = "sw-theme";
  sw.innerHTML = `<span>Theme</span>` + Object.entries(L.themes).map(([k, n]) => `<button data-t="${k}" title="${n}">${k.toUpperCase()}<i style="font-style:normal;font-weight:500"> ${n}</i></button>`).join("");
  document.body.appendChild(sw);
  sw.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setTheme(b.dataset.t); });
  setTheme(getTheme(), false);
  if (!location.hash) history.replaceState(null, "", location.pathname + location.search + "#/");
  render();
  booted = true;
})(window.LOFT);
