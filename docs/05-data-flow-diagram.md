# 05 — Data Flow Diagram (DFD)

## Level 0 — Context

```mermaid
flowchart LR
    U["Administrator<br/>(Checker / Approver / Master)"] -- "credentials, targets,<br/>scan requests, reviews" --> S["LyneFox"]
    S -- "dashboards, findings,<br/>notifications, reports" --> U
    S -- "spider + alert queries" --> Z["OWASP ZAP"]
    Z -- "scan progress,<br/>alerts" --> S
    Z -- "scan traffic" --> T["Authorized Targets"]
```

## Level 1 — Major Processes

```mermaid
flowchart TD
    U["Administrator"]

    P1["1.0 Authenticate<br/>& Authorize"]
    P2["2.0 Manage Targets<br/>& Scope"]
    P3["3.0 Orchestrate<br/>Scans"]
    P4["4.0 Manage Findings<br/>& Remediation"]
    P5["5.0 Generate<br/>Reports"]
    P6["6.0 Deliver<br/>Notifications"]

    D1[("D1 Users")]
    D2[("D2 Targets")]
    D3[("D3 Scan Jobs")]
    D4[("D4 Vulnerabilities")]
    D5[("D5 Reviews + Evidence")]
    D6[("D6 Reports")]
    D7[("D7 Notifications")]

    Z["OWASP ZAP"]
    F[("Evidence Files")]

    U -->|credentials| P1
    P1 --> D1
    P1 -->|session| U

    U -->|target data| P2
    P2 --> D2

    U -->|scan request| P3
    P3 -->|verified target URL| Z
    Z -->|progress / alerts| P3
    P3 --> D3
    P3 --> D4

    U -->|triage / review| P4
    P4 --> D4
    P4 --> D5
    P4 -->|attachment| F
    P4 -->|event| P6

    U -->|report request| P5
    P5 --> D4
    P5 --> D6

    P6 --> D7
    D7 -->|inbox| U
```

## Data Stores

| Store                  | Key Fields                                                                                 | Notes                    |
| ---------------------- | ------------------------------------------------------------------------------------------ | ------------------------ |
| **D1 Users**           | id, name, email, password (bcrypt), role                                                   | Created only by a master |
| **D2 Targets**         | id, name, target_url, type, environment, is_verified, creator_id                           | Scope gate for scanning  |
| **D3 Scan Jobs**       | id, target_id, profile_id, zap_scan_id, status, progress, timestamps                       | One per scan             |
| **D4 Vulnerabilities** | id, fingerprint, severity, owasp_category, cwe_id, url, payload, evidence, status          | Deduplicated             |
| **D5 Reviews**         | id, vulnerability_id, reviewer_id, action, proof_notes, attachment metadata, evidence_hash | Immutable audit trail    |
| **D6 Reports**         | id, target_id, title, format, file_path, executive_summary                                 | Generated summaries      |
| **D7 Notifications**   | id, user_id, type, title, message, link, read_at                                           | Per-user inbox           |

## Data Movement Matrix

| From → To         | Data                      | Channel                                 | Protection                             |
| ----------------- | ------------------------- | --------------------------------------- | -------------------------------------- |
| Browser → Laravel | Credentials, forms, files | HTTPS                                   | CSRF token, session cookie, validation |
| Laravel → MySQL   | All records               | Local socket/TCP                        | DB credentials from `.env`             |
| Laravel → ZAP     | URL, scan ID              | HTTP(S)                                 | `ZAP_API_KEY`, server-side only        |
| ZAP → Laravel     | Progress, alerts JSON     | HTTP(S)                                 | Timeout + error handling               |
| Laravel → Files   | Evidence uploads          | Filesystem                              | MIME + size validation, SHA-256        |
| Laravel → Browser | Evidence downloads        | HTTPS via authenticated streaming route | Session + ownership check              |

## Timezone Handling

```mermaid
flowchart LR
    DB[("Stored as UTC")] -->|read| APP["Laravel<br/>APP_TIMEZONE=Asia/Jakarta"]
    APP -->|"format('d M Y, H:i T')"| UI["Rendered UTC+7 with label"]
    UI -->|write| APP -->|"now() → UTC"| DB
```

All timestamps are persisted in UTC by Laravel and formatted at the presentation boundary using the configured application timezone. This keeps scans, reviews, notifications, activity, and reports consistent.
