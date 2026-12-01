/* Tiny cart + session store, persisted in localStorage so the prototype
   survives refreshes and theme switches. */
window.LOFT = window.LOFT || {};
(function (L) {
  const KEY = "loft-proto-v1";
  let s = { cart: [], orders: [], coupon: null, survey: false, color: "Dark Olive" };
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  L.store = {
    get: () => s,
    count: () => s.cart.reduce((a, i) => a + i.qty, 0),
    add(id, qty = 1, color) {
      const key = id + (color ? "|" + color : "");
      const row = s.cart.find((i) => i.key === key);
      if (row) row.qty += qty; else s.cart.push({ key, id, qty, color: color || null });
      save();
    },
    setQty(key, qty) {
      const row = s.cart.find((i) => i.key === key);
      if (!row) return;
      row.qty = Math.max(0, qty);
      s.cart = s.cart.filter((i) => i.qty > 0);
      save();
    },
    remove(key) { s.cart = s.cart.filter((i) => i.key !== key); save(); },
    subtotal() { return s.cart.reduce((a, i) => a + (L.product(i.id).price || 0) * i.qty, 0); },
    discount() {
      let d = 0;
      if (s.survey) d += Math.round(this.subtotal() * 0.05 * 100) / 100;
      if (s.coupon) d += Math.round(this.subtotal() * 0.1 * 100) / 100;
      return d;
    },
    total() { return Math.max(0, this.subtotal() - this.discount()); },
    setCoupon(code) {
      // Prototype only: "LOFT10" works. Real codes come from WooCommerce.
      if (String(code).trim().toUpperCase() === "LOFT10") { s.coupon = "LOFT10"; save(); return true; }
      return false;
    },
    setSurvey(v) { s.survey = !!v; save(); },
    setColor(c) { s.color = c; save(); },
    placeOrder() {
      const n = "#" + (1043 + s.orders.length);
      const o = { n, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), status: "Processing", total: this.total() };
      s.orders.unshift(o);
      s.cart = []; s.coupon = null; s.survey = false;
      save();
      return o;
    },
    reset() { s = { cart: [], orders: [], coupon: null, survey: false, color: "Dark Olive" }; save(); },
  };
  L.money = (n) => "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
})(window.LOFT);
