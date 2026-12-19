# Interview Preparation: New Resume Analysis (`NewAnalysisPage`)

## 1. 60-Second Elevator Pitch
> "I built the `NewAnalysisPage` workspace view in React and TypeScript using our Blue + Mint + semantic status design tokens. It sits inside our shared `WorkspaceLayout` shell without duplicating navigation, provides a 3-step progress indicator, supports both drag-and-drop file upload and saved-resume selection, and pairs a live `Analysis summary` sidebar with clear validation before starting an analysis."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Layout | Workspace-only component inside `WorkspaceLayout` | Per-page sidebar + header | Prevents duplicate navigation state and keeps routes focused on content | Standalone public pages like `/login` or `/` |
| File input | Hidden `<input type="file">` + drag-and-drop zone | Third-party dropzone library | Zero extra bundle weight and full control over theme tokens | Multi-file chunked uploads with S3 progress bars |
| Summary panel | Sticky right-hand `Analysis summary` card | Multi-page wizard only | Gives immediate feedback on selections as the user fills the form | Very long forms with 10+ steps |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
1. **TypeScript `IntrinsicAttributes` error on `onBackToDashboard`:** `App.tsx` passed `onBackToDashboard` to `NewAnalysisPage`, which initially took no props. Fixed by adding `NewAnalysisPageProps` (`onBackToDashboard?: () => void`).
2. **ESLint `@typescript-eslint/no-unused-vars`:** Unused `_props` parameter flagged with `--max-warnings 0`. Fixed with `void _props;`.
3. **Extra `Analysis History` breadcrumb:** `getWorkspaceBreadcrumbs` in `App.tsx` included `Analysis History` between `Workspace` and `New Analysis`. Removed it so the breadcrumb reads `Workspace > New Analysis`.

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **Drag-and-drop opening the file in the browser:** Always call `e.preventDefault()` in `onDragOver` and `onDrop`.
- **File input not firing `onChange` for the same file:** Reset `e.target.value = ""` if users need to re-select the same file after removing it.
- **Sticky sidebar broken by `overflow-hidden`:** Ensure ancestor containers use `overflow-x-clip` or `overflow-visible` so `lg:sticky` works.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why keep `NewAnalysisPage` workspace-only?**
   > `WorkspaceLayout` owns the sidebar, top bar, and breadcrumbs, so pages stay decoupled and easy to test.
2. **How does drag-and-drop work without a library?**
   > `onDragOver` calls `e.preventDefault()`, and `onDrop` reads `e.dataTransfer.files[0]`.
3. **How do you handle both preset roles and custom roles?**
   > `effectiveRole = customRole.trim() || targetRole`, so a custom role overrides the dropdown cleanly.
4. **Why show a `DRAFT` summary card on the right?**
   > It gives users confidence about what will be analyzed before they commit.
5. **How do you enforce theme consistency?**
   > Only semantic tokens (`bg-surface`, `text-primary`, `border-subtle`, `status-success-*`) are used—no raw hex values.
6. **How would you validate file size/type on the client?**
   > Check `file.size <= 10 * 1024 * 1024` and extension/MIME type before setting state, and re-validate on the backend.
7. **Why disable `Continue to review` when no file is selected?**
   > Prevents invalid submissions while keeping the primary CTA visible.
8. **How would you connect this to the backend?**
   > Upload the file via `multipart/form-data` to `POST /api/v1/resumes`, then create the analysis with `resumeId`, `targetRole`, and `jobDescription`.
9. **How do you ensure accessibility for the file dropzone?**
   > Provide a native `<button>` (`browse files`) that triggers `fileInputRef.current?.click()` for keyboard users.
10. **Why use `lg:sticky lg:top-6` on the summary card?**
    > Keeps the summary and CTA visible while scrolling on desktop without crowding mobile screens.
11. **What happens if `WorkspaceLayout` has `overflow-hidden`?**
    > `position: sticky` stops working; use `overflow-x-clip` instead.
12. **How do you handle dark mode for status badges?**
    > Semantic CSS variables (`--status-success-bg`, `--status-info-bg`) automatically swap values under `[data-theme="dark"]`.
13. **Why is `jobDescription` optional?**
    > Users may want a general role benchmark without having a specific job posting handy.
14. **How would you test this page with Vitest + React Testing Library?**
    > Test toggling `Upload new` / `Use saved resume`, selecting a saved resume, typing a custom role, and verifying `Analysis summary` updates.
15. **What would you add next?**
    > Step 3 (`Review & start`) confirmation modal/view and real API integration for resume upload.
