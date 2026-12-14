# Graph Report - lynefox  (2026-12-14)

## Corpus Check
- 137 files · ~45,087 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .neon 1)

## Summary
- 856 nodes · 1524 edges · 77 communities (47 shown, 30 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2b5e9204`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ManagementPage.tsx
- Inertia\Response
- Illuminate\Database\Schema\Blueprint
- GlobalPage.tsx
- VulnerabilityPage.tsx
- scan.ts
- User
- Target
- ScanJob
- PentestDataSeeder.php
- with
- AdminPagesTest.php
- Vulnerability
- dependencies
- compilerOptions
- Illuminate\Database\Eloquent\Relations\BelongsTo
- package.json
- ScanProfile
- scripts
- AppServiceProvider.php
- require-dev
- updates
- composer.json
- Version Check.request.yaml
- Scan OWASP Top 10 (Network Throttle).request.yaml
- Scan OWASP Top 10 (Rate limit).request.yaml
- Scan OWASP Top 10.request.yaml
- vite.config.ts
- devDependencies
- Add Task Progress.request.yaml
- Progress Check.request.yaml
- Scan OWASP Top 10 (by risk).request.yaml
- RegisterPage.tsx
- VulnerabilityController.php
- Scan OWASP Top 10 (short).request.yaml
- config
- require
- scripts
- clsx
- definition.yaml
- resources.yaml
- psr-4
- types/report.ts
- extra
- pnpm-workspace.yaml
- workspace.globals.yaml
- LayoutApp.tsx
- Illuminate\Http\Request
- @inertiajs/react
- ReportPage.tsx
- GlobalController.php
- Illuminate\Http\RedirectResponse
- package.json
- TargetController.php
- PentestDataSeeder
- bootstrap/app.php
- HandleInertiaRequests.php
- LoginPage.tsx
- react-dom
- deploy.sh script

## God Nodes (most connected - your core abstractions)
1. `Target` - 41 edges
2. `User` - 40 edges
3. `ScanJob` - 32 edges
4. `Vulnerability` - 25 edges
5. `@inertiajs/react` - 20 edges
6. `react` - 18 edges
7. `ScanProfile` - 17 edges
8. `reviewVulnerability()` - 16 edges
9. `PentestDataSeeder` - 14 edges
10. `compilerOptions` - 14 edges

## Surprising Connections (you probably didn't know these)
- `evidenceVulnerability()` --calls--> `ScanJob`  [EXTRACTED]
  tests/Feature/EvidenceNotificationTest.php → app/Models/ScanJob.php
- `reviewVulnerability()` --calls--> `ScanJob`  [EXTRACTED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/ScanJob.php
- `approvalProfile()` --references--> `ScanProfile`  [EXTRACTED]
  tests/Feature/TargetApprovalTest.php → app/Models/ScanProfile.php
- `evidenceVulnerability()` --calls--> `Target`  [EXTRACTED]
  tests/Feature/EvidenceNotificationTest.php → app/Models/Target.php
- `scanTarget()` --references--> `Target`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/Target.php

## Import Cycles
- None detected.

## Communities (77 total, 30 thin omitted)

### Community 0 - "ManagementPage.tsx"
Cohesion: 0.17
Nodes (13): AddTargetSection(), AddTargetSectionProps, ManagementHeaderSection(), ManagementHeaderSectionProps, TargetsListSection(), TargetsListSectionProps, FilterTab, ManagementPageProps (+5 more)

### Community 1 - "Inertia\Response"
Cohesion: 0.14
Nodes (6): Controller, GlobalController, ReportController, ScanProfileController, VulnerabilityController, VulnerabilityReviewController

### Community 2 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.07
Nodes (15): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#1}(), {closure#1}() (+7 more)

### Community 3 - "GlobalPage.tsx"
Cohesion: 0.11
Nodes (25): HeaderGlobalSection(), buildSparklinePaths(), MetricCardItem(), MetricsGlobalSection(), getScoreColor(), ProjectSecurityStatusGlobalSection(), VulnerabilityTrendGlobalSection(), buildTrendChart() (+17 more)

### Community 4 - "VulnerabilityPage.tsx"
Cohesion: 0.11
Nodes (24): formatFileSize(), Props, VulnerabilityActionsSection(), Props, VulnerabilityDetailsSection(), Props, VulnerabilityEmptyState(), Props (+16 more)

### Community 5 - "scan.ts"
Cohesion: 0.10
Nodes (28): api, ActiveScanSection(), getStatusDotClass(), getStatusLabel(), countAlertsBySeverity(), getAlerts(), OwaspAlertsSection(), getScanVisual() (+20 more)

### Community 7 - "Target"
Cohesion: 0.21
Nodes (9): {closure#4}(), Target, approvalProfile(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}() (+1 more)

### Community 8 - "ScanJob"
Cohesion: 0.14
Nodes (16): {closure#3}(), {closure#1}(), {closure#3}(), {closure#4}(), {closure#5}(), ScanJobController, ScanJob, {closure#1}() (+8 more)

### Community 10 - "with"
Cohesion: 0.10
Nodes (20): runs-on, steps, jobs, ci, name, on, pull_request, push (+12 more)

### Community 11 - "AdminPagesTest.php"
Cohesion: 0.16
Nodes (10): {closure#10}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#8}() (+2 more)

### Community 12 - "Vulnerability"
Cohesion: 0.14
Nodes (14): {closure#1}(), {closure#2}(), {closure#3}(), Vulnerability, {closure#1}(), {closure#2}(), evidenceVulnerability(), {closure#1}() (+6 more)

### Community 13 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, axios@^1.22.0, concurrently@^10.0.3, @fontsource-variable/geist@^5.3.1, @inertiajs/react@^3.0.0, material-symbols@^0.50.0, react@^19.2.0, tailwindcss@^4.0.0 (+11 more)

### Community 14 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution (+7 more)

### Community 16 - "package.json"
Cohesion: 0.22
Nodes (9): optionalDependencies, @laravel/multiplex@^0.4.1, lightningcss-linux-x64-gnu@^1.29.1, @rollup/rollup-linux-x64-gnu@4.9.5, @tailwindcss/oxide-linux-x64-gnu@^4.0.1, @laravel/multiplex, lightningcss-linux-x64-gnu, @rollup/rollup-linux-x64-gnu (+1 more)

### Community 18 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, ci:check, dev, lint, lint:check, post-autoload-dump, post-create-project-cmd, post-root-package-install (+5 more)

### Community 20 - "require-dev"
Cohesion: 0.17
Nodes (12): require-dev, fakerphp/faker, larastan/larastan, laravel/boost, laravel/pail, laravel/pao, laravel/pint, laravel/sail (+4 more)

### Community 21 - "updates"
Cohesion: 0.17
Nodes (11): default-days, patterns, github-actions, interval, updates, cooldown, directory, groups (+3 more)

### Community 22 - "composer.json"
Cohesion: 0.18
Nodes (10): autoload-dev, psr-4, description, keywords, license, minimum-stability, name, Tests\\ (+2 more)

### Community 23 - "Version Check.request.yaml"
Cohesion: 0.18
Nodes (10): headers, disabled, key, value, $kind, method, order, queryParams (+2 more)

### Community 24 - "Scan OWASP Top 10 (Network Throttle).request.yaml"
Cohesion: 0.20
Nodes (9): $kind, method, order, queryParams, apikey, count, start, url (+1 more)

### Community 25 - "Scan OWASP Top 10 (Rate limit).request.yaml"
Cohesion: 0.20
Nodes (9): $kind, method, order, queryParams, apikey, count, start, url (+1 more)

### Community 26 - "Scan OWASP Top 10.request.yaml"
Cohesion: 0.20
Nodes (9): $kind, method, order, queryParams, apikey, count, start, url (+1 more)

### Community 27 - "vite.config.ts"
Cohesion: 0.20
Nodes (9): @inertiajs/vite@^3.0.0, laravel-vite-plugin@^3.1, @tailwindcss/vite@^4.1.11, @vitejs/plugin-react@^6.2.0, @inertiajs/vite, laravel-vite-plugin, @tailwindcss/vite, vite-plus (+1 more)

### Community 28 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, @laravel/vite-plugin-wayfinder@^0.1.3, oxc-transform-react@^0.156.0, @types/node@^22.13.5, vite-plus@1.8.0, @laravel/vite-plugin-wayfinder, oxc-transform-react, @types/node

### Community 29 - "Add Task Progress.request.yaml"
Cohesion: 0.22
Nodes (8): $kind, method, order, queryParams, apikey, recurse, url, url

### Community 30 - "Progress Check.request.yaml"
Cohesion: 0.22
Nodes (8): $kind, method, order, queryParams, disabled, key, value, url

### Community 31 - "Scan OWASP Top 10 (by risk).request.yaml"
Cohesion: 0.22
Nodes (8): $kind, method, order, queryParams, disabled, key, value, url

### Community 32 - "RegisterPage.tsx"
Cohesion: 0.14
Nodes (12): getRoleMeta(), RegisteredUserRow, RegisterPage(), RegisterPageProps, ROLE_OPTIONS, Auth, User, UserRole (+4 more)

### Community 33 - "VulnerabilityController.php"
Cohesion: 0.22
Nodes (4): {closure#1}(), {closure#2}(), {closure#3}(), VulnerabilityReview

### Community 34 - "Scan OWASP Top 10 (short).request.yaml"
Cohesion: 0.25
Nodes (7): $kind, method, order, queryParams, apikey, baseurl, url

### Community 35 - "config"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 36 - "require"
Cohesion: 0.29
Nodes (7): require, inertiajs/inertia-laravel, laravel/framework, laravel/sanctum, laravel/tinker, laravel/wayfinder, php

### Community 37 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, build:ssr, check, check:fix, dev, types:check

### Community 38 - "clsx"
Cohesion: 0.33
Nodes (4): clsx@^2.1.1, tailwind-merge@^3.0.1, clsx, tailwind-merge

### Community 39 - "definition.yaml"
Cohesion: 0.33
Nodes (5): description, $kind, variables, apikey, zapurl

### Community 40 - "resources.yaml"
Cohesion: 0.33
Nodes (5): cloudResources, collections, ../postman/collections/ZAProxy, workspace, id

### Community 41 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 43 - "types/report.ts"
Cohesion: 0.40
Nodes (4): ProgressSeriesPoint, ReportArchiveItem, ReportPageProps, ReportProjectRow

### Community 46 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 49 - "LayoutApp.tsx"
Cohesion: 0.11
Nodes (14): react, AuthUser, InboxNotification, LayoutApp(), handleNotificationClick(), LayoutAppProps, NAV_ITEMS, NavItem (+6 more)

### Community 62 - "@inertiajs/react"
Cohesion: 0.18
Nodes (8): @inertiajs/react, HeaderReportSection(), HeaderReportSectionProps, MaterialIcon(), RANGES, ProjectSummarySection(), ProjectSummarySectionProps, ReportProjectRow

### Community 63 - "ReportPage.tsx"
Cohesion: 0.30
Nodes (9): GeneratedReportsSection(), GeneratedReportsSectionProps, buildProgressChart(), RemediationSection(), RemediationSectionProps, ProgressSeriesPoint, ReportArchiveItem, ReportPageProps (+1 more)

### Community 64 - "GlobalController.php"
Cohesion: 0.15
Nodes (4): LoginController, {closure#2}(), {closure#4}(), {closure#1}()

### Community 66 - "package.json"
Cohesion: 0.15
Nodes (12): geist@^1.10.0, @types/react-dom@^19.2.0, description, name, overrides, vite, private, $schema (+4 more)

### Community 67 - "TargetController.php"
Cohesion: 0.24
Nodes (4): {closure#1}(), {closure#2}(), TargetController, NotificationService

### Community 69 - "bootstrap/app.php"
Cohesion: 0.28
Nodes (3): {closure#1}(), {closure#2}(), {closure#3}()

### Community 71 - "LoginPage.tsx"
Cohesion: 0.53
Nodes (3): FoxMark(), Logo(), LoginPage()

## Knowledge Gaps
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@inertiajs/react` connect `@inertiajs/react` to `ManagementPage.tsx`, `RegisterPage.tsx`, `package.json`, `GlobalPage.tsx`, `VulnerabilityPage.tsx`, `scan.ts`, `LoginPage.tsx`, `dependencies`, `LayoutApp.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Inertia\Response` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `LayoutApp.tsx` to `ManagementPage.tsx`, `RegisterPage.tsx`, `package.json`, `GlobalPage.tsx`, `VulnerabilityPage.tsx`, `scan.ts`, `LoginPage.tsx`, `dependencies`, `@inertiajs/react`, `ReportPage.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Illuminate\Database\Schema\Blueprint` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `User` connect `User` to `GlobalController.php`, `Inertia\Response`, `VulnerabilityController.php`, `TargetController.php`, `PentestDataSeeder`, `Target`, `ScanJob`, `PentestDataSeeder.php`, `AdminPagesTest.php`, `Vulnerability`, `Illuminate\Http\Request`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `GlobalPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11363636363636363 - nodes in this community are weakly interconnected._
- **Should `VulnerabilityPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11463414634146342 - nodes in this community are weakly interconnected._