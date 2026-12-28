# Graph Report - lynefox (2026-12-16)

## Corpus Check

- 154 files · ~53,044 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .neon 1)

## Summary

- 982 nodes · 1792 edges · 91 communities (53 shown, 38 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness

- Built from commit: `27a84449`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- LayoutApp.tsx
- ManagementPage.tsx
- Illuminate\Database\Schema\Blueprint
- GlobalPage.tsx
- VulnerabilityPage.tsx
- scan.ts
- User
- useZap.tsx
- ScanJobTest.php
- PentestDataSeeder.php
- with
- AdminPagesTest.php
- NotificationService.php
- app.tsx
- compilerOptions
- Inertia\Response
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
- VulnerabilityReviewController.php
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
- Target.php
- ReportPage.tsx
- optionalDependencies
- Illuminate\Http\RedirectResponse
- OwaspAlertsSection.tsx
- Target
- bootstrap/app.php
- Controller
- Logo
- ActiveScanSection.tsx
- dependencies
- deploy.sh script
- ScanJob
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

## God Nodes (most connected - your core abstractions)

1. `User` - 27 edges
2. `@inertiajs/react` - 23 edges
3. `react` - 23 edges
4. `ScanProfile` - 20 edges
5. `VulnerabilityPage()` - 18 edges
6. `reviewVulnerability()` - 17 edges
7. `Target` - 15 edges
8. `ScanJob` - 15 edges
9. `LayoutApp()` - 15 edges
10. `scanTarget()` - 15 edges

## Surprising Connections (you probably didn't know these)

- `evidenceVulnerability()` --calls--> `ScanJob` [INFERRED]
  tests/Feature/EvidenceNotificationTest.php → app/Models/ScanJob.php
- `evidenceVulnerability()` --calls--> `Target` [INFERRED]
  tests/Feature/EvidenceNotificationTest.php → app/Models/Target.php
- `{closure#5}()` --calls--> `Target` [INFERRED]
  tests/Feature/ScanProfileTest.php → app/Models/Target.php
- `reviewVulnerability()` --calls--> `Target` [INFERRED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/Target.php
- `{closure#5}()` --calls--> `ScanJob` [INFERRED]
  tests/Feature/ScanProfileTest.php → app/Models/ScanJob.php

## Import Cycles

- None detected.

## Communities (91 total, 38 thin omitted)

### Community 0 - "LayoutApp.tsx"

Cohesion: 0.11
Nodes (15): AuthUser, InboxNotification, LayoutApp(), handleNotificationClick(), LayoutAppProps, NAV_ITEMS, NavItem, PAGE_META (+7 more)

### Community 1 - "ManagementPage.tsx"

Cohesion: 0.16
Nodes (13): AddTargetSection(), AddTargetSectionProps, ManagementHeaderSection(), ManagementHeaderSectionProps, TargetsListSection(), TargetsListSectionProps, FilterTab, ManagementPageProps (+5 more)

### Community 2 - "Illuminate\Database\Schema\Blueprint"

Cohesion: 0.24
Nodes (5): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}()

### Community 3 - "GlobalPage.tsx"

Cohesion: 0.11
Nodes (25): HeaderGlobalSection(), buildSparklinePaths(), MetricCardItem(), MetricsGlobalSection(), getScoreColor(), ProjectSecurityStatusGlobalSection(), VulnerabilityTrendGlobalSection(), buildTrendChart() (+17 more)

### Community 4 - "VulnerabilityPage.tsx"

Cohesion: 0.06
Nodes (58): @inertiajs/react, react, Props, RemediationWorkflowSection(), PocTab, Props, VulnerabilityActionsSection(), Props (+50 more)

### Community 5 - "scan.ts"

Cohesion: 0.18
Nodes (12): getScanIcon(), RecentScansSection(), ScanConfigurationSection(), ActiveScanData, ActiveScanFinding, RecentScanItem, RecentScansSectionProps, ScanConfigurationSectionProps (+4 more)

### Community 7 - "useZap.tsx"

Cohesion: 0.23
Nodes (11): axios@^1.22.0, axios, api, configuredBaseUrl, useZap(), ZapResponse, ZapTasks, addTaskAPI() (+3 more)

### Community 8 - "ScanJobTest.php"

Cohesion: 0.18
Nodes (14): ScanJob, {closure#1}(), {closure#12}(), {closure#16}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}() (+6 more)

### Community 10 - "with"

Cohesion: 0.10
Nodes (20): runs-on, steps, jobs, ci, name, on, pull_request, push (+12 more)

### Community 11 - "AdminPagesTest.php"

Cohesion: 0.16
Nodes (10): {closure#10}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#8}() (+2 more)

### Community 12 - "NotificationService.php"

Cohesion: 0.27
Nodes (3): Report, {closure#3}(), NotificationService

### Community 13 - "app.tsx"

Cohesion: 0.25
Nodes (6): @fontsource-variable/geist@^5.3.1, material-symbols@^0.50.0, react-dom@^19.2.0, @fontsource-variable/geist, material-symbols, react-dom

### Community 14 - "compilerOptions"

Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution (+7 more)

### Community 15 - "Inertia\Response"

Cohesion: 0.25
Nodes (3): {closure#2}(), {closure#4}(), GlobalController

### Community 16 - "package.json"

Cohesion: 0.14
Nodes (17): description, devDependencies, @laravel/vite-plugin-wayfinder@^0.1.3, oxc-transform-react@^0.156.0, @types/node@^22.13.5, vite-plus@1.8.0, name, overrides (+9 more)

### Community 17 - "ScanJob.php"

Cohesion: 0.20
Nodes (6): {closure#3}(), {closure#1}(), {closure#3}(), {closure#4}(), {closure#5}(), ScanJobController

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

Cohesion: 0.19
Nodes (5): {closure#2}(), {closure#1}(), ScanProfileController, {closure#2}(), ScanProfile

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

### Community 62 - "Target.php"

Cohesion: 0.05
Nodes (28): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#1}(), {closure#1}() (+20 more)

### Community 63 - "ReportPage.tsx"

Cohesion: 0.11
Nodes (26): GeneratedReportsSection(), GeneratedReportsSectionProps, HeaderReportSection(), HeaderReportSectionProps, MaterialIcon(), RANGES, ProjectSummarySection(), ProjectSummarySectionProps (+18 more)

### Community 65 - "optionalDependencies"

Cohesion: 0.22
Nodes (9): optionalDependencies, @laravel/multiplex@^0.4.1, lightningcss-linux-x64-gnu@^1.29.1, @rollup/rollup-linux-x64-gnu@4.9.5, @tailwindcss/oxide-linux-x64-gnu@^4.0.1, @laravel/multiplex, lightningcss-linux-x64-gnu, @rollup/rollup-linux-x64-gnu (+1 more)

### Community 66 - "Illuminate\Http\RedirectResponse"

Cohesion: 0.24
Nodes (4): NotificationController, {closure#1}(), RegisterController, TargetController

### Community 67 - "OwaspAlertsSection.tsx"

Cohesion: 0.38
Nodes (6): countAlertsBySeverity(), getAlerts(), OwaspAlertsSection(), OwaspAlert, OwaspAlertsSectionProps, OwaspResult

### Community 68 - "Target"

Cohesion: 0.18
Nodes (8): Target, approvalProfile(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#7}()

### Community 69 - "bootstrap/app.php"

Cohesion: 0.14
Nodes (4): HandleInertiaRequests, {closure#1}(), {closure#2}(), {closure#3}()

### Community 70 - "Controller"

Cohesion: 0.20
Nodes (3): LoginController, Controller, ReportController

### Community 71 - "Logo"

Cohesion: 0.53
Nodes (3): FoxMark(), Logo(), LoginPage()

### Community 72 - "ActiveScanSection.tsx"

Cohesion: 0.53
Nodes (5): ActiveScanSection(), getStatusIcon(), getStatusIconClass(), getStatusLabel(), ActiveScanSectionProps

### Community 73 - "dependencies"

Cohesion: 0.12
Nodes (17): dependencies, concurrently@^10.0.3, geist@^1.10.0, @inertiajs/react@^3.0.0, react@^19.2.0, tailwindcss@^4.0.0, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+9 more)

### Community 79 - "ScanJob"

Cohesion: 0.52
Nodes (6): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), customProfilePayload()

## Knowledge Gaps

- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `VulnerabilityPage.tsx` to `LayoutApp.tsx`, `ManagementPage.tsx`, `RegisterPage.tsx`, `GlobalPage.tsx`, `scan.ts`, `useZap.tsx`, `Logo`, `dependencies`, `app.tsx`, `package.json`, `ScanProfilePage.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `LayoutApp.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11052631578947368 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `VulnerabilityPage.tsx` to `LayoutApp.tsx`, `ManagementPage.tsx`, `RegisterPage.tsx`, `GlobalPage.tsx`, `scan.ts`, `Logo`, `ActiveScanSection.tsx`, `dependencies`, `app.tsx`, `package.json`, `ScanProfilePage.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `GlobalPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11363636363636363 - nodes in this community are weakly interconnected._
- **Why does `User` connect `User` to `Illuminate\Http\RedirectResponse`, `ScanJobTest.php`, `PentestDataSeeder.php`, `NotificationService.php`, `Target.php`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `VulnerabilityPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058416139716952725 - nodes in this community are weakly interconnected._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
