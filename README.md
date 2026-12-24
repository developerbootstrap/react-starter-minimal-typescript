# React Starter (Minimal, TypeScript)

A small, current React + TypeScript + Vite starter with routing, state management and tests already wired up. It has no backend, authentication or database, so you add only what your project needs.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

## Requirements

- Node.js 22.22.1 or newer
- npm 10 or newer

## Quick start

```bash
git clone https://github.com/developerbootstrap/react-starter-minimal-typescript.git my-app
cd my-app
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## What is included

| Area                 | Tool                                                              | Version |
| -------------------- | ----------------------------------------------------------------- | ------- |
| UI                   | [React](https://react.dev/)                                       | 19.3    |
| Language             | [TypeScript](https://www.typescriptlang.org/) (strict)            | 6.0     |
| Build and dev server | [Vite](https://vite.dev/)                                         | 8.4     |
| Routing              | [React Router](https://reactrouter.com/)                          | 8.5     |
| State                | [Zustand](https://github.com/pmndrs/zustand)                      | 5.1     |
| Tests                | [Vitest](https://vitest.dev/) + React Testing Library + happy-dom | 5.1     |
| Browser tests        | [Playwright](https://playwright.dev/) + axe-core                  | 1.66    |
| Quality              | ESLint 10, Prettier, Husky, lint-staged                           |         |

The app has a home page with a counter example backed by a Zustand store, an about page and a 404 page.

TypeScript is on 6.0 rather than 7.x because `typescript-eslint` does not support TypeScript 7 yet.

```
src/
├── components/   Reusable components and icons
├── router/       Route definitions
├── stores/       Zustand stores (counter example)
├── views/        Pages (Home, About, Not found)
├── test/         Test setup
├── App.tsx       Layout shared by all pages
└── main.tsx      Entry point
```

## Configuration

There is nothing to configure to run the starter. It reads no environment variables. Vite settings are in `vite.config.ts`, test settings in `vitest.config.ts`, and lint rules in `eslint.config.js`.

## Checks

| Command                                   | What it does                                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run check`                           | Type-check, lint, format check, test, build and e2e                                                    |
| `npm run typecheck`                       | Type-check without building                                                                            |
| `npm run lint` / `npm run lint:fix`       | Run ESLint / fix what it can                                                                           |
| `npm run format` / `npm run format:check` | Format with Prettier / check formatting                                                                |
| `npm test`                                | Run the tests once                                                                                     |
| `npm run test:coverage`                   | Run the tests with coverage (100% is required)                                                         |
| `npm run e2e`                             | Browser tests (Playwright) against the production build, desktop and mobile, with accessibility checks |
| `npm run e2e:install`                     | Download the Chromium browser used by the e2e tests                                                    |
| `npm run security:audit`                  | Run `npm audit`                                                                                        |
| `npm run build` / `npm run preview`       | Build to `dist/` / serve the production build locally                                                  |

A Husky pre-commit hook runs lint-staged on the files you commit. The CI workflow in `.github/workflows/ci.yml` runs the same checks on pull requests.

## Before you deploy

`npm run build` produces a static site in `dist/`. Host it on any static host. Because routing happens in the browser, configure the host to serve `index.html` for unknown paths. Security headers, such as a Content Security Policy, are set by your host, not by this starter.

## Contributing and support

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.
- Report security problems as described in [SECURITY.md](./SECURITY.md).
- Report bugs and request features in [GitHub Issues](https://github.com/developerbootstrap/react-starter-minimal-typescript/issues).
- Other help: https://developerbootstrap.com/support

## License

[MIT](./LICENSE). Part of [Developer Bootstrap](https://developerbootstrap.com).
