# LOFT Gear website prototype

Clickable HTML prototype of the three Figma directions, with a theme switcher.
Plain HTML, CSS and JavaScript. No build step, so it runs on GitHub Pages as is.

Figma: https://www.figma.com/design/jAjlZZNW4xBc0QqW0T0gQz/LOFT-Gear

## Themes

| Theme | Direction | Switch with |
|---|---|---|
| A | Field Editorial | `?theme=a` |
| B | Technical Spec | `?theme=b` |
| C | Expedition Bold | `?theme=c` |

Use the pill at the bottom right of any page, or deep link: `https://<user>.github.io/<repo>/?theme=c#/product`.
The choice is remembered in the browser.

## Pages

Home, Shop, Product (Station 150), Accessories, About, Reviews archive, Review post,
Cart, Checkout, Account (login and dashboard). Routes are hash based (`#/shop`, `#/reviews/camera-kit-packed`),
so no server rules are needed.

## What works

- Add to bag from product, shop and accessory cards. Cart persists across refreshes and theme switches.
- Cart quantity, remove, coupon (try `LOFT10`), totals.
- Checkout with the "How will you use your bag?" survey discount (placeholder 5%), then Place order,
  which creates an order in the account dashboard. No payment is taken.
- Login and register buttons sign you in (no real auth). Log out is in the account menu.
- Scroll-driven Carry / Open / Stand / Work story on the home page.
- Fun / Work use case tabs, review filters, shop filters, search, custom orders modal.

Anything not designed yet (Mil / Tac page, Contact, Setup guide, Patents, Returns, Privacy) shows a short note.
Reset the demo state by clearing site data, or run `localStorage.clear()` in the console.

## Run locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173

## Publish on GitHub Pages

1. Create a repo and push this folder as the repo root.
2. Settings, Pages, Build and deployment: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Wait a minute. The site is at `https://<user>.github.io/<repo>/`.

All paths are relative, so it works from the repo subpath. `.nojekyll` is included.

## How the themes map to Figma

`css/themes.css` mirrors the Figma **Theme** variable collection (bg/page, bg/alt, bg/inverse, text/*,
accent/*, border/default, font/*). Change a token there and every page follows, the same way a Figma mode swap does.
In the WordPress build these become Elementor global colors and fonts.

## Files

```
index.html          shell and font loading
css/themes.css      design tokens per theme
css/base.css        layout and components
js/data.js          products, posts, themes
js/store.js         cart and session (localStorage)
js/pages.js         page templates
js/app.js           router, events, theme switcher
assets/             logos and photos exported from Figma
```

## Notes

- Copy, reviews, names and the Scout comparison are placeholder content from the Figma file.
- The Scout photo is the Station 150, and the Scout price is not set.
- Photos are the LOFT Drive and loftgear.com assets used in Figma, resized for the web.
