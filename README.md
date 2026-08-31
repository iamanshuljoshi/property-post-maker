Creative Studio — Property Post Maker

A client-side React + Vite app that turns four property details into a ready-to-share, downloadable property creative (PNG) — instantly, in the browser. No backend, no database, no auth.

Live demo: https://property-post-maker-orcin.vercel.app/


What it does

Fill in four fields and watch the creative update instantly on the right:

Property & Type — e.g. 4 BHK Luxury Villa, Ansal Golf City
Location — e.g. Sushant Golf City, Lucknow
Price — e.g. ₹2.5 Cr onwards
Highlights — e.g. 3000 sq.ft · Corner plot · Ready to move

Every generated post automatically includes:

A brand strip / logo (AJ monogram + agency name)
A fixed contact line (agent name + phone/email)
A clean, professional real-estate visual hierarchy

Click Download Post to export just the creative — not the surrounding editor UI — as a crisp, high-resolution PNG (3x pixel density), ready to post on Instagram or WhatsApp.

Highlights
⚡ Instant live preview as you type — no submit button, no lag
🖼️ One-click high-quality PNG export via html-to-image
📱 Fully responsive — desktop split-screen layout, mobile stacked layout
🛡️ Safe against long text — titles/prices clamp gracefully, locations truncate, highlight chips wrap — nothing overflows the card
✨ Polished empty-state placeholders before you start typing
🚫 No backend, no database, no auth, no external API — 100% client-side
Tech stack
React 19 + Vite
html-to-image for PNG export
Plain CSS with design tokens (no framework)
oxlint for linting
Run it locally
bash
npm install
npm run dev

Open the printed local URL. Type into the four fields on the left and the card on the right updates instantly.

Build for production
bash
npm run build

Output goes to dist/. Preview the production build locally with:

bash
npm run preview
Project structure
src/
  components/
    AppHeader.jsx         top app bar
    InputForm.jsx          four-field entry form
    FormField.jsx           reusable labeled input/textarea
    PropertyCard.jsx        the creative itself (composes the pieces below)
    BrandStrip.jsx           fixed logo/brand strip
    ContactLine.jsx          fixed contact line (name + phone/email)
    DownloadButton.jsx       PNG export trigger
    LivePreviewBadge.jsx     "Live preview" status pill
  styles/
    variables.css           design tokens (color, type, spacing)
    reset.css                minimal base reset
    app.css                  layout + component styles
  utils/
    constants.js              brand info, empty form state, highlight parsing
    downloadPng.js             html-to-image export helper
  App.jsx                     split-screen shell wiring form + preview together
Notes
Brand identity (agent name, agency name, contact line) is fixed in src/utils/constants.js — edit it there if the contact details change.
PNG export captures only the .creative node, so the download is always just the finished post, never the editor chrome around it.
Deployment

Deployed on Vercel. Any push to the connected branch triggers a new build automatically — npm run build output (dist/) is served as a static site.

License

Built for internal/personal use — no license restrictions specified
