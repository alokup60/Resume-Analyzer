# Analysis History (`AnalysisHistoryPage`)

**Location:** `frontend/src/features/analyses/AnalysisHistoryPage.tsx`  
**Route:** `/analyses/history` (rendered inside `WorkspaceLayout`)

## Overview
Workspace-only page for reviewing, searching, filtering, sorting, and paginating past resume analyses.

## Key Features
- **Search & Sort:** Filter by filename or target role, and sort by `Newest first`, `Oldest first`, or `Highest score` before pagination.
- **Status Tabs:** `All`, `Completed`, `Processing`, and `Failed` with semantic status pills.
- **Data Table & Actions:** Displays file type badge, filename, target role, created date, status, estimated score, and View / Delete actions.
- **Pagination:** 10 records per page with dynamic page controls.
