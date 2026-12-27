# Resumes Feature — `features/resumes/`

**Status:** Client-side file validation (`resumeValidation.ts`), `resumesApi.ts` (including `getDownloadUrl`), upload/saved-resume selection UI with **Preview / Download** buttons (`NewAnalysisPage`, `AnalysisOverviewPage`), and backend Cloudflare R2 storage + `pdf-parse`/`mammoth` text extraction implemented.

## Purpose

Owns the user experience for selecting, uploading, and managing resume documents.

## Planned responsibilities

- Resume selection and upload UI.
- Client-side file type and size feedback based on backend-supported constraints.
- Upload progress and processing status presentation.
- Resume list and selected-resume behavior.
- Retry and recoverable upload error states.

## Security boundary

Client-side checks improve usability but do not secure file uploads. The backend must validate file type/content, size, authorization, storage keys, and processing status. Never trust a filename or MIME type supplied by the browser as the only validation.

## Future integration

The feature will use a backend upload contract (including any presigned-upload workflow) once the server endpoints and storage provider are implemented.
