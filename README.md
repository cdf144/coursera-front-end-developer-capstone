# Little Lemon - Coursera Front-End Developer Capstone

## Tech Stack

- **React 19** + **TypeScript** with **React Router** for client-side routing
- **Vite Plus+** (`vp`) for dev server, build, linting, formatting, type checking, and tests
- **Vitest** + **Testing Library** + `happy-dom` for unit and component tests
- Plain CSS with custom properties, responsive layout, and accessible keyboard/focus states

## Project Structure

- `src/pages`: route-level pages (home, booking, confirmed, help, placeholder pages)
- `src/components`: reusable UI (`Header`, `Nav`, `Footer`, `CallToAction`, `Specials`, `BookingForm`, `Dropdown`, …)
- `src/lib`: navigation links, booking helpers, form validation, and in-memory booking storage
- `src/App.css`, `src/index.css`: layout, theme tokens, and responsive styles

## Quick Start

Requires **Node.js 24+** and **npm 11+**. The booking form also needs an internet connection because the course-provided `fetchAPI` / `submitAPI` script is loaded from a CDN in `index.html`.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build and Preview

```bash
npm run build    # Type-check, then build for production into dist/
npm run preview  # Serve the production build locally
```

### Tests and Checks

```bash
npx vp test      # Run the Vitest test suite
npm run lint     # Lint with Vite+ / Oxlint
npx vp check     # Format, lint, and type-check everything (use --fix to auto-fix)
```

If the global `vp` CLI is available, you can run `vp install`, `vp test`, `vp check`, `vp dev`, and `vp build` directly instead.
