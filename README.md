# mkd-atlas

## About

Atlas is a web app for browsing and maintaining technical information about
apartment buildings (MKD) served by a maintenance district: an interactive
scheme of the district, floor plans down to individual rooms and equipment,
staff, service requests and documents.

> The repository is private. It contains only source code. No real data about
> buildings, residents, owners or staff is stored here.

## Status

Early development. The interface is built on mock data first. Real data will
be added only after authentication and secure storage are in place.

## Tech Stack

- React 19 and TypeScript (strict mode)
- Vite
- Eslint and Prettier

## Requirements

- Node.js (version in `.nvmrc`)

## Getting Started

```bash
git clone git@github.com:dmitriigorbunov1998/mkd-atlas.git
cd mkd-atlas
nvm use
npm ci
npm run dev
```

## Scripts

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the Vite dev server           |
| `npm run build`        | Type-check and build for production |
| `npm run preview`      | Preview the production build        |
| `npm run lint`         | Run ESLint                          |
| `npm run typecheck`    | Run the TypeScript compiler         |
| `npm run format`       | Format code with Prettier           |
| `npm run format:check` | Check formatting                    |
| `npm run test`         | Check testing                       |
| `npm run test:watch`   | Check watch testing                 |

## Notes

TypeScript is pinned to 6.0.x because `typescript-eslint` does not support
TypeScript 7 yet. Revisit when support is released.
