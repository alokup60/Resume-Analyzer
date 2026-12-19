# New Resume Analysis (`NewAnalysisPage`)

**Location:** `frontend/src/features/analyses/NewAnalysisPage.tsx`  
**Route:** `/analyses/new` (rendered inside `WorkspaceLayout`)

## Overview
Workspace-only page where users upload a resume (or pick a saved one), select or enter a target role, optionally paste a job description, and review their selections before starting an analysis.

## Key UI Sections
- **Header:** Title, subtitle, and `PRIVATE & SECURE` status pill.
- **3-Step Progress Stepper:** `1. Resume` (completed) → `2. Target role` (active) → `3. Review & start` (upcoming).
- **1. Choose a resume (`REQUIRED`):**
  - Segmented toggle (`Upload new` / `Use saved resume`).
  - Drag-and-drop & file browser dropzone (`PDF, DOC or DOCX · Max 10 MB`).
  - Selected file preview card with `Verified` status.
- **2. Choose your target role:**
  - Preset role `<select>` + custom role `<input>` + optional `Job description` `<textarea>`.
- **Analysis Summary (`DRAFT`):**
  - Live summary of Resume, Target role, and Job description, info callout, and `Continue to review` CTA.
