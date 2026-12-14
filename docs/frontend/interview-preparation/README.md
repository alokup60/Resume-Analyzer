# Frontend Interview Preparation

Technical walkthroughs, architectural trade-offs, and interviewer Q&A guides for implemented frontend features.

## Guides

- [Landing page implementation & interview guide](landing-page-interview-guide.md) — covers the public landing page, layout shell, `useTheme` hook (`localStorage` vs Redux), Blue + Mint + semantic status tokens, custom ESLint guardrail, SEO, and Vitest + Playwright/axe testing.
- [Landing page interview Q&A (PDF, Sections 2–5)](landing-page-interview-qa.pdf) — printable PDF containing only the 30-second summary, Q&As, trade-off cheat sheet, and follow-up questions.

---

## Creating New Interview Guides (Recommended Template & Prompt)

Whenever a new feature is completed (for example, Auth, Resume Upload, Skill-Gap Analysis, or Roadmaps), create a guide in this folder covering:

1. **File Inventory**: Exact files created/modified and their responsibilities.
2. **30-Second Pitch**: A concise summary suitable for starting an interview walkthrough.
3. **Architecture & Trade-Offs ("Why not X? / When would you switch?")**:
   - Explain why the chosen pattern fits our existing `docs/` rules (such as [redux-toolkit.md](../state-management/redux-toolkit.md) and [feature-first-architecture.md](../architecture/feature-first-architecture.md)).
   - List alternatives considered and the exact trigger that would justify migrating later.
4. **Hooks, State & Side Effects**: Explain local state vs shared state vs custom hooks, cleanup, and edge-case guards.
5. **Real Bugs & Edge Cases Fixed**: Document actual issues caught during linting, typechecking, unit tests, or Playwright/axe runs.
6. **Known Limitations & Next Steps**: Honest gaps and how you would evolve the implementation in production.
7. **Quick Decision Cheat-Sheet + Follow-Up Questions**: A scannable table and 3–5 likely interviewer follow-ups.

### Reusable Prompt for Future Features

```text
Document everything we implemented for <feature name> in docs/frontend/interview-preparation/<feature>-interview-guide.md from an interviewer's perspective.

Include:
1. File inventory of what was built and how it aligns with our existing docs/ architecture, state-management (Redux vs local/hook state), and design-system rules.
2. A 30-second interview summary.
3. Technical Q&As explaining the "why" behind each choice (hooks, custom hooks, state boundaries, API/validation, accessibility, testing), alternatives considered, trade-offs, and when we would switch approaches.
4. Real bugs, test failures, or edge cases we encountered and fixed during implementation.
5. Known limitations, follow-up questions interviewers commonly ask, and a quick decision cheat-sheet table.
```
