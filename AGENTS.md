# AGENTS.md — Yachty Admin Dashboard

This file defines the architectural standards, clean code rules, coding conventions, UI patterns, and execution rules for AI coding agents working on the **Yachty Admin Dashboard** (`React 19` + `TypeScript` + `Vite 8` + `Tailwind CSS v4` + `Shadcn UI` + `TanStack Query v5` + `Zustand v5`).

---

## 1. Core Execution & Workflow Rules (CRITICAL)

- **NEVER Run Build or Type-Check Commands Automatically:**
  - Do **NOT** execute `npm run build`, `pnpm build`, `yarn build`, or `npx tsc --noEmit` after completing tasks unless the user explicitly asks you to run a build or debug a specific compilation error.
  - Rely on clean TypeScript imports, accurate interfaces, and static code inspection instead of triggering full builds.
- **Inspect Existing Code & Types Before Coding:**
  - Before creating or modifying a module, inspect its existing `types/`, `services/`, `hooks/`, and `src/lib/` utilities (`axios.ts`, `queryParams.ts`, `tokenStorage.ts`) to stay consistent with real backend payloads. Never guess field names or nested structures.
- **Scope Discipline:**
  - Modify only the files relevant to the requested feature or bug fix. Do not refactor unrelated modules, change global configs, or alter existing routes unless instructed.

---

## 2. Clean Code & Component Size Standards (STRICT)

- **50-Line Component & File Cap:**
  - Components, custom hooks, and service files should **rarely exceed 50 lines** (50 lines is the target ceiling; never write monolithic 150+ line files).
  - If a component approaches or exceeds 50 lines, immediately split it into smaller, single-responsibility sub-components under `components/{atoms,molecules,organisms}` or extract logic into dedicated hooks/helpers.
- **Single Responsibility Principle (SRP):**
  - Each component must have **one** clear job:
    - `atoms/`: Pure presentational badges, status pills, formatted cells, or buttons.
    - `molecules/`: Filter bars, table skeletons, or individual modal detail sections.
    - `organisms/`: Tables, table rows, and modals composing smaller molecules/atoms.
    - `pages/`: Thin route entry points (~30–45 lines) connecting hooks to organisms.
- **Readable, Self-Documenting Code:**
  - Use clear, descriptive camelCase/PascalCase names (`useOrdersFilters`, `PaymentStatusBadge`, `OrderSummarySection`) instead of cryptic abbreviations.
  - Avoid deeply nested ternaries or complex inline JSX logic—extract mapping objects (`STATUS_LABELS`, `STATUS_STYLES`) into `data/*.constants.ts` and helper formatters into `utils/` or `src/lib/`.
  - Keep functions short, pure, and early-return driven (`if (!item) return null;`) to minimize indentation depth.
  - Remove unused imports, dead variables, and commented-out code blocks before finishing any file.

---

## 3. Project Architecture & Folder Structure

Follow a strict **Feature-Based Modular Architecture** under `src/`:

```text
src/
├── App.tsx                         # Root router (PublicRoute, ProtectedRoute, DashboardLayout)
├── main.tsx                        # React 19 entry, QueryClientProvider, Router, AuthProvider
├── index.css                       # Yachty maritime light/dark tokens & RTL base typography
├── features/                       # Domain-specific feature modules
│   ├── auth/                       # Login, 3-step Forgot Password, Zustand store, AuthContext, guards
│   ├── boat-sales/                 # Yachts for sale (/yachts/sales)
│   ├── charters/                   # Yacht charters (/yachts/charters)
│   ├── customers/                  # Users management (/users)
│   ├── employees/                  # Admin staff CRUD & 14 permissions (/staff)
│   ├── faq/                        # FAQs CRUD (/frequently-asked-questions)
│   ├── home/                       # DashboardLayout, AppSidebar, sidebarNav, Analysis
│   ├── marketplace/                # Direct marketplace products (/marketplace/direct)
│   ├── messages/                   # Support tickets (/messages/leads) & rental chats
│   ├── orders/                     # Marketplace orders (/orders)
│   ├── payments/                   # Payment transactions (/finance/transactions)
│   ├── payout-destinations/        # Seller payout bank accounts (/finance/payout-destinations)
│   ├── payouts/                    # Executed provider payouts (/finance/payouts)
│   ├── rentals/                    # Rental boats (/yachts/rental)
│   ├── reviews/                    # Platform, rental & product reviews
│   ├── termsConditions/            # Terms & conditions CMS (/cms/terms)
│   └── withdrawal-requests/        # Seller withdrawal requests (/finance/withdrawal-requests)
├── hooks/                          # Shared hooks (use-mobile, useDebouncedSearchParam, useNotificationsSocket)
├── layouts/                        # Reusable layout shells (TableLayout, PaginationLayout, PopUpLayout, ThemeToggle)
├── lib/                            # Core infrastructure (axios.ts, queryClient.ts, queryParams.ts, tokenStorage.ts)
├── shared/                         # Shared UI primitives (shared/ui/*), icons, and notification dropdown module
├── types/                          # Global shared TypeScript contracts (auth.ts, typesLayouts.ts)
└── ui/                             # Additional Radix/Shadcn primitives (dialog, select, checkbox, pagination, sonner)

```

