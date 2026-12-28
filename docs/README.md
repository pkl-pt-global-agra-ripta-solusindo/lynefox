# LyneFox — Engineering & Operations Documentation

LyneFox is an internal penetration-testing management platform built on **Laravel + Inertia + React**. It orchestrates **OWASP ZAP** scans against administrator-approved targets, tracks vulnerabilities, and enforces an evidence-based remediation workflow with role separation.

This folder is the single source of truth for how the system is architected, used, operated, and deployed.

| #   | Document                                                           | Purpose                                                 |
| --- | ------------------------------------------------------------------ | ------------------------------------------------------- |
| 01  | [System Architecture](01-system-architecture.md)                   | Runtime components, trust boundaries, technology stack  |
| 02  | [Business Process Flow](02-business-process-flow.md)               | End-to-end business lifecycle of an assessment          |
| 03  | [User Access Workflow](03-user-access-workflow.md)                 | Account provisioning, roles, authentication, revocation |
| 04  | [Security Assessment Workflow](04-security-assessment-workflow.md) | Target validation → scan → findings → remediation       |
| 05  | [Data Flow Diagram](05-data-flow-diagram.md)                       | DFD Level 0/1, data stores, data movement               |
| 06  | [Integration Workflow](06-integration-workflow.md)                 | OWASP ZAP integration and configuration contract        |
| 07  | [Notification Workflow](07-notification-workflow.md)               | Event-driven in-app notification lifecycle              |
| 08  | [Error Handling Workflow](08-error-handling-workflow.md)           | Failure modes, fallbacks, and operator response         |
| 09  | [Deployment Workflow](09-deployment-workflow.md)                   | Portable deployment to any server/IP                    |

## Core Principles

1. **Real backend, no mock data.** Every number in the UI is read from the database through a controller. The demo dataset is opt-in via `SEED_DEMO_DATA`.
2. **Scope before scan.** A target must be registered and validated by an approver before ZAP can touch it.
3. **Role separation of duties.** Checkers submit remediation; approvers accept or reject it; masters manage accounts.
4. **Evidence over claims.** A remediation can carry a file, its SHA-256 digest, and an immutable review timeline.
5. **Configuration over code.** ZAP endpoint, timezone, database, and app URL come from `.env` — never from source.
6. **Timezone consistency.** All timestamps are stored in UTC and rendered in the configured application timezone (`Asia/Jakarta`, UTC+7).
