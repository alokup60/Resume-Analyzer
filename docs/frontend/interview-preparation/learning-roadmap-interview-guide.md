# Interview Preparation: Learning Roadmap (`LearningRoadmapTab`)

## 1. 60-Second Elevator Pitch
> "I built `LearningRoadmapTab` inside `AnalysisOverviewPage` to turn skill gaps into an interactive, self-paced learning plan. It tracks `AI BASELINE` vs. `YOUR EDITS` versions, computes completion percentage and topic counts dynamically via `useMemo`, lets users update topic statuses (`NOT STARTED`, `IN PROGRESS`, `COMPLETED`), adjust duration and weekly pace, and automatically highlights the next incomplete topic."

---

## 2. Architectural Decisions, Tradeoffs & Alternatives

| Topic | Our Choice | Alternative Considered | Why We Chose It | When the Alternative Is a Good Match |
|---|---|---|---|---|
| Progress Tracking | Self-reported status dropdowns + `useMemo` stats | Auto-completing when a link is clicked | Clicking a link doesn't mean the user learned the topic | Video platforms with watch-time tracking |
| Plan Versioning | `AI BASELINE` vs. `YOUR EDITS` toggle | Overwriting the AI plan in place | Preserves the original AI recommendation for comparison | Simple todo lists |

---

## 3. Bugs & Resolution

### Part A — Actual Bugs Caught & Fixed in This Build
- Clean build on first pass (`typecheck` and `lint` passed with 0 errors and 0 warnings).

### Part B — Common Developer Pitfalls & Generic Resolution Checklist
- **Stale progress bar width:** Use inline `style={{ width: `${stats.percent}%` }}` instead of dynamic Tailwind arbitrary classes.

---

## 4. 15 Follow-Up Interview Questions & Answers

1. **Why make progress self-reported?**
   > Opening a resource link doesn't prove mastery; explicit status updates keep progress accurate.
2. **How are the progress stats computed?**
   > `useMemo` derives `completed`, `inProgress`, `notStarted`, and `percent` directly from `topics` state.
3. **What happens when a user changes a topic's status?**
   > `handleStatusChange` updates that topic and switches `planVersion` to `"edits"`.
4. **How does `Suggested next topic` stay in sync?**
   > It finds the first topic with `status === "NOT STARTED"` on every render.
5. **What would you add next?**
   > Persist topic statuses, duration, and weekly pace to `PATCH /api/v1/roadmaps/:id`.
