# Phnom Penh 06:30

An interactive zine about Cambodia's early mornings. Browse and stamp field notes, save a route, and print or copy a ticket. The app saves your edition, currency, stamps, stops, checklist, and passenger name in your browser.

## Development

Use Node.js 20.19+ within the Node 20 release line, or Node.js 22.12+.

```sh
npm ci
npm run dev
```

Run `npm run lint` to lint the project. Run `npm run build` to create a production build in `dist/` and `npm run preview` to serve that build locally.

## Where to make changes

| Area | Location |
| --- | --- |
| Cover, morning checklist, and Khmer phrases | `src/features/cover/` |
| Field-note content, filters, and details | `src/features/field-notes/` |
| Route presets, ticket controls, and preview | `src/features/ticket/` |
| Header, Phnom Penh clock, and footer | `src/layout/` |
| Browser storage and clipboard feedback | `src/hooks/` |
| Seasonal palettes and krama patterns | `src/theme.js` |
| Global typography, animations, and print styles | `src/styles.css` |

`src/App.jsx` connects the three views and owns the state they share.