### Architectural Rules:

* **Thin Pages:** Route/page files (`src/features/<feature>/pages/*.tsx`) must remain thin entry points that compose filter bars, tables, and modals. Keep API calls, form logic, and state inside `hooks/` and `services/`.
* **Feature Co-location:** Keep a feature's `types/`, `data/`, `services/`, `hooks/`, and `components/` self-contained inside `src/features/<feature-name>/`.
* **Navigation & Route Sync:**
* All dashboard routes are generated dynamically from `SIDEBAR_NAV_ITEMS` in `src/features/home/data/sidebarNav.ts` via `DashboardPage`.
* Whenever wiring a placeholder route or adding/removing a section, update `SIDEBAR_NAV_ITEMS` and `PERMISSION_ROUTES` in `src/features/home/data/sidebarNav.ts` without leaving dead links or broken imports.


* **Do Not Use Legacy Folders:**
* Do **NOT** import from `src/middlewares/` (use `src/features/auth/routes/` instead) or add new files to `src/data/temp/`.



---

## 4. Authentication, HTTP Client & TypeScript Standards

* **Axios & Token Lifecycle (`src/lib/axios.ts` & `src/lib/tokenStorage.ts`):**
* Always import the configured axios instance from `src/lib/axios.ts` (never raw `axios` or hardcoded base URLs). It automatically attaches `Authorization: Bearer <accessToken>` from Zustand memory and handles `401` refresh queuing via the `refreshToken` cookie.


* **Strict Typing (No `any`):**
* Never use `any` for API responses, query parameters, or component props. Define explicit interfaces for list items, detail payloads, mutation bodies, and pagination `meta`.


* **Safe Nullable & Polymorphic Access:**
* Backend objects often have nullable relations or polymorphic roles (e.g., `owner` or `user` having `company.company_name` when `role === "company"` vs. `profile.full_name` when `role === "user"`, or optional fields like `rejection_reason`).
* Always use optional chaining (`?.`) and fallback values (`|| "—"`) so missing or `null` fields never cause runtime crashes.


* **Clean Query Parameter Serialization (`src/lib/queryParams.ts`):**
* Always pass list query objects through `cleanQueryParams()` before sending `GET` requests so `undefined`, `null`, and `""` values are stripped cleanly.



---

## 5. State Management & Data Fetching (TanStack Query v5)

* **Server State via React Query:**
* All API reads (`GET`) and mutations (`POST`, `PATCH`, `DELETE`) must go through dedicated hooks in `src/features/<feature>/hooks/`.
* Use structured query keys: e.g., `["<resource>", "list", params]` for lists and `["<resource>", "detail", id]` for single-item details.


* **URL-Driven Debounced Filters:**
* Store active list filters in URL `searchParams`, debounce free-text inputs (`search`, `brand`, `location`, `email`, `phone`, `user_id`, etc.) by `400ms`, and reset `page` back to `1` whenever any filter changes.


* **Cache Invalidation & Toasts:**
* After any mutation (`POST`, `PATCH`, `DELETE`), immediately invalidate the corresponding list and detail query keys via `queryClient.invalidateQueries` and show an Arabic RTL feedback toast via `sonner` (`toast.success` / `toast.error`).



---

## 6. Admin Dashboard UI & UX Conventions (RTL)

Maintain visual, typographic (`IBM Plex Sans Arabic` + `Playfair Display`), and behavioral consistency across all admin modules (`dir="rtl"`):

* **Standard Management Page Layout:**
* **Header & Filter Toolbar:** Display the section title (with total count when available), a compact horizontal filter bar combining dropdown selects (`status`, `type`, `currency`, etc.), debounced text inputs, and a `"إعادة تعيين"` (Reset) button.
* **Data Table (`TableLayout` + `PaginationLayout`):**
* Reuse `src/layouts/table/TableLayout.tsx` and `src/layouts/pagination/PaginationLayout.tsx` with loading skeletons, empty-state messaging, and `meta`-driven pagination (`page`, `limit`, `total`, `totalPages`).
* **Row Click:** Clicking a data row opens the structured **Details Modal** (fetching `GET .../admin/<resource>/{id}` when a detail endpoint exists).
* **Action Column (Far-Left):** When a module has row actions, place action buttons on the far-left column and call `e.stopPropagation()` on triggers so clicking an action never opens the row's Details Modal.




* **Semantic Status Badges:**
* `approved` / `active` / `verified` / `completed` / `succeeded` / `paid` -> Emerald / Green
* `pending` / `pending_payment` / `processing` / `shipped` -> Amber / Yellow / Sky
* `rejected` / `suspended` / `failed` -> Rose / Red


* **Admin Decision Workflow (`decision` / `reconcile` endpoints):**
* When changing status to `rejected` (or `failed` on payouts) where required by the API schema, require a reason textarea input before submitting.
* Disable the submit button (`isPending`) and show a loading state while any mutation request is in flight.


* **Styling & UI Primitives:**
* Use logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`) for clean RTL alignment.
* Use existing Tailwind maritime tokens (`src/index.css`) and Shadcn/Radix primitives from `src/shared/ui/*` and `src/ui/*`. Do not introduce external UI libraries or inline raw styles.