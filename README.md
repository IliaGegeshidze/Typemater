# Typemaster

Responsive landing page built with **React 19**, **TypeScript** and **Tailwind CSS v4** (Vite).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview
```

## Structure

```
src/
  components/   Header, Hero, Gallery, Features, FeatureCard, Footer, Button, Picture
  data.ts       feature content
  types.ts      Feature interface
public/images/  logo, icons, photos (-mobile / -tablet / desktop variants)
```

- Mobile-first layout, breakpoints: `md` 768px (tablet), `lg` 1024px (desktop).
- Brand colors and the Barlow font are defined in `src/index.css` (`@theme`).
- `Picture` serves the right image size per viewport; the hero image is high priority, the rest lazy-load.
