# TanStack Router Demo

A scaffold for exploring TanStack Router patterns. See [PATTERNS.md](./PATTERNS.md) to learn more about the patterns implemented in this project. 

Built with:
- **React 19** + **TypeScript**
- **Vite** (build tool)
- **TanStack Router** — file-based routing via `@tanstack/router-plugin`
- **TanStack Query** — async data fetching with mock helpers
- **DaisyUI** + **Tailwind CSS** — component-level styling
- **React Hook Form** + **Zod** — form handling and schema validation

## Getting started

```bash
npm install
npm run dev
```

## "Production" setup

```bash
npm run build
```

Building makes the route splitting behavior visible. Open [dist/assets](./dist/assets) to see the chunks.

Of course, this app is not meant to be used in a production environment.
