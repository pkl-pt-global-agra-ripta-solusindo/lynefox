# 02 — Business Process Flow

The business process describes how a penetration-testing engagement moves through LyneFox, independently of the software implementation.

## End-to-End Lifecycle

```mermaid
flowchart TD
    A["Engagement requested"] --> B["Master Admin provisions accounts<br/>checker / approver"]
    B --> C["Checker registers a target<br/>URL · type · environment · scope justification"]
    C --> D{"Approver validates scope?"}
    D -- "Reject / request change" --> C
    D -- "Approve" --> E["Target becomes VERIFIED"]
    E --> F["Checker starts an OWASP ZAP scan<br/>profile + duration"]
    F --> G["ZAP spiders the target<br/>LyneFox polls progress"]
    G --> H["Findings imported<br/>severity · OWASP · CWE · evidence"]
    H --> I["Checker triages and submits fixes<br/>notes + evidence attachment"]
    I --> J{"Approver verifies evidence"}
    J -- "Approve" --> K["Finding RESOLVED<br/>audit trail sealed"]
    J -- "Reject" --> L["Finding re-opened"]
    L --> I
    K --> M["Executive report generated"]
    H --> M
    M --> N["Management review & sign-off"]
```

## RACI Summary

| Activity                      | Checker | Approver | Master |
| ----------------------------- | :-----: | :------: | :----: |
| Register target               |  **R**  |    I     |   A    |
| Validate target scope         |    I    |  **R**   |   A    |
| Start scan                    |  **R**  |    C     |   A    |
| Triage findings               |  **R**  |    C     |   A    |
| Submit remediation + evidence |  **R**  |    I     |   A    |
| Approve / reject remediation  |    I    |  **R**   |   A    |
| Generate report               |    C    |  **R**   |   A    |
| Provision / revoke accounts   |    —    |    —     | **R**  |

`R` responsible · `A` accountable · `C` consulted · `I` informed.

## Business Rules

1. **No unvalidated scanning.** The API refuses to start a ZAP spider for any target whose `is_verified` flag is false (`403`).
2. **No self-approval.** Remediation decisions are made by approvers, not by the checker who submitted the fix.
3. **Evidence is mandatory to progress.** A remediation submission must contain either notes or an attachment.
4. **Every decision is attributable.** Reviews record the reviewer, timestamp, action, notes, attachment metadata, and SHA-256 hash.
5. **Resolved means verified.** A finding only becomes `resolved` after an approver accepts it; rejection returns it to `open`.
6. **Accounts are invitation-only.** No public registration; only a Master Admin can create accounts.

## Status Model

```mermaid
stateDiagram-v2
    [*] --> open: Finding imported
    open --> in_progress: Checker triages
    in_progress --> pending_approval: Fix + evidence submitted
    pending_approval --> resolved: Approver accepts
    pending_approval --> open: Approver rejects
    open --> false_positive: Marked false positive
    resolved --> [*]
    false_positive --> [*]
```
