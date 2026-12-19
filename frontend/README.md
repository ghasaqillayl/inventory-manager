# Inventory Manager — Frontend

A minimal **Svelte + TypeScript** single-page app that will provide the UI for
managing products, stock, orders, reordering and analytics.

> **Status:** scaffolding + a fully working **Products** page. The Products page
> is the reference example — copy its patterns to build the remaining pages.
> It currently reads from an in-memory mock service so it works before the
> backend exists (see [Connecting the backend](#connecting-the-backend)).

## What you need to install

- **Node.js** 20.19+ or 22.12+ (Node 24 works). Check with `node --version`.
- **npm** (ships with Node). Check with `npm --version`.

No global packages are required. All dependencies are installed locally from
`package.json`.

## Commands used to build this app

This project was scaffolded by hand with the standard Vite Svelte + TypeScript
setup. To recreate the equivalent starting point from scratch you would run:

```bash
# from the repository root
cd frontend
npm create vite@latest . -- --template svelte-ts
npm install
```

The files in this folder are already committed, so to **run** the app you only
need the install command above, then:

```bash
npm install        # install dependencies (once, after cloning)

npm run dev        # start the dev server (default: http://localhost:5173)
npm run check      # type-check Svelte + TypeScript, no build output
npm run build      # type-check, then build production bundle into dist/
npm run preview    # serve the production build locally
```

## Project structure

```
frontend/
├── index.html                 # Vite entry HTML, mounts /src/main.ts
├── package.json               # dependencies and npm scripts
├── tsconfig.json              # TypeScript config (strict mode)
├── vite.config.ts             # Vite + svelte plugin
├── svelte.config.js           # Svelte preprocess config
├── .env.example               # optional backend URL override
└── src/
    ├── main.ts                # mounts the root App component
    ├── app.css                # global plain-CSS tokens, layout, buttons, forms
    ├── vite-env.d.ts          # Svelte / Vite type references
    ├── App.svelte             # app shell + tiny hash router + nav
    └── lib/
        ├── types.ts           # shared TypeScript interfaces (Product, …)
        ├── api/
        │   ├── client.ts      # fetch wrapper for the backend
        │   └── products.ts    # products service (mock now, API later)
        ├── components/
        │   └── Nav.svelte     # top navigation links
        └── pages/
            ├── ProductsPage.svelte    # reference implementation
            └── PlaceholderPage.svelte # stub used by other routes
```

## Styling

**Plain CSS only.** There is no Tailwind, Sass or CSS-in-JS. Styling lives in
two places:

- `src/app.css` — global design tokens (CSS variables), reset, layout and
  reusable classes (`.btn`, `.card`, `.field`, `.modal`, …).
- `<style>` blocks inside `.svelte` files — component-scoped plain CSS for page
  specific rules (see `ProductsPage.svelte`).

## How the example page is structured

`ProductsPage.svelte` demonstrates the pattern to reuse for the other pages:

1. **Types** (`src/lib/types.ts`) describe the data.
2. **Service** (`src/lib/api/products.ts`) exposes async functions
   (`listProducts`, `createProduct`, `updateProduct`, `deleteProduct`, …).
   Components never call `fetch` directly.
3. **Component state** uses Svelte 5 runes: `$state` for local state,
   `$derived` for filtered results, and `onclick` / `bind:value` handlers.
4. **Loading, error and empty states** are all rendered explicitly.
5. **Modals** handle details, create/edit forms and delete confirmation.

### Feature checklist covered by the example

- Search products by name
- View all products in grid or list format
- View product details by clicking a product
- Create, update and delete products

## Connecting the backend

The Products service currently returns in-memory data. Each function in
`src/lib/api/products.ts` mirrors a required endpoint. When the backend is
ready, replace a function body with a single `apiFetch` call — for example:

```ts
import { apiFetch } from './client';

export const listProducts = () => apiFetch<Product[]>('/products');
```

Because the page only calls these functions, **no component changes are
needed**. Set the backend URL by copying `.env.example` to `.env` and editing
`VITE_API_BASE_URL` (default `http://localhost:3000/api`).

## Required pages (remaining work)

Copy `ProductsPage.svelte` as the starting point for each of these and register
the route in `src/App.svelte` (the stub pages already list the required
behaviour):

### Products ✅ (example implemented)
- Search products by name
- View product details by clicking on a product
- View all products in a list or grid format
- Update product details by clicking on an edit button
- Delete product by clicking on a delete button

![alt text](image.png)

### Stock
- View stock levels for a product by clicking on a product
- View products filtered by stock levels
- Set a minimum stock level for a product by clicking on an edit button

### Orders / Billing page
- Create a new order, and add items to it by searching for products and clicking on an add button
- Searching by id in id column or by name in the name column
- Remove items from an order by clicking on a remove button
- Create a bill for an order by clicking on a fulfill button, which will receive money and update stock levels

### Reordering
- Create a new reorder request by searching for products and clicking on an add button
- Update status of the reorder request (Pay money, receive stock) by clicking on an edit button

### Analytics
- View sales report for a given time period by selecting the start and end dates
- View inventory report of current inventory levels
