window.LOFT = window.LOFT || {};
(function (L) {
  const img = (n) => `assets/img/${n}.jpg`;
  L.img = img;

  L.products = [
    { id: "station-150", name: "Station 150", price: 650, img: img("station-1"), fit: "contain",
      desc: "Rolling duffle · converts to 34\" workstation", cat: "station",
      colors: [["Dark Olive", "#4b5238"], ["Fire Red", "#dd2d1b"], ["Jet Black", "#161616"]] },
    { id: "packing-tote", name: "Packing Tote", price: 65, img: img("tote"), fit: "contain",
      desc: "Clips under the legs to convert instantly.", cat: "accessories" },
    { id: "pouch-set", name: "Modular Pouch Set", price: 65, img: img("pouches"), fit: "contain",
      desc: "3 pouches + 2 MOLLE panels for the mesh vent panel.", cat: "accessories" },
    { id: "pick-foam", name: "Pick Foam Kit", price: 75, img: img("foam"), fit: "cover",
      desc: "Custom-fit foam for tools and equipment.", cat: "accessories" },
    { id: "worksurface", name: "Locking Worksurface", price: null, img: img("station-3"), fit: "cover",
      desc: "A rigid, lockable work surface for the Station 150. Get notified.", cat: "accessories", soon: true },
  ];
  L.product = (id) => L.products.find((p) => p.id === id);

  L.posts = [
    { slug: "built-for-the-way-you-work", cat: "Press", date: "Nov 12, 2026", img: img("mountain-bike"),
      title: "Built for the way you actually work",
      excerpt: "How a rolling duffle became a field workstation, and why photographers and field crews keep reaching for it." },
    { slug: "a-workstation-that-rolls", cat: "Customer", date: "Nov 12, 2026", img: img("station-2"),
      title: "A workstation that rolls to the shoot", excerpt: "How one photographer replaced three cases with a single bag." },
    { slug: "camera-kit-packed", cat: "Field report", date: "Nov 5, 2026", img: img("camera"),
      title: "Camera kit, packed and ready", excerpt: "Pick foam and pouches keep lenses and strobes exactly where they belong." },
    { slug: "packing-for-the-plane", cat: "Customer", date: "Oct 29, 2026", img: img("jump"),
      title: "Packing for the plane", excerpt: "What fits, what stays dry, and how fast it opens." },
    { slug: "paintball-field-day", cat: "Field report", date: "Oct 21, 2026", img: img("paintball"),
      title: "A paintball field day, organized", excerpt: "Hoppers, masks and tools, packed once and ready to deploy." },
    { slug: "rolling-gear-for-jump-crews", cat: "Press", date: "Oct 14, 2026", img: img("skydiving"),
      title: "Rolling gear for jump crews", excerpt: "A look at the Station 150 on the flight line." },
    { slug: "on-set-van-to-stage", cat: "Customer", date: "Oct 7, 2026", img: img("van"),
      title: "On set, from the van to the stage", excerpt: "Loading the van and setting up a 34-inch bench in seconds." },
  ];

  L.orders = [
    { n: "#1031", date: "Oct 22, 2026", status: "Completed", total: 65 },
    { n: "#1042", date: "Nov 14, 2026", status: "Processing", total: 715 },
  ];

  L.themes = { a: "Field Editorial", b: "Technical Spec", c: "Expedition Bold" };
})(window.LOFT);
