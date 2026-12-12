# Resumes module — `src/modules/resumes/`

## Purpose

The resumes module will own the resume lifecycle: upload initiation, metadata, processing status, parsed content reference and user-to-resume ownership.

## Current status

The directory is a structural placeholder. Resume upload, file validation, storage integration and parsing are not implemented in the current backend foundation.

## Expected responsibilities

- Accept or initiate secure resume uploads.
- Validate file type, size and upload metadata.
- Associate each resume with its owner.
- Track processing states such as pending, processing, completed or failed (final states and transitions must be defined during feature design).
- Retain parsed resume information or a reference to the parsed snapshot.
- Coordinate long-running extraction work through `jobs/resume/` when queue infrastructure is selected.
- Use `integrations/storage/` to avoid coupling business logic to one storage provider.

## Security considerations

Treat uploaded files as untrusted input. Validate allowed formats and sizes, avoid trusting the client-provided filename or MIME type alone, protect access to stored files, and enforce ownership checks on every resume operation.

## Related components

- `jobs/resume/`: future asynchronous parsing/processing.
- `integrations/storage/`: future object-storage adapter.
- `modules/analyses/`: consumes a resume snapshot for comparison.

The storage provider and resume extraction library remain open architecture choices until formally selected.
