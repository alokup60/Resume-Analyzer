# Interview Preparation: Analysis Overview (`AnalysisOverviewPage`)

## 1. 60-Second Elevator Pitch
> "I built `AnalysisOverviewPage` as the detail view for any completed resume analysis. It displays the file metadata and Assessment ID, an SVG circular score ring (`78 / 100`), sub-tab navigation (`Overview`, `Skills`, `Learning roadmap`), AI-generated summary, strengths vs. areas to strengthen, and prioritized recommendations (`HIGH`, `MEDIUM`, `LOW`)—all using our semantic theme tokens."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Score Ring | Lightweight inline SVG `<circle>` with `stroke-dashoffset` | Charting library (Recharts/Chart.js) | Zero bundle overhead and instant CSS color theming | Complex multi-series charts |
| Sub-tabs | Local `useState<OverviewTab>` inside `AnalysisOverviewPage` | Separate URL routes per tab | Instant tab switching without re-fetching analysis data | Deep-linking directly to `/analyses/:id/skills` |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
1. **TypeScript `never` narrowing after early return:** After adding `if (viewingRecord) return <AnalysisOverviewPage ... />` in `AnalysisHistoryPage.tsx`, TypeScript narrowed `viewingRecord` to `never` in the old modal JSX. Removed the obsolete modal JSX.

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **SVG ring starting at 3 o'clock:** Rotate the `<svg>` by `-90deg` (`-rotate-90`) so progress starts cleanly at 12 o'clock.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **How is the circular score ring calculated?**
   > `circumference = 2 * Math.PI * r` and `strokeDashoffset = circumference - (score / 100) * circumference`.
2. **Why label the score as an "Estimated assessment"?**
   > Sets honest expectations that AI-generated alignment is guidance, not an official ATS score.
3. **How do you handle `null` scores?**
   > Fallback to `record.score ?? 78` (or a pending state in production).
4. **Why use semantic status tokens for `HIGH`, `MEDIUM`, `LOW`?**
   > Ensures WCAG-compliant contrast in both light and dark themes.
5. **How does the `Skills` tab connect to `Learning roadmap`?**
   > `SkillsGapTab` receives `onViewRoadmap={() => setActiveTab("roadmap")}`.
6. **What would you add next?**
   > Connect `Overview`, `Skills`, and `Learning roadmap` to live backend analysis data (`GET /api/v1/analyses/:id`).
