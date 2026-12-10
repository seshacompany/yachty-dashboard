# AGENTS.md — Yachty Admin Dashboard

This file defines the architectural standards, coding conventions, UI patterns, and execution rules for AI coding agents working on the **Yachty Admin Dashboard** (React + TypeScript + Vite + Tailwind CSS + Shadcn UI).

---

## 1. Core Execution & Workflow Rules (CRITICAL)

- **NEVER Run Build or Type-Check Commands Automatically:**
  - Do **NOT** execute `npm run build`, `pnpm build`, `yarn build`, or `npx tsc --noEmit` after completing tasks unless the user explicitly asks you to run a build or debug a specific compilation error.
  - Rely on clean TypeScript imports, accurate interfaces, and static code inspection instead of triggering full builds.
- **Inspect Reference Schemas Before Coding:**
  - Whenever an API response file path is provided (e.g., `src/data/response/*.json`), **read the exact file in the workspace first** before creating types, services, or UI components. Never guess field names or nested structures.
- **Scope Discipline:**
  - Modify only the files relevant to the requested feature or bug fix. Do not refactor unrelated modules, change global configs, or alter existing routes unless instructed.

---

## 2. Project Architecture & Folder Structure

Follow a strict **Feature-Based Modular Architecture** under `src/`:

```text
src/
├── app/ or pages/          # Thin route-level page wrappers (import from features/*)
├── features/               # Domain-specific feature modules (e.g., rentals, yachts/sales, marketplace, merchants/companies)
│   └── <feature-name>/
│       ├── components/     # Feature-specific UI (Table, Filters, DetailsModal, DecisionModal)
│       ├── hooks/          # React Query hooks (useGet..., useDecision..., etc.)
│       ├── services/       # Axios API service functions
│       └── types/          # Strict TypeScript interfaces & query param types
├── shared/                 # Reusable cross-feature UI components, layouts, tables, badges, utils
├── components/ui/          # Shadcn UI primitives (Button, Dialog, Sheet, Table, Select, Badge, Input)
└── data/response/          # Local reference API JSON payloads (read-only schema references)
```

### Architectural Rules:
1. **Thin Pages:** Route/page files must remain thin entry points that compose components from `src/features/<feature-name>/`. Keep business logic, API calls, and state out of page wrappers.
2. **Co-location:** Keep a feature's types, API services, React Query hooks, and modals inside its own `src/features/<feature-name>/` directory.
3. **Navigation Sync:** Any route additions or removals must stay synchronized with `src/features/home/data/sidebarNav.ts` and the router configuration without leaving dead links or broken imports.

---

## 3. TypeScript & Data Handling Standards

- **Strict Typing (No `any`):**
  - Never use `any` for API responses, query parameters, or component props. Define explicit interfaces for list items, detail payloads, mutation bodies, and pagination `meta`.
- **Safe Nullable & Polymorphic Access:**
  - Backend objects often have nullable relations or polymorphic roles (e.g., `owner` having either `company.company_name` when `role === "company"` or `profile.full_name` when `role === "user"`, or optional fields like `rejection_reason` / `condition`).
  - Always use optional chaining (`?.`) and fallback values (`|| "—"`) so missing or `null` fields never cause runtime crashes.
- **Clean Query Parameter Serialization:**
  - When calling list endpoints (`GET /api/v1/admin/...`), strip `undefined`, `null`, and empty string `""` values from query params before sending the request.

---

## 4. State Management & Data Fetching (React Query)

- **Server State via TanStack Query:**
  - All API reads (`GET`) and mutations (`POST`, `PATCH`, `DELETE`) must go through dedicated hooks in `features/<feature>/hooks/`.
  - Structure query keys consistently: e.g., `["admin-boat-sales", params]` for lists and `["admin-boat-sale-details", id]` for single-item details.
- **Debounced Search/Text Filters:**
  - Debounce free-text filter inputs (`search`, `brand`, `location`, `owner_user_id`, etc.) by `400ms` before updating query parameters, and reset `page` back to `1` whenever any filter changes.
- **Cache Invalidation on Mutations:**
  - After any status decision or mutation (`POST .../decision`, `PATCH`, `DELETE`), immediately invalidate both the list query key and the single-item details query key, and trigger user feedback via toast notifications.

---

## 5. Admin Dashboard UI & UX Conventions

Maintain visual and behavioral consistency across all admin management modules:

1. **Standard Management Page Layout:**
   - **Page Header:** Clear title, brief subtitle/count, and primary action button (if applicable).
   - **Filter Toolbar:** Compact horizontal bar above the table combining dropdown selects (`status`, `type`, etc.), debounced text inputs, and a clear `"Reset"` button.
   - **Data Table:**
     - Use the shared Shadcn `Table` pattern with clean loading skeletons, empty state messaging, and `meta`-driven pagination controls (`page`, `limit`, `total`, `totalPages`, `hasPrev`, `hasNext`).
     - **Row Click:** Clicking a table row fetches the single-item endpoint (`GET .../admin/<resource>/{id}`) and opens the structured **Details Modal**.
     - **Action Column (Far-Left):** Place row-level actions on the far-left column, calling `e.stopPropagation()` on triggers so clicking an action never accidentally opens the row's Details Modal.
2. **Status Badges:**
   - Use consistent semantic color coding across all modules:
     - `approved` / `active` -> Emerald / Green
     - `pending` / `pending_payment` -> Amber / Yellow
     - `rejected` / `suspended` -> Rose / Red
3. **Admin Decision Workflow (`POST .../{id}/decision`):**
   - When changing status to `rejected` or `suspended`, require a `rejection_reason` textarea input before submitting.
   - Disable the submit button (`isPending`) while the decision request is in flight.
4. **RTL / LTR & Styling Discipline:**
   - Use logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`) where appropriate so layouts remain clean across directions.
   - Stick strictly to existing Tailwind tokens and Shadcn UI components (`src/components/ui/*`). Do not introduce external UI libraries or inline raw styles.