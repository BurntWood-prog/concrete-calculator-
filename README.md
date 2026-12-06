# Concrete Volume & Waste Factor Calculator

A self-contained concrete quantity calculator for contractors, builders and DIY
pourers. Single HTML file, no dependencies, no build step, no server required.

Calculates cubic yards, cubic feet and cubic metres for slabs, continuous
footings, round columns, tube forms and steps — then applies a waste factor,
converts to bags of concrete, and estimates material cost.

---

## What's included

```
concrete-calculator/
├── index.html              ← the entire product (HTML + CSS + JS, one file)
├── README.md               ← this file
├── LICENSE.md              ← the licence you grant buyers
├── LISTING.md              ← marketplace copy, ready to paste
└── .github/workflows/
    └── deploy.yml          ← optional: publish to GitHub Pages
```

`index.html` is the whole application. There is nothing to compile and nothing
to install. Open it in a browser and it works.

---

## Quick start

**To test it:** double-click `index.html`. It opens in your browser and runs.

**To deploy it:** upload `index.html` to any web host — Netlify drop, Cloudflare
Pages, GitHub Pages, cPanel, a folder on your own domain. There is no backend,
no database and no API key.

**To embed it in an existing site:** copy the `<div class="wrap">` block and the
`<script>` block into your page, and include the `<style>` block. It is
self-contained and uses no global names.

---

## Features

- **Five shapes** — slab/pad/wall, continuous footing, round column, tube form
  (with a count), and steps
- **Waste factor** — 0%, 5%, 10%, 15% or 20%, applied to the measured volume so
  the exact and with-waste figures stay comparable
- **Four units** — cubic yards, cubic feet and cubic metres shown side by side,
  exact and with waste
- **Bag conversion** — 80 lb and 60 lb bags, rounded up, using the standard
  yields of 0.60 ft³ and 0.45 ft³
- **Cost estimate** — optional price per cubic yard
- **Smart warnings** — flags short-load fee territory under 10 yd³, suggests
  bagged concrete below 1 yd³, warns when no waste allowance is set, and
  cautions when steps are thin treads rather than a solid staircase
- **Copy result** — one button copies a plain-text summary for an order or a
  quote
- **Mobile-first** — designed on a phone in one hand at the job site, and
  responsive up to desktop
- **No tracking, no cookies, no external requests** — nothing calls out to a
  third-party server

---

## The calculation, stated plainly

Worth knowing, because buyers ask and because it is the reason the tool can be
trusted:

| Shape | Formula |
|---|---|
| Slab / pad / wall | length × width × thickness |
| Continuous footing | total length × width × depth |
| Round column | π × (diameter ÷ 2)² × height |
| Tube form | π × (diameter ÷ 2)² × depth × count |
| Steps | Σ (width × run × rise × step number) — solid staircase method |

Conversions: **1 yd³ = 27 ft³**, **1 m³ = 1.30795 yd³**.
Bag yields: **80 lb ≈ 0.60 ft³**, **60 lb ≈ 0.45 ft³**.

Steps are calculated as a solid staircase — each step poured to its own full
height, which is correct when step 3 sits on top of steps 1 and 2. The tool
warns the buyer when their case is thin treads over a base instead, because that
figure would overstate the volume.

---

## Customising it

Everything visual sits in the `:root` block at the top of the `<style>` section.
Change the two brand colours there and the whole tool follows:

```css
--brand:#8a4b1f;    /* headings, buttons, primary colour */
--brand2:#b5651d;   /* hover state */
```

To add a shape, add an `<option>` to the `#shape` select, a matching
`<div class="shape-fields" id="f-yourname">` block of inputs, an entry in the
`SHAPES` object in the script, and a branch in `exactFt3()`.

To change the waste presets, edit the `<option value="...">` values in the
`#waste` select. The percentage is read directly from the option value.

---

## Honest limitations

State these to buyers rather than hiding them — a calculator that overpromises
gets refunded.

- It does **not** account for over-excavation, subgrade settlement, form
  deflection, spillage during pumping, or reinforcement displacing volume.
- Bag yields are the manufacturers' standard published figures; actual yield
  varies with mix and moisture.
- Footer depth for footings must include any local frost-depth requirement,
  which the tool does not know.
- It is an estimating tool, not an engineering tool. Critical and commercial
  pours should have quantities confirmed by a supplier or engineer.

The footer in the page says this in short form. Leave it there.

---

## Support and updates

The buyer gets a licence to use and modify the file for their own and their
clients' projects. See `LICENSE.md` for the exact terms.
