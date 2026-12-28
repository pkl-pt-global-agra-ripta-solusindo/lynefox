# 03 — User Access Workflow

LyneFox does **not** allow public self-registration. Accounts are provisioned by a Master Admin, which keeps access auditable and aligned with a least-privilege model.

## Roles

| Role             | Code             | Capabilities                                                                                             |
| ---------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| **Master Admin** | `admin_master`   | Everything: account provisioning/revocation, target validation, scans, remediation decisions, reporting. |
| **Approver**     | `admin_approver` | Validate targets, approve/reject remediation, generate reports. Cannot manage accounts.                  |
| **Checker**      | `admin_checker`  | Register targets, start scans, triage findings, submit remediation with evidence. Cannot approve.        |

## Provisioning Flow

```mermaid
flowchart TD
    A["Master Admin signs in"] --> B["Open Accounts page (/register)"]
    B --> C["Enter name · email · role · password"]
    C --> D{"Validation<br/>unique email · role whitelist · password ≥ 8"}
    D -- "Invalid" --> E["Inline error, form retained"]
    E --> C
    D -- "Valid" --> F["Account created (hashed password)"]
    F --> G["In-app notification to new user"]
    F --> H["In-app notification to master(s)"]
    G --> I["User signs in with credentials"]
    H --> I
```

### Revocation

```mermaid
sequenceDiagram
    participant M as Master
    participant App as LyneFox
    participant DB as Database
    M->>App: DELETE /register/{user}
    App->>App: assert isMaster() && not self
    App->>DB: delete user (cascades notifications)
    DB-->>App: ok
    App-->>M: flash "Account removed"
```

A master cannot delete their own account; the request is rejected with `422`.

## Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant App as Laravel
    participant S as Session
    U->>App: GET /login
    App-->>U: Login page (guest only)
    U->>App: POST /login (email, password, remember)
    App->>App: throttle 5 attempts / minute
    App->>App: verify credentials
    alt Valid
        App->>S: regenerate session
        App-->>U: 302 to dashboard
    else Invalid
        App-->>U: 422 with error, password field reset
    end
```

## Authorization Enforcement

```mermaid
flowchart LR
    R["Request"] --> G{"auth middleware"}
    G -- "guest" --> L["Redirect /login"]
    G -- "authenticated" --> P{"Controller role check"}
    P -- "allowed" --> H["Handle action"]
    P -- "denied" --> X["403 Forbidden"]
```

- `guest` middleware keeps authenticated users away from `/login`.
- `auth` middleware protects every workspace route.
- Sensitive actions add explicit checks: `verify` requires an approver, account management requires a master, remediation decisions require an approver, fix submission requires a checker.
- Notifications are scoped to `user_id`; reading another user's notification returns `403`.

## Session & Password Handling

- Passwords are hashed with bcrypt (`BCRYPT_ROUNDS=12`).
- Login is rate-limited to 5 attempts per minute per client.
- Sessions are database-backed and regenerated on login.
- "Keep me signed in" uses a remember cookie.
