# 01 — System Architecture

## Overview

LyneFox is a monolithic Laravel application that serves an Inertia.js/React single-page front end and a JSON/HTTP API from the same process. It is the control plane between security operators and one or more **OWASP ZAP** scanners.

```mermaid
flowchart TB
    subgraph Client["Operator Browser (trusted network)"]
        UI["React + Inertia SPA<br/>Tailwind CSS · Material Symbols"]
    end

    subgraph App["LyneFox Application Server"]
        WEB["Laravel HTTP Kernel<br/>routes/web.php"]
        AUTH["Auth & Role Middleware<br/>checker · approver · master"]
        CTRL["Controllers<br/>Global · Target · ScanJob<br/>Vulnerability · Report · Register"]
        SVC["Services<br/>NotificationService"]
        ORM["Eloquent ORM"]
        NOTI["Notification Center<br/>system_notifications"]
        EVID["Evidence Store<br/>storage/app/public/remediation-evidence"]
    end

    subgraph Data["Data Layer"]
        DB[("MySQL<br/>users · targets · scan_jobs<br/>vulnerabilities · reviews · reports")]
        FS[("Public Disk<br/>evidence files")]
    end

    subgraph Scanner["OWASP ZAP"]
        ZAP["ZAP API<br/>spider / alerts"]
    end

    UI -- "Inertia XHR (same origin)" --> WEB
    WEB --> AUTH --> CTRL
    CTRL --> SVC
    CTRL --> ORM --> DB
    CTRL --> EVID --> FS
    SVC --> NOTI --> DB
    CTRL -- "HTTP (server-side, ZAP_URL + API key)" --> ZAP
    ZAP -- "JSON alerts" --> CTRL
```

## Component Responsibilities

| Component                         | Responsibility                                                                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **React/Inertia SPA**             | Renders pages, forms, dashboards. Uses relative URLs only, so the host/IP is irrelevant.        |
| **Laravel routes**                | `routes/web.php` groups guest routes (`/login`) and authenticated routes behind `auth`.         |
| **Role middleware / guards**      | Controllers call `isChecker()`, `isApprover()`, `isMaster()` and abort with `403` on violation. |
| **TargetController**              | Registers assets, validates scope, triggers scans, enforces the "verified before scan" rule.    |
| **ScanJobController**             | Creates scan jobs, polls ZAP spider progress, imports alerts as vulnerabilities.                |
| **VulnerabilityController**       | Builds the findings workspace and remediation timeline.                                         |
| **VulnerabilityReviewController** | Records remediation submissions, approvals/rejections, evidence files, and hashes.              |
| **ReportController**              | Aggregates remediation performance for executive reporting.                                     |
| **RegisterController**            | Master-only account provisioning and revocation.                                                |
| **NotificationService**           | Fans out DB-backed in-app notifications to the right roles.                                     |
| **SystemNotification model**      | Per-user inbox rows with `read_at` state.                                                       |

## Trust Boundaries

```mermaid
flowchart LR
    subgraph TB1["Boundary 1 — Untrusted"]
        Browser
    end
    subgraph TB2["Boundary 2 — Application"]
        Laravel
    end
    subgraph TB3["Boundary 3 — Scanner"]
        ZAP
    end
    subgraph TB4["Boundary 4 — Data"]
        DB[(DB)]
        Files[(Files)]
    end

    Browser -->|"session cookie + CSRF"| Laravel
    Laravel -->|"ZAP_URL + ZAP_API_KEY<br/>server-side only"| ZAP
    Laravel --> DB
    Laravel --> Files
```

- The **ZAP API key never reaches the browser**. Only `zapConfigured` and the endpoint are exposed, and only inside the authenticated settings drawer.
- The browser is treated as untrusted: every mutation is validated server-side and authorized by role.
- Evidence files are stored on the `public` disk directory but are **never exposed as static URLs**; an authenticated route streams them. Names, MIME types, and size are validated on upload.

## Technology Stack

| Layer    | Technology                                                                      |
| -------- | ------------------------------------------------------------------------------- |
| Backend  | PHP 8.3+, Laravel 13, Inertia Laravel 3                                         |
| Frontend | React 19, Inertia React 3, Tailwind CSS 4, Vite (vite-plus)                     |
| UI       | Geist variable font, Material Symbols, custom `#09090b`/`#38bdf8` design system |
| Database | MySQL (production), SQLite (tests)                                              |
| Scanner  | OWASP ZAP REST API                                                              |
| Files    | Laravel `public` disk + `storage:link`                                          |

## Deployment Topology

```mermaid
flowchart LR
    U["Operators"] -->|HTTPS| W["Web Server<br/>nginx / Apache + PHP-FPM"]
    W --> A["LyneFox (Laravel)"]
    A --> D[("MySQL")]
    A --> S[("Local storage<br/>evidence + reports")]
    A -->|"ZAP_URL"| Z["OWASP ZAP<br/>(same host or separate VM)"]
    Z --> T["Approved targets<br/>(internal apps)"]
```

ZAP may run on the same host or on a remote scanner VM. The only change between environments is the `ZAP_URL` value in `.env`.
