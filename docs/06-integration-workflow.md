# 06 — Integration Workflow (OWASP ZAP)

LyneFox integrates with OWASP ZAP over its REST API. The integration is deliberately thin and configuration-driven so the same build works against a local or remote scanner.

## Configuration Contract

| Variable      | Purpose                         | Example                 |
| ------------- | ------------------------------- | ----------------------- |
| `ZAP_URL`     | Base URL of the ZAP API         | `http://127.0.0.1:8080` |
| `ZAP_API_KEY` | ZAP API key (`apikey` param)    | `changeme`              |
| `ZAP_TIMEOUT` | Outbound HTTP timeout (seconds) | `120`                   |

These are read exclusively through `config('services.zap.*')`:

```php
// config/services.php
'zap' => [
    'url'   => env('ZAP_URL', 'http://127.0.0.1:8080'),
    'key'   => env('ZAP_API_KEY'),
    'timeout' => (int) env('ZAP_TIMEOUT', 120),
],
```

> No controller, model, or front-end file contains a hardcoded ZAP host. Moving to a new server only requires editing `.env`.

## Integration Sequence

```mermaid
sequenceDiagram
    participant C as Checker
    participant App as LyneFox
    participant ZAP as ZAP API
    C->>App: POST /scan-jobs
    App->>App: verify target.is_verified
    App->>ZAP: GET /JSON/spider/action/scan/?url=...&apikey=...
    ZAP-->>App: { "scan": "42" }
    App->>App: save scan_job(zap_scan_id=42, status=running)
    loop while running
        App->>ZAP: GET /JSON/spider/view/status/?scanId=42
        ZAP-->>App: { "status": "65" }
        App->>App: progress = 65
    end
    App->>ZAP: GET /JSON/core/view/alerts/?baseurl=...
    ZAP-->>App: [ alerts... ]
    App->>App: upsert vulnerabilities by fingerprint
```

## Endpoint Usage

| Operation             | ZAP Endpoint                               | Called from                              |
| --------------------- | ------------------------------------------ | ---------------------------------------- |
| Start spider          | `/JSON/spider/action/scan/`                | `TargetController` (addtask)             |
| Spider status         | `/JSON/spider/view/status/`                | `ScanJobController::syncProgress`        |
| Pause / resume / stop | `/JSON/spider/action/{pause,resume,stop}/` | `ScanJobController::updateStatus`        |
| Fetch alerts          | `/JSON/core/view/alerts/`                  | `ScanJobController::syncVulnerabilities` |

## Fingerprint & Deduplication

```mermaid
flowchart LR
    A["Alert"] --> B["fingerprint = SHA-256(target.id|pluginId|url|parameter)"]
    B --> C{"Exists?"}
    C -- "yes" --> D["Update severity/evidence"]
    C -- "no" --> E["Insert new finding"]
```

This makes repeated scans idempotent and keeps the remediation status attached to the same finding across re-scans.

## Failure & Timeout Behavior

```mermaid
flowchart TD
    A["ZAP call"] --> B{"HTTP ok?"}
    B -- "yes" --> C["Process response"]
    B -- "timeout" --> D["Log warning, keep last known state"]
    B -- "connection refused" --> E["Log error, mark scan not progressing"]
    D --> F["Operator retries or checks ZAP service"]
    E --> F
```

- Progress polling only runs for jobs whose `status` is `running`; queued/paused jobs do not consume timeout budget.
- Side-effect calls (pause/resume/stop) use a short timeout and never throw into the UI.
- `zapConfigured` in the shared props lets the UI show "ZAP not configured" instead of failing silently.

## Network Requirements

```mermaid
flowchart LR
    A["LyneFox host"] -->|"TCP 8080 (or configured)"| Z["ZAP host"]
    Z -->|"HTTP/HTTPS"| T["Target assets"]
    U["Operator browser"] -->|"TCP 80/443"| A
```

Ensure the scanner can reach the target and the app server can reach the scanner. Firewall rules should be scoped to these flows only.
