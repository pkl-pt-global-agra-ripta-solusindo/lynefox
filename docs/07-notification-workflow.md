# 07 — Notification Workflow

LyneFox uses **real, database-backed in-app notifications**. There is no dummy notification data: every inbox row is produced by an actual system event and can be marked read or unread.

## Data Model

`system_notifications`:

| Column                      | Type                | Purpose                           |
| --------------------------- | ------------------- | --------------------------------- |
| `id`                        | bigint              | Primary key                       |
| `user_id`                   | FK users            | Inbox owner (per-user read state) |
| `type`                      | string              | Event key, e.g. `scan.completed`  |
| `title`                     | string              | Short heading                     |
| `message`                   | text                | Human-readable detail             |
| `link`                      | string, nullable    | Deep link into the app            |
| `data`                      | json, nullable      | Structured event metadata         |
| `read_at`                   | timestamp, nullable | `NULL` = unread                   |
| `created_at` / `updated_at` | timestamps          | Ordering (rendered in UTC+7)      |

## Event → Recipient Matrix

| Event                 | Type                    | Recipients                 | Trigger                               |
| --------------------- | ----------------------- | -------------------------- | ------------------------------------- |
| Target registered     | `target.submitted`      | Approvers, Masters         | `TargetController@store`              |
| Target validated      | `target.verified`       | Checkers, Masters, creator | `TargetController@verify`             |
| Scan started          | `scan.started`          | All admins (except actor)  | `ScanJobController@store`             |
| Scan completed        | `scan.completed`        | All admins                 | `ScanJobController@syncProgress`      |
| Fix submitted         | `remediation.submitted` | Approvers, Masters         | `VulnerabilityReviewController@store` |
| Fix approved/rejected | `remediation.*`         | Checkers, Masters, creator | `VulnerabilityReviewController@store` |
| Account created       | `account.created`       | The new user               | `RegisterController@store`            |
| Account provisioned   | `account.provisioned`   | Masters (except actor)     | `RegisterController@store`            |

## Lifecycle

```mermaid
flowchart TD
    A["Domain event occurs"] --> B["NotificationService"]
    B --> C{"Audience"}
    C -- "role list" --> D["toRoles()"]
    C -- "one user" --> E["toUser()"]
    C -- "all admins" --> F["toAll()"]
    D --> G["Bulk insert one row per recipient"]
    E --> G
    F --> G
    G --> H[("system_notifications")]
    H --> I["HandleInertiaRequests shares<br/>latest 15 + unread count"]
    I --> J["Header bell + Notification Center"]
    J --> K{"User action"}
    K -- "open item" --> L["POST /notifications/{id}/read"]
    K -- "mark all" --> M["POST /notifications/read-all"]
    K -- "clear" --> N["DELETE /notifications"]
    L --> O["read_at = now()"]
    M --> O
    N --> P["Rows deleted"]
```

## Delivery Guarantees

```mermaid
sequenceDiagram
    participant E as Event
    participant S as NotificationService
    participant DB as Database
    participant U as User
    E->>S: notify(...)
    S->>DB: insert rows
    alt Insert fails
        S->>S: report($e) — event still succeeds
    end
    U->>DB: GET page
    DB-->>U: shared props (latest 15, unread count)
```

- Notifications are **best-effort**: a notification failure is reported but never blocks the business action (scan, approval, account creation).
- Fan-out is a single bulk insert for performance.
- Each recipient has an independent `read_at`, so one user reading a message does not affect others.

## UI Behaviour

- The bell badge shows the unread count (capped at `9+`).
- The panel lists the latest 15 notifications, newest first, with a type icon and relative timestamp.
- Clicking an unread item marks it read and navigates to its deep link.
- **Mark all read** and **Clear** are available in the header.
- The empty state explicitly says real system activity will appear here, reinforcing that this is not seeded demo content.

## Security

- `NotificationController@markRead` asserts `notification.user_id === auth()->id()`, otherwise `403`.
- `read-all` and `clear` operate only on the authenticated user's own rows.
- `data` payloads contain identifiers, not secrets.
