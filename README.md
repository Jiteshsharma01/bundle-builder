**Live demo:** [https://bundle-builder-jitesh.vercel.app](https://bundle-builder-jitesh.vercel.app/)
# Bundle Builder

A two-column security system configurator built as a React prototype. The left side walks you through four steps of product selection; the right side updates live as you build.

---

## Running it

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The builder loads pre-populated with a sample configuration matching the design.

To build for production:

```bash
npm run build
npm run preview
```

Output goes to `/dist` — deploy anywhere that serves static files (Vercel, Netlify, S3, GitHub Pages).

---

## What's in here

```
src/
  data/
    products.js       Product data as JS exports (used by the app)
    products.json     Same data as JSON (included as a deliverable artifact)
  hooks/
    useStore.js       All state — selections, quantities, totals, accordion step
    usePersistence.js localStorage helpers and the save-confirmation toast
  components/
    Builder.jsx       Four-step accordion (left column)
    StepHeader.jsx    Step row — label, icon, "N selected" count, chevron
    ProductCard.jsx   Card with badge, image, variants, stepper, price
    ReviewPanel.jsx   Live summary panel (right column)
  App.jsx             Layout shell
  index.css           Tailwind directives, reduced motion, focus-visible styles

public/
  images/             Product images (PNG, 68×68px)
    small_img/        Per-variant chip thumbnails (PNG, 16×16px)
```

---

## Adding real product images

Images are referenced by path in `src/data/products.js`. Drop your PNGs into `public/images/` and they'll be picked up automatically — no component changes needed.

```
public/images/
  Wyze_Cam_v4.png
  Wyze_Cam_Pan_v3.png
  Wyze_Cam_Floodlight_v2.png
  Wyze_Duo_Cam_Doorbell.png
  Wyze_Battery_Cam_Pro.png
  Wyze_Sense_Motion_Sensor.png
  Wyze_Sense_Hub.png
  Wyze_Sense_Entry_Sensor.png
  Wyze_MicroSD_Card.png
  Wyze_MicroSD_Card_128.png
  Wyze_Outdoor_Power_Adapter.png
  planImg.png
  small_img/
    Wyze_Cam_v4_white.png
    Wyze_Cam_v4_grey.png
    Wyze_Cam_v4_black.png
    Wyze_Cam_Pan_v3_white.png
    Wyze_Cam_Pan_v3_black.png
    Wyze_Cam_Floodlight_v2_white.png
    Wyze_Cam_Floodlight_v2_black.png
    Wyze_Battery_Cam_Pro_white.png
    Wyze_Battery_Cam_Pro_black.png
```

Any product still missing an image will fall back gracefully — the `<img>` element just shows broken until you drop the file in.

---

## Decisions worth knowing about

**Single state hook, no external library.** Everything lives in `useStore` — open step, selections, active variants, derived totals. Plain `useState` and `useMemo`. I didn't reach for Zustand or Redux because the state shape is shallow enough that prop-drilling one `store` object stays readable, and it keeps the dependency count low.

**Variant quantities are tracked independently.** If you add 2 White cameras then switch the chip to Black, the stepper shows 0 (Black's count) but the 2 White units stay in state and appear as their own line in the review panel. You shouldn't lose work just by browsing colour options.

**Auto-save on every change.** The spec asks for explicit "Save my system for later" persistence. I also write to `localStorage` on every quantity change so nothing is ever lost if the user forgets to click save. The button still exists and shows a toast — it just does a redundant write, which is harmless.

**Data in JS, mirrored to JSON.** `src/data/products.js` exports plain objects rather than loading a JSON file at runtime. This keeps the prototype simple — no loading states, no fetch errors. `src/data/products.json` is included as a static artifact for the deliverable requirement. Swapping to a real API would just mean replacing the `products.js` imports in `useStore` with a `useEffect` + `fetch`.

**Horizontal card scroll on desktop.** The Figma puts cameras in a single horizontal row, not a grid. I matched that with `overflow-x: auto` and CSS scroll snap so cards click into place as you scroll. On mobile they stack vertically.

**Pricing is unit × quantity.** The Figma mockup shows totals that don't cleanly reduce to unit × qty — likely a bundle discount baked into the static design. I went with correct arithmetic. Real bundle discounts would be applied server-side anyway.

**Card layout is horizontal.** Image on the left (68×68px), all content on the right — name, description, Learn More, colour chips, stepper + price. The active variant's image replaces the main image when a colour chip is selected, so you can see White vs Black before adding to cart.

---

## What I didn't finish

**Plan step should use radio selection.** Plans are mutually exclusive — you pick one, not stack multiples. The current implementation works (qty stepper, add one plan), but the interaction model doesn't clearly communicate that you're choosing between options. Ideally the step would use radio-card selection instead of quantity steppers.

**No unit tests.** The variant quantity tracking and the derived `reviewItems` logic in `useStore` are the most complex parts of the app and the most likely place for a subtle bug to hide. A proper test suite would cover at least those two things.

**Checkout goes nowhere.** As specified, the Checkout button fires an `alert()`. A real integration would POST the selections object to a cart or order API.

**Keyboard navigation on the horizontal scroll row** could be improved. Keyboard users can tab into the row and navigate cards, but there's no arrow-key handler to scroll the container. Adding left/right arrow key support to the card container would make it fully keyboard-accessible without a mouse or trackpad.
