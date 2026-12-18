# Prime Solar frontend

React 19, Vite 7 and Tailwind CSS 4. Use Node 22.12+ or Node 24 and npm.

## Run locally

Run `npm ci` for a fresh checkout, then `npm run dev`. Open the URL printed by Vite. The root redirects signed-out visitors to `/login`.

**The default API is production.** Set `VITE_API_ORIGIN=http://localhost:5000` in `.env.local` to use the sibling backend on its default port. Restart Vite after changes. See [API integration](docs/api.md) for authentication, uploads and endpoint details.

## Build and check

- `npm run build` creates `dist/`, including a new offline cache and service worker.
- `npm run preview` serves that build locally.
- `npm test` compares the build with the sibling `../primesolar/` distribution in Chrome. It intercepts API requests, blocks remote resources and uses test data. Run `npm test -- login` for a quick check. The test uses the original default API origin.
- `npm run test:session` checks sign-in, staff access restrictions, persisted sessions, authorization headers and automatic logout on HTTP 401 with mocked responses.
- Deploy the contents of `dist/` at the domain root. Preserve the included Apache rewrite file or configure your host to serve index.html for frontend routes.

## Editing

Start with `src/App.jsx` for routing, `src/pages/Auth.jsx` for sessions, and `src/pages/DashboardLayout.jsx` for navigation. Route components and forms live in `src/pages/`. Tailwind theme settings, global rules and classes needed for dynamically constructed styles live in `src/styles/index.css`.

The production distribution had no source maps. JSX, component boundaries and names were reconstructed. Some short local names and compiler-generated expressions remain. The shared runtime in `src/vendor/` retains the distributed router, Axios, icons, charts, export libraries and shared helpers. React and React DOM come from npm. No original build files are needed at runtime.

