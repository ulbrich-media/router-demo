# TanStack Router – Demo & Best Practices

This project is a demo application built to showcase best practices and advanced patterns with [TanStack Router](https://tanstack.com/router). It was created as a companion to an internal Barcamp talk and Nuclino article on the topic.

The domain is intentionally simple (a product catalog) so that the focus stays on the router patterns rather than the business logic.

## Purpose

Most React applications underuse their router. Navigation is treated as a utility — something that moves you between pages — while actual application state (filters, dialogs, loading, auth) is managed ad-hoc in components via `useState`, context, or external stores.

This demo argues that the router is a structural layer of your application, and shows concretely what you gain by treating it as one.

## Stack

| Tool | Role |
|---|---|
| React 19 + TypeScript | UI framework |
| Vite | Build tool |
| TanStack Router | File-based, type-safe routing |
| TanStack Query | Server-state and data fetching |
| React Hook Form | Form state management |
| Zod | Schema validation (forms and search params) |
| DaisyUI + Tailwind CSS | Styling |

## Patterns demonstrated

See [`PATTERNS.md`](./PATTERNS.md) for a full technical breakdown of each pattern. At a high level:

- URL-driven filter and search state
- Validated and typed search params via Zod
- Dialogs opened and managed by routes rather than `useState`
- Navigation blocking for unsaved changes
- Route-level data loading, parameter validation, and auth guards
- Type-safe `<Link>` and `navigate()`
- Code splitting, preloading, and parallel data loading

## Running the project

```bash
npm install
npm run dev
```

## Related

- Nuclino article: *(link)*
- Barcamp talk slides/notes: *(link)*
