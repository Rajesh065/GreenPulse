# GreenPulse AI — Carbon Intelligence Platform

A fully interactive, modern web application demonstrating AI-powered carbon footprint tracking, reduction insights, and a verified offset marketplace.

## Features

- **Landing page** with hero, stats, features, and how-it-works
- **Dashboard** with KPI cards, interactive charts (Chart.js), recent activity feed, and AI tips
- **Activity Tracker** — log transport, energy, food, waste, shopping, and air travel with instant CO₂e estimation
- **Offset Marketplace** — browse projects, open purchase modal, confirm simulated purchases
- **AI Insights** — personalized recommendations, goal progress, priority actions, refreshable tips
- **Dark / Light mode** toggle with persistence
- **Responsive navigation** (desktop + mobile menu)
- **Modals, toasts, forms, progress bars** — all interactive without errors
- **LocalStorage** persistence for logged activities

## Tech Stack (Latest / Modern)

- Semantic HTML5
- Modern CSS (Custom Properties, Grid, Flexbox, backdrop-filter, color-mix, dark mode via `data-theme`)
- Vanilla JavaScript (no framework required for this demo)
- Chart.js 4 for visualizations
- Google Fonts (Inter)
- Fully client-side — works offline after first load (except CDN assets)

## How to Run

1. Unzip the archive
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari)
3. Or serve with a simple static server:

```bash
npx serve .
# or
python -m http.server 8000
```

Then visit http://localhost:3000 (or 8000).

## Navigation & Interactions

- All navbar and sidebar links navigate correctly between pages
- Theme toggle works on every page and remembers preference
- Mobile hamburger menu opens/closes properly
- Forms validate and show toast feedback
- Charts render on the Dashboard
- Marketplace cards open a purchase modal; confirm shows success toast
- “Refresh” and “Generate New” buttons update AI content
- Escape key and overlay click close modals

## Domain & Real-World Value

GreenPulse addresses a real need: accessible, actionable carbon accounting for individuals and teams. The same patterns scale to enterprise ESG reporting, Scope 1–3 inventories, and integration with carbon registries.

## Note on Scale

This is a complete, polished, working demonstration application. A production system with backend services, real emission-factor databases, authentication, payment processing, registry integrations, and full test suites would naturally grow into tens or hundreds of thousands of lines of code across multiple repositories. The architecture and UX patterns shown here are designed to support that growth.

## License

Demo / educational use.
