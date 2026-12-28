# 08 — Error Handling Workflow

LyneFox distinguishes between **user-correctable errors**, **authorization failures**, **integration failures**, and **unexpected exceptions**, and responds to each consistently.

## Error Taxonomy

| Class          | HTTP           | Example                                          | User sees                          |
| -------------- | -------------- | ------------------------------------------------ | ---------------------------------- |
| Validation     | 422            | Missing email, weak password, wrong file type    | Inline field errors, form retained |
| Authentication | 401 / redirect | No session                                       | Redirect to `/login`               |
| Authorization  | 403            | Checker tries to approve; unverified target scan | Forbidden, no state change         |
| Not found      | 404            | Unknown target/notification                      | Not found page                     |
| Integration    | logged         | ZAP timeout / connection refused                 | Last known state + warning log     |
| Unexpected     | 500            | Bug / DB failure                                 | Generic error page, detailed log   |

## Request Lifecycle

```mermaid
flowchart TD
    A["HTTP request"] --> B{"CSRF valid?"}
    B -- "no" --> B1["419 / reject"]
    B -- "yes" --> C{"Authenticated?"}
    C -- "no" --> C1["302 /login (or 401 for JSON)"]
    C -- "yes" --> D{"Role allowed?"}
    D -- "no" --> D1["403 Forbidden"]
    D -- "yes" --> E{"Validation passes?"}
    E -- "no" --> E1["422 + field errors"]
    E -- "yes" --> F["Business logic"]
    F --> G{"Integration call?"}
    G -- "fails" --> G1["Log + fallback state"]
    G -- "ok" --> H["Persist + notify"]
    G1 --> H
    H --> I["Redirect back + flash message"]
```

## Authorization Failures

```mermaid
sequenceDiagram
    participant C as Checker
    participant App as LyneFox
    C->>App: POST /targets/{id}/verify
    App->>App: abort_unless(isApprover(), 403)
    App-->>C: 403 Forbidden
    Note over App: No database change, no notification
```

The unverified-scan guard is security-critical: the API returns `403` and makes **no outbound ZAP call**.

## ZAP / Integration Failures

```mermaid
flowchart TD
    A["ZAP call"] --> B{"Exception?"}
    B -- "timeout" --> C["Log warning"]
    B -- "connection refused" --> D["Log error"]
    B -- "non-2xx" --> E["Log response status"]
    C --> F["Keep stored progress/status"]
    D --> F
    E --> F
    F --> G["UI shows ZAP not configured / stalled"]
    G --> H["Operator checks ZAP service & ZAP_URL"]
```

- Polling is skipped for jobs that are not `running`, avoiding repeated timeouts.
- Side-effect calls (pause/resume/stop) swallow transport errors so the UI stays responsive.
- The header indicator reflects whether `ZAP_URL` is configured.

## Evidence Upload Failures

| Condition                 | Result                                                |
| ------------------------- | ----------------------------------------------------- |
| File > 10 MB              | `422` validation error, no review created             |
| Disallowed extension/MIME | `422` validation error                                |
| No notes **and** no file  | `422` "Provide remediation notes or an evidence file" |
| Storage write fails       | Exception logged; transaction not committed           |

## Notification Failures

`NotificationService` wraps every insert in `try/catch` and calls `report($e)`. A notification problem never rolls back a scan, approval, or account creation.

## Flash & UI Feedback

```mermaid
flowchart LR
    A["RedirectResponse with('success'|'error')"] --> B["HandleInertiaRequests shares flash"]
    B --> C["LayoutApp renders banner"]
    C --> D["Auto-clears on next navigation / dismiss"]
```

- Success banners use the green token, error banners use red.
- Validation errors are rendered next to their fields by each form.
- The banner is dismissible and resets when the flash message changes.

## Logging & Diagnostics

- All integration and notification exceptions are reported through Laravel's exception handler (`report($e)`) and written to `storage/logs/laravel.log`.
- `APP_DEBUG=true` only in local development; production must run with `APP_DEBUG=false`.
- Operators can reproduce issues by checking `laravel.log`, the scan job status, and `ZAP_URL` reachability.

## Recovery Checklist

1. Check the flash/banner and field errors in the UI.
2. Check `storage/logs/laravel.log` for the exception and stack trace.
3. Verify ZAP is running and reachable at `ZAP_URL`.
4. Verify the target is still `is_verified`.
5. Re-run the action; scans are idempotent by fingerprint.
