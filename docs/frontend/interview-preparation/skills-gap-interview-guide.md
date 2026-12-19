# Interview Preparation: Skill Gap Analysis (`SkillsGapTab`)

## 1. 60-Second Elevator Pitch
> "I built `SkillsGapTab` inside `AnalysisOverviewPage` to break down resume evidence into four clear categories: `Matched`, `Partially Matched`, `Missing Evidence`, and `Unclear Evidence`. It pairs a `How to read these results` explainer with 4 summary metric cards, a 2×2 category grid with proficiency pills, and a CTA that transitions directly into the `Learning roadmap` tab."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Category Layout | 2×2 responsive grid (`md:grid-cols-2`) | Single-column accordion list | Lets users compare matched vs. missing skills at a glance | 20+ categories with deep nested evidence |
| Evidence Framing | "Missing Evidence" instead of "Lacks Skill" | Binary Pass/Fail | Accurately reflects what's in the resume without claiming the candidate lacks the skill | Automated coding assessments |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
- Clean build on first pass (`typecheck` and `lint` passed with 0 errors and 0 warnings).

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **Long skill names overflowing badges:** Use `shrink-0` on proficiency pills so badges never wrap or squash.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why distinguish "Missing Evidence" from "Lacks Skill"?**
   > A resume may omit a skill the candidate actually has; framing it as missing *evidence* is more accurate and helpful.
2. **How do the 4 summary cards map to the theme?**
   > `Matched` uses `status-success`, `Partially Matched` uses `status-warning`, `Missing Evidence` uses `status-info`, and `Unclear Evidence` uses `status-pending`.
3. **Why include a `View learning roadmap` CTA at the bottom?**
   > Turns diagnostic skill gaps into an immediate next action.
4. **How would you make each skill expandable?**
   > Track `expandedSkillId` in state and render supporting resume quotes when clicked.
5. **How would you connect this to the backend?**
   > Map the `analyses` API response's `skillsByCategory` array directly into `SUMMARY_CARDS` and `SKILL_CATEGORIES`.
