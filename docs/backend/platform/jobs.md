# Background jobs — `src/jobs/`

## Purpose

The jobs area is reserved for long-running work that should not keep an HTTP request open. Resume extraction and AI analysis are expected to take longer than ordinary request-response operations.

## Current structure and status

```text
jobs/
├── analysis/
└── resume/
```

These directories are currently placeholders. No queue, worker, processor or job scheduler has been implemented.

## Planned responsibilities

- Resume jobs: extract text, parse supported file formats and update processing status.
- Analysis jobs: run skill/evidence comparison and AI-assisted analysis, then persist a result snapshot.
- Workers: consume queued jobs and report success/failure states.
- Retry/error policy: handle transient provider or storage failures safely.

## Important open decision

The queue technology has not been selected. Do not assume BullMQ, Kafka or another queue is already part of the project. The queue choice should follow workload, operational complexity and deployment requirements.

## Design guidance

Jobs should be idempotent where possible, carry stable identifiers rather than large sensitive payloads, record state transitions, limit retries, and avoid logging resume content or credentials.
