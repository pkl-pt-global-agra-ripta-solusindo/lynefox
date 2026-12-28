# 04 — Security Assessment Workflow

This is the operational heart of LyneFox: from an authorized target to a verified fix.

## High-Level Flow

```mermaid
flowchart TD
    A["Register target"] --> B["Scope validation"]
    B --> C["Start ZAP scan"]
    C --> D["Spider progress polling"]
    D --> E["Import alerts as findings"]
    E --> F["Triage & assign status"]
    F --> G["Submit remediation + evidence"]
    G --> H["Approver verification"]
    H -->|Approve| I["Resolved + audit trail"]
    H -->|Reject| F
    I --> J["Report & sign-off"]
```

## Step 1 — Target Registration

A checker submits:

| Field       | Notes                         |
| ----------- | ----------------------------- |
| Name        | Human-readable asset name     |
| URL         | Root URL that ZAP will scan   |
| Type        | `web` or `api`                |
| Environment | `production`, `staging`, etc. |

The target starts **unverified**. A notification is sent to approvers and masters.

## Step 2 — Scope Validation

```mermaid
sequenceDiagram
    participant C as Checker
    participant App as LyneFox
    participant A as Approver
    C->>App: POST /targets
    App-->>A: Notification "Target awaiting validation"
    A->>App: PATCH /targets/{id}/verify
    App->>App: assert isApprover()
    App-->>C: Notification "Target validated"
    Note over App: is_verified = true
```

## Step 3 — Authorized Scan

```mermaid
sequenceDiagram
    participant C as Checker
    participant App as LyneFox
    participant ZAP as OWASP ZAP
    C->>App: POST /scan-jobs (target, profile)
    App->>App: assert target.is_verified
    alt Not verified
        App-->>C: 403 Forbidden (no ZAP call)
    else Verified
        App->>ZAP: spider/action/scan?url=...
        ZAP-->>App: scanId
        App->>App: store scan_job (running)
        App-->>C: 302 + notification "Scan started"
    end
```

The endpoint and API key are resolved from `config('services.zap.*')` (i.e. `.env`), never from source code.

## Step 4 — Progress & Import

```mermaid
flowchart LR
    P["Poll spider status"] --> Q{"progress = 100?"}
    Q -- "no" --> P
    Q -- "yes" --> R["Fetch core/view/alerts?baseurl=..."]
    R --> S["Upsert vulnerabilities by fingerprint"]
    S --> T["Severity counts: high / medium / low"]
    T --> U["Notification 'Scan completed' to all admins"]
```

Findings are deduplicated by a fingerprint derived from target, plugin ID, URL, and parameter, so re-scans update rather than duplicate.

## Step 5 — Triage

Each finding carries: title, OWASP category, CWE ID, severity, URL, parameter, attack payload, request/response evidence, and a remediation recommendation. Checkers set the working status (`open` → `in_progress`).

## Step 6 — Evidence-Based Remediation

```mermaid
flowchart TD
    A["Checker writes fix notes"] --> B{"Attachment?"}
    B -- "yes" --> C["Validate MIME + size ≤ 10 MB"]
    C --> D["Store on public disk"]
    D --> E["Compute SHA-256"]
    B -- "no" --> F["Notes-only submission"]
    E --> G["Create review (submitted_fix)"]
    F --> G
    G --> H["Status = pending_approval"]
    H --> I["Notify approvers + masters"]
```

Accepted formats: PDF, PNG, JPG/JPEG, WEBP, TXT, LOG, JSON, HAR. Every stored file records its original name, MIME type, byte size, storage path, and SHA-256 digest.

## Step 7 — Verification & Decision

```mermaid
flowchart TD
    A["Approver opens pending finding"] --> B["Inspect notes + evidence"]
    B --> C["Download file / compare SHA-256"]
    C --> D{"Decision"}
    D -- "Approve" --> E["status = resolved<br/>approved_by + approved_at set"]
    D -- "Reject" --> F["status = open<br/>approval cleared"]
    E --> G["Notify checker + target creator"]
    F --> G
```

## Step 8 — Reporting

`ReportController` aggregates findings and remediation outcomes for the selected range. Reports are audit-ready because every status change is backed by a review row with a named reviewer and timestamp.

## Scan Profiles

| Profile       | Spider | Active scan | Default duration | Use case                          |
| ------------- | :----: | :---------: | :--------------: | --------------------------------- |
| OWASP Top 10  |  yes   |     yes     |      30 min      | Standard web assessment           |
| API Deep Scan |   no   |     yes     |      60 min      | API endpoints                     |
| Passive Only  |  yes   |     no      |      15 min      | Safe recon / production read-only |
