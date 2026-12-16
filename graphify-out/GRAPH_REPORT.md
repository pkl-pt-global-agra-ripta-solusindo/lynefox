# Graph Report - lynefox  (2026-12-16)

## Corpus Check
- 153 files · ~52,767 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .neon 1)

## Summary
- 976 nodes · 1780 edges · 94 communities (56 shown, 38 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9c0461ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ManagementPage.tsx
- LayoutApp.tsx
- Illuminate\Database\Schema\Blueprint
- GlobalPage.tsx
- VulnerabilityPage.tsx
- LayoutApp.tsx
- User
- DatabaseSeeder.php
- ScanJobTest.php
- PentestDataSeeder.php
- with
- AdminPagesTest.php
- EvidenceNotificationTest.php
- app.tsx
- compilerOptions
- Target.php
- package.json
- ScanJob.php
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
- ScanJobController.php
- Add Task Progress.request.yaml
- Progress Check.request.yaml
- Scan OWASP Top 10 (by risk).request.yaml
- RegisterPage.tsx
- ScanProfile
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
- ScanProfilePage.tsx
- Illuminate\Http\Request
- Illuminate\Database\Eloquent\Relations\BelongsTo
- ReportPage.tsx
- management.ts
- reviewVulnerability
- Illuminate\Http\RedirectResponse
- Logo
- Target
- bootstrap/app.php
- Controller
- Inertia\Response
- NotificationService.php
- dependencies
- deploy.sh script
- optionalDependencies
- @inertiajs/react
- ScanProfileTest.php
- 0001_01_01_000001_create_cache_table.php
- Illuminate\Support\Facades\Schema
- Illuminate\Database\Migrations\Migration
- 2026_12_16_000000_add_scan_stage_columns_to_scan_jobs_table.php
- 2026_12_16_000001_add_ajax_spider_enabled_to_scan_profiles_table.php
- 2026_12_16_000002_drop_zap_scan_policy_from_scan_profiles_table.php
- 2026_12_02_031607_create_scan_profiles_table.php
- 2026_12_02_031608_create_targets_table.php
- 2026_12_02_031609_create_scan_jobs_table.php
- 2026_12_02_031610_create_vulnerabilities_table.php
- 2026_12_03_085002_create_personal_access_tokens_table.php
- 2026_12_11_000001_create_system_notifications_table.php
- 2026_12_14_103619_alert_translation.php
- buildTrendChart

## God Nodes (most connected - your core abstractions)
1. `User` - 27 edges
2. `react` - 23 edges
3. `@inertiajs/react` - 22 edges
4. `ScanProfile` - 21 edges
5. `VulnerabilityPage()` - 18 edges
6. `reviewVulnerability()` - 17 edges
7. `scanTarget()` - 15 edges
8. `Target` - 15 edges
9. `ScanJob` - 15 edges
10. `VulnerabilityItem` - 14 edges

## Surprising Connections (you probably didn't know these)
- `evidenceVulnerability()` --calls--> `ScanJob`  [INFERRED]
  tests/Feature/EvidenceNotificationTest.php → app/Models/ScanJob.php
- `evidenceVulnerability()` --calls--> `Target`  [INFERRED]
  tests/Feature/EvidenceNotificationTest.php → app/Models/Target.php
- `{closure#5}()` --calls--> `Target`  [INFERRED]
  tests/Feature/ScanProfileTest.php → app/Models/Target.php
- `reviewVulnerability()` --calls--> `ScanJob`  [INFERRED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/ScanJob.php
- `reviewVulnerability()` --calls--> `Target`  [INFERRED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/Target.php

## Import Cycles
- None detected.

## Communities (94 total, 38 thin omitted)

### Community 0 - "ManagementPage.tsx"
Cohesion: 0.23
Nodes (7): react, AddTargetSection(), AddTargetSectionProps, ManagementHeaderSection(), ManagementHeaderSectionProps, TargetsListSection(), ManagementPage()

### Community 1 - "LayoutApp.tsx"
Cohesion: 0.11
Nodes (14): AuthUser, InboxNotification, LayoutApp(), handleNotificationClick(), LayoutAppProps, NAV_ITEMS, NavItem, PAGE_META (+6 more)

### Community 2 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.24
Nodes (5): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}()

### Community 3 - "GlobalPage.tsx"
Cohesion: 0.14
Nodes (19): HeaderGlobalSection(), buildSparklinePaths(), MetricCardItem(), MetricsGlobalSection(), VulnerabilityTrendGlobalSection(), VulnerabilityTrendOverTimeGlobalSection(), AuditRow, GlobalPageProps (+11 more)

### Community 4 - "VulnerabilityPage.tsx"
Cohesion: 0.06
Nodes (56): Props, RemediationWorkflowSection(), PocTab, Props, VulnerabilityActionsSection(), Props, VulnerabilityDetailsSection(), Props (+48 more)

### Community 5 - "LayoutApp.tsx"
Cohesion: 0.08
Nodes (34): axios@^1.22.0, axios, api, configuredBaseUrl, ActiveScanSection(), getStatusIcon(), getStatusIconClass(), getStatusLabel() (+26 more)

### Community 8 - "ScanJobTest.php"
Cohesion: 0.18
Nodes (15): ScanJob, {closure#1}(), {closure#12}(), {closure#16}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}() (+7 more)

### Community 10 - "with"
Cohesion: 0.10
Nodes (20): runs-on, steps, jobs, ci, name, on, pull_request, push (+12 more)

### Community 11 - "AdminPagesTest.php"
Cohesion: 0.16
Nodes (10): {closure#10}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#8}() (+2 more)

### Community 12 - "EvidenceNotificationTest.php"
Cohesion: 0.38
Nodes (3): {closure#1}(), {closure#2}(), evidenceVulnerability()

### Community 13 - "app.tsx"
Cohesion: 0.25
Nodes (6): @fontsource-variable/geist@^5.3.1, material-symbols@^0.50.0, react-dom@^19.2.0, @fontsource-variable/geist, material-symbols, react-dom

### Community 14 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution (+7 more)

### Community 15 - "Target.php"
Cohesion: 0.12
Nodes (12): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#1}(), {closure#1}() (+4 more)

### Community 16 - "package.json"
Cohesion: 0.14
Nodes (17): description, devDependencies, @laravel/vite-plugin-wayfinder@^0.1.3, oxc-transform-react@^0.156.0, @types/node@^22.13.5, vite-plus@1.8.0, name, overrides (+9 more)

### Community 17 - "ScanJob.php"
Cohesion: 0.26
Nodes (4): {closure#3}(), {closure#4}(), {closure#5}(), ScanJobController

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
Cohesion: 0.22
Nodes (8): @inertiajs/vite@^3.0.0, laravel-vite-plugin@^3.1, @tailwindcss/vite@^4.1.11, @vitejs/plugin-react@^6.2.0, @inertiajs/vite, laravel-vite-plugin, @tailwindcss/vite, @vitejs/plugin-react

### Community 28 - "ScanJobController.php"
Cohesion: 0.15
Nodes (4): {closure#1}(), {closure#1}(), {closure#2}(), {closure#3}()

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

### Community 33 - "ScanProfile"
Cohesion: 0.21
Nodes (4): {closure#1}(), ScanProfileController, {closure#2}(), ScanProfile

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

### Community 49 - "ScanProfilePage.tsx"
Cohesion: 0.17
Nodes (14): ProfileFormSection(), ProfileFormSectionProps, ProfileHeaderSection(), ProfileHeaderSectionProps, Flag(), ProfileListSection(), ProfileListSectionProps, ScanProfileFormData (+6 more)

### Community 63 - "ReportPage.tsx"
Cohesion: 0.11
Nodes (26): GeneratedReportsSection(), GeneratedReportsSectionProps, HeaderReportSection(), HeaderReportSectionProps, MaterialIcon(), RANGES, ProjectSummarySection(), ProjectSummarySectionProps (+18 more)

### Community 64 - "management.ts"
Cohesion: 0.33
Nodes (7): TargetsListSectionProps, FilterTab, ManagementPageProps, ManagementPermissions, ScanProfileOption, TargetRow, TargetStatus

### Community 65 - "reviewVulnerability"
Cohesion: 0.42
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), reviewVulnerability()

### Community 66 - "Illuminate\Http\RedirectResponse"
Cohesion: 0.19
Nodes (3): NotificationController, RegisterController, SystemNotification

### Community 67 - "Logo"
Cohesion: 0.53
Nodes (3): FoxMark(), Logo(), LoginPage()

### Community 68 - "Target"
Cohesion: 0.24
Nodes (8): Target, approvalProfile(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#7}()

### Community 69 - "bootstrap/app.php"
Cohesion: 0.14
Nodes (4): HandleInertiaRequests, {closure#1}(), {closure#2}(), {closure#3}()

### Community 70 - "Controller"
Cohesion: 0.17
Nodes (4): LoginController, Controller, ReportController, TargetController

### Community 71 - "Inertia\Response"
Cohesion: 0.22
Nodes (3): {closure#2}(), {closure#4}(), GlobalController

### Community 72 - "NotificationService.php"
Cohesion: 0.31
Nodes (3): Report, {closure#3}(), NotificationService

### Community 73 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, concurrently@^10.0.3, geist@^1.10.0, @inertiajs/react@^3.0.0, react@^19.2.0, tailwindcss@^4.0.0, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+9 more)

### Community 77 - "optionalDependencies"
Cohesion: 0.22
Nodes (9): optionalDependencies, @laravel/multiplex@^0.4.1, lightningcss-linux-x64-gnu@^1.29.1, @rollup/rollup-linux-x64-gnu@4.9.5, @tailwindcss/oxide-linux-x64-gnu@^4.0.1, @laravel/multiplex, lightningcss-linux-x64-gnu, @rollup/rollup-linux-x64-gnu (+1 more)

### Community 78 - "@inertiajs/react"
Cohesion: 0.33
Nodes (4): @inertiajs/react, getScoreColor(), ProjectSecurityStatusGlobalSection(), ProjectSecurityStatusGlobalProps

### Community 79 - "ScanProfileTest.php"
Cohesion: 0.60
Nodes (5): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), customProfilePayload()

### Community 93 - "buildTrendChart"
Cohesion: 1.00
Nodes (3): buildTrendChart(), buildSeries(), mapPoint()

## Knowledge Gaps
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ManagementPage.tsx` to `RegisterPage.tsx`, `LayoutApp.tsx`, `GlobalPage.tsx`, `VulnerabilityPage.tsx`, `LayoutApp.tsx`, `Logo`, `dependencies`, `app.tsx`, `@inertiajs/react`, `package.json`, `ScanProfilePage.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `LayoutApp.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `@inertiajs/react` to `management.ts`, `LayoutApp.tsx`, `ManagementPage.tsx`, `GlobalPage.tsx`, `VulnerabilityPage.tsx`, `LayoutApp.tsx`, `RegisterPage.tsx`, `Logo`, `dependencies`, `app.tsx`, `package.json`, `ScanProfilePage.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `GlobalPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14153846153846153 - nodes in this community are weakly interconnected._
- **Why does `User` connect `User` to `Illuminate\Http\RedirectResponse`, `DatabaseSeeder.php`, `NotificationService.php`, `PentestDataSeeder.php`, `ScanJobTest.php`, `ScanJobController.php`, `Illuminate\Database\Eloquent\Relations\BelongsTo`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `VulnerabilityPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Should `LayoutApp.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08080808080808081 - nodes in this community are weakly interconnected._