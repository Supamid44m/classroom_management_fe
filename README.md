# Classroom Management (Frontend)

A web app for managing classrooms and students. Built with React 19, TypeScript, Vite and Ant Design.

## Requirements

- **Node.js 22** (pinned in [.nvmrc](.nvmrc); Vite 8 requires Node >= 20.19 or >= 22.12)
- npm (bundled with Node)
- A backend API running at `http://localhost:3000` (default)

### Set up Node with nvm

```bash
nvm install   # installs the version from .nvmrc
nvm use       # switches to that version
node -v       # should print v22.x
```

## Installation

```bash
git clone <repo-url>
cd classroom_management_fe
npm ci        # or: npm install
```

## Environment

Copy the example file and adjust the values:

```bash
cp .env.example .env
```

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_BACKEND_URL` | Base URL of the backend API | `http://localhost:3000` |

> The code reads `VITE_BACKEND_URL` (Vite only exposes variables prefixed with `VITE_`). If unset, it falls back to `http://localhost:3000`.

## Running

### Development

```bash
npm run dev
```

Open http://localhost:5173. The dev server proxies `/v1` to `http://localhost:3000`.

### Build and preview

```bash
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the production build locally
```

### Lint

```bash
npm run lint
```

## Docker

```bash
docker build -t classroom-fe --build-arg VITE_BACKEND_URL=http://localhost:3000 .
docker run -p 8080:80 classroom-fe
```

Open http://localhost:8080. `VITE_BACKEND_URL` is inlined at build time, so pass it with `--build-arg`.

## Project Structure

```
src/
├── api/         # axios instance and classroom / student / master data APIs
├── components/  # shared components (table, forms, modals, sidebar)
├── hooks/       # custom hooks
├── pages/       # ClassroomPage, StudentPage
└── types/       # TypeScript types
```
