# little-lemon-repo

![figma-mockup](./little-lemon-app/src/assets/mock/Little%20Lemon%20Mockup.png)

[Figma prototype preview](https://www.figma.com/proto/JXGuTtbLSiUPafRybIWoYU/Little-Lemon-Restaurant-Wireframes?node-id=30-67&t=Pz3RgUYHUjVaoqkn-1)

Little Lemon SPA website Meta Front-end capstone project

Each section of the page is its own component, and each component has its own matching `.css` file right next to it — so it's easy to find and edit the styles for one section without touching the others.

## Folder structure

```
little-lemon/
├── public/
│   └── index.html        ← loads the Google Fonts used in the design
├── src/
│   ├── components/
│   │   ├── Header.jsx / Header.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── Specials.jsx / Specials.css
│   │   ├── Testimonials.jsx / Testimonials.css
│   │   ├── About.jsx / About.css
│   │   └── Footer.jsx / Footer.css
│   ├── App.jsx            ← puts all the sections together in order
│   ├── index.css          ← global reset + shared .btn styles
│   └── index.js           ← entry point, renders <App /> into the page
└── package.json
```

## How it works

- `index.js` is the starting point. It renders `<App />` into the
  `<div id="root">` in `public/index.html`.
- `App.jsx` just imports and lists each section component in order:
  `Header`, `Hero`, `Specials`, `Testimonials`, `About`, `Footer`.
- Each component is a plain function that returns JSX — no props, no
  state, nothing fancy. All the text is hardcoded directly inside the
  component so it's easy to read top-to-bottom and see exactly what
  will show up on the page.
- Every component imports its own CSS file (e.g. `Hero.jsx` imports
  `Hero.css`). That CSS is scoped by naming convention only (plain
  CSS, not CSS Modules), so class names like `.hero-inner` are unique
  to that section — just keep class names specific to avoid clashes
  if you add more components later.
- `index.css` holds the CSS reset (removing default margins, etc.) and
  the `.btn` / `.btn-primary` button styles, since the yellow button
  is reused in the Header, Specials, and Footer sections.

## Running it

```bash
npm install
npm start
```

This uses Create React App (`react-scripts`), so `npm start` opens the
site at `http://localhost:3000`.

## Notes

- Images are placeholder photos from picsum.photos — swap the `src`
  URLs in `Hero.jsx`, `Specials.jsx`, and `About.jsx` for real photos
  whenever you have them.
- The layout is responsive: the grid columns stack on smaller screens
  (see the `@media` queries at the bottom of each CSS file).

## The Reservations page (new)

This project now also has a Reservations page, wired together with
Formik, Context, and several hooks. Every relevant line has an inline
comment explaining *why* it's there — start with `ReservationContext.js`
and read the files in this order to follow the data flow:

1. **`src/context/ReservationContext.js`** — creates the "shared data
   box" (Context) that holds two pieces of state (`availableTimes`,
   `reservations`) and two functions to update them
   (`updateTimesForDate`, `addReservation`). Wrapped around the whole
   app in `App.jsx`.
2. **`src/App.jsx`** — wraps everything in `<ReservationProvider>` and
   holds one `useState` (`page`) to decide whether to show the
   homepage or the Reservations page — a simple stand-in for a router.
   Passes `page` and `setPage` down to `Header` as props.
3. **`src/components/Header.jsx`** — receives `currentPage` and
   `onNavigate` as props. Clicking "Home" or "Reservation" calls
   `onNavigate(...)`, which is really App's `setPage` — this is how a
   child component can change state that lives in its parent.
4. **`src/components/Reservations.jsx`** — the "page" component. Holds
   one `useState` (`confirmedReservation`). Passes a `handleBooked`
   function down to `BookingForm` as a prop, and conditionally renders
   `ConfirmationBanner` once a booking succeeds.
5. **`src/components/BookingForm.jsx`** — the form itself. Uses:
   - **Formik** (`useFormik`) for field values, validation, and submit
     handling — no need for one `useState` per field.
   - **`useContext`** to read `availableTimes` and call
     `updateTimesForDate` / `addReservation` from the Context.
   - **`useRef`** to grab the date `<input>` DOM node directly.
   - **`useEffect`** (x2): one to auto-focus the date field on mount,
     one to refresh available times whenever the chosen date changes.
   - **props**: receives `onBooked` from `Reservations.jsx` and calls
     it once the form submits successfully.
6. **`src/components/ConfirmationBanner.jsx`** — a simple "dumb"
   component. Receives a `reservation` object via props and displays
   it; uses `useRef` + `useEffect` together to scroll itself into view
   when it appears.

### Why `useCallback` shows up in the Context file

`updateTimesForDate` and `addReservation` are wrapped in `useCallback`
inside `ReservationContext.js`. This isn't one of the hooks you asked
for, but it's there to solve a real problem: `BookingForm`'s second
`useEffect` depends on `updateTimesForDate`. Without `useCallback`,
that function would be rebuilt fresh on every render, so React would
think the dependency changed on every render too — causing the effect
to fire in an infinite loop. `useCallback` keeps the same function
reference across renders so the effect only re-runs when it's actually
supposed to (when the date changes). Worth reading the comments in
`ReservationContext.js` for the full explanation.

### Try it yourself

Run the app (`npm install` then `npm start`), click **Reservation** in
the nav bar, and:

- Notice the date field is already focused when the page loads
  (Effect #1 in `BookingForm.jsx`).
- Pick a date and watch the time dropdown options change
  (Effect #2, driven by the Context function).
- Submit the form and watch the confirmation banner appear and scroll
  into view (the `useRef` + `useEffect` pair in `ConfirmationBanner.jsx`).