# Interview Preparation: Analysis History (`AnalysisHistoryPage`)

## 1. 60-Second Elevator Pitch
> "I built `AnalysisHistoryPage` inside our `WorkspaceLayout` shell using React, TypeScript, and our Blue + Mint + semantic status tokens. It supports instant search by filename or target role, status tab filtering (`All`, `Completed`, `Processing`, `Failed`), sorting (`Newest`, `Oldest`, `Highest score`), and 10-per-page pagination—with filtering and sorting applied before slicing the page."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Filtering & Sorting | `useMemo` pipeline before pagination | Server-side query per keystroke | Instant UX for typical user history sizes (< 500 records) with zero extra network calls | Enterprise scale (10,000+ records) requiring server-side cursor pagination |
| Status Badges | Semantic CSS variable tokens (`--status-success-*`, `--status-info-*`, `--status-error-*`) | Hardcoded Tailwind color classes | Automatically adapts to light and dark themes | Never—hardcoded colors break theme consistency |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
1. **Page index out-of-bounds after filtering:** If a user is on page 2 and types a search query with only 3 results, `page` would exceed `totalPages`. Fixed by clamping `currentPage = Math.min(page, totalPages)` and resetting `setPage(1)` on search/tab changes.
2. **Accidental one-click delete & missing row preview:** Added `pendingDelete` confirmation dialog (`"Do you want to delete?"`) and wired the View (`Eye`) button to open `AnalysisOverviewPage` for the selected row.
3. **Mobile filter ergonomics & scroll usability:** Replaced horizontal filter tabs with a `<select>` dropdown on mobile (`sm:hidden`) and made the search/filter bar `sticky top-0` with `backdrop-blur-sm` so it floats while scrolling.

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **Mutating state array during `.sort()`:** Always copy with `[...list].sort(...)` so React state is never mutated in place.
- **Table horizontal overflow on mobile:** Wrap `<table>` in `overflow-x-auto` with `min-w-[680px]` so columns stay readable on narrow viewports.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why apply search and filters before pagination?**
   > Users expect to see all matching results across the entire dataset, not just matches on the current page.
2. **Why wrap the filter + sort logic in `useMemo`?**
   > Avoids re-filtering and re-sorting on unrelated state updates.
3. **Why copy the array (`[...list].sort(...)`) before sorting?**
   > `Array.prototype.sort` mutates in place; copying prevents subtle React state bugs.
4. **How do you handle empty search/filter results?**
   > Render a clean full-width `colSpan={6}` empty-state row with a clear message.
5. **How do you make the table responsive on mobile?**
   > `overflow-x-auto` on the container + `min-w-[680px]` on `<table>`.
6. **How do you handle `null` scores for `Processing` or `Failed` rows?**
   > Display `"—"` in the UI and sort `null` as `-1` when sorting by highest score.
7. **How would you add a delete confirmation modal?**
   > Track `pendingDeleteId` in state and show a confirmation dialog before calling `DELETE /api/v1/analyses/:id`.
8. **How would you connect this to the backend?**
   > Fetch from `GET /api/v1/analyses` on mount, or pass `page`, `status`, `q`, and `sort` as query params for server-side pagination.
9. **How do you ensure accessibility for icon-only action buttons?**
   > Every View/Delete button has a descriptive `aria-label` (e.g., `View Frontend_Resume.pdf`).
10. **Why use `type="search"` on the search input?**
    > Provides native clear-button UX and semantic search input behavior.
11. **How do you keep `currentPage` valid when deleting the last item on a page?**
    > `const currentPage = Math.min(page, totalPages)` automatically clamps it.
12. **How do you handle dark mode for status pills?**
    > Semantic tokens (`--status-success-bg`, `--status-error-bg`, etc.) swap automatically under `[data-theme="dark"]`.
13. **What would you add next?**
    > Row click navigation to the analysis detail/roadmap view and a confirmation modal for Delete.
14. **How would you test this component?**
    > Unit test search filtering, status tab switching, sorting, and pagination with Vitest + React Testing Library.
15. **When would you switch to server-side pagination?**
    > Once a user's history exceeds a few hundred records or requires real-time multi-device sync.
