# Creative Studio — Anshul Joshi Properties

A client-side React + Vite app that turns four property details into a
ready-to-share, downloadable property creative (PNG). No backend, no
database, no auth — everything runs in the browser.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL. Type into the four fields on the left
(Property & type, Location, Price, Highlights) and the card on the right
updates instantly. Once all four fields are filled, **Download PNG**
exports the card at high resolution.

## Project structure

```
src/
  components/
    InputForm.jsx       four-field entry form
    FormField.jsx        reusable labeled input/textarea
    PropertyCard.jsx     the creative itself (composes the pieces below)
    BrandStrip.jsx       fixed logo/brand strip
    ContactLine.jsx      fixed contact line (name + phone/email)
    DownloadButton.jsx   PNG export trigger
  styles/
    variables.css        design tokens (color, type, spacing)
    reset.css             minimal base reset
    app.css               layout + component styles
  utils/
    constants.js          brand info, empty form state, highlight parsing
    downloadPng.js         html-to-image export helper
  App.jsx                  split-screen shell wiring form + preview together
```

## Notes

- Brand identity (agent name, agency name, contact line) is fixed in
  `src/utils/constants.js` — edit it there if the contact details change.
- PNG export uses `html-to-image` at 3x pixel density for a crisp,
  print-ready file.
