# Graph Report - lynefox  (2026-12-31)

## Corpus Check
- 205 files · ~78,394 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 18, .example 1, .neon 1)

## Summary
- 1247 nodes · 2419 edges · 98 communities (59 shown, 39 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c182a36e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- LayoutApp.tsx
- ManagementPage.tsx
- Illuminate\Database\Schema\Blueprint
- GlobalPage.tsx
- react
- scan.ts
- package.json
- malwareManagement.ts
- MalwareFindingsPage.tsx
- MalwareScanPage.tsx
- with
- AdminPagesTest.php
- Illuminate\Http\Request
- Target
- compilerOptions
- User
- MalwareDashboardPage.tsx
- TargetController.php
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
- malwareStore.ts
- Add Task Progress.request.yaml
- Progress Check.request.yaml
- Scan OWASP Top 10 (by risk).request.yaml
- MalwareScanProfilePage.tsx
- Illuminate\Database\Eloquent\Relations\BelongsTo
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
- MalwareManagementPage.tsx
- 2026_12_17_000000_add_avatar_path_to_users_table.php
- Inertia\Response
- ReportPage.tsx
- VulnerabilityController.php
- Illuminate\Http\Request
- ScanProfilePage.tsx
- devDependencies
- Controller
- bootstrap/app.php
- web.php
- ScanProfile
- UserFactory.php
- dependencies
- deploy.sh script
- PentestDataSeeder.php
- ProfileTest.php
- Pest.php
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
- MalwareScanProgressSection.tsx
- MalwareScanTest.php
- 2026_12_11_000002_add_evidence_to_vulnerability_reviews_table.php
- Logo
- ActiveScanSection.tsx
- ScanStageFlow.tsx
- app.tsx

## God Nodes (most connected - your core abstractions)
1. `User` - 41 edges
2. `react` - 36 edges
3. `@inertiajs/react` - 36 edges
4. `Target` - 30 edges
5. `ScanJob` - 26 edges
6. `LayoutApp()` - 23 edges
7. `Vulnerability` - 20 edges
8. `VulnerabilityPage()` - 18 edges
9. `ScanProfile` - 17 edges
10. `reviewVulnerability()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `{closure#11}()` --references_constant--> `User`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/User.php
- `{closure#1}()` --references_constant--> `User`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/User.php
- `{closure#2}()` --references_constant--> `User`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/User.php
- `{closure#3}()` --references_constant--> `User`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/User.php
- `scanTarget()` --references--> `User`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/User.php

## Import Cycles
- None detected.

## Communities (98 total, 39 thin omitted)

### Community 0 - "LayoutApp.tsx"
Cohesion: 0.09
Nodes (21): AuthUser, InboxNotification, LayoutApp(), handleModeChange(), handleNotificationClick(), LayoutAppProps, MODE_NAV_ITEMS, MODE_OPTIONS (+13 more)

### Community 1 - "ManagementPage.tsx"
Cohesion: 0.16
Nodes (13): AddTargetSection(), AddTargetSectionProps, ManagementHeaderSection(), ManagementHeaderSectionProps, TargetsListSection(), TargetsListSectionProps, FilterTab, ManagementPageProps (+5 more)

### Community 2 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.23
Nodes (6): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#3}()

### Community 3 - "GlobalPage.tsx"
Cohesion: 0.08
Nodes (34): api, configuredBaseUrl, HeaderGlobalSection(), buildSparklinePaths(), MetricCardItem(), MetricsGlobalSection(), getScoreColor(), ProjectSecurityStatusGlobalSection() (+26 more)

### Community 4 - "react"
Cohesion: 0.06
Nodes (57): react, Props, RemediationWorkflowSection(), PocTab, Props, VulnerabilityActionsSection(), Props, VulnerabilityDetailsSection() (+49 more)

### Community 5 - "scan.ts"
Cohesion: 0.14
Nodes (18): countAlertsBySeverity(), getAlerts(), OwaspAlertsSection(), getScanIcon(), RecentScansSection(), ScanConfigurationSection(), ActiveScanData, ActiveScanFinding (+10 more)

### Community 6 - "package.json"
Cohesion: 0.14
Nodes (17): description, name, optionalDependencies, @laravel/multiplex@^0.4.1, lightningcss-linux-x64-gnu@^1.29.1, @rollup/rollup-linux-x64-gnu@4.9.5, @tailwindcss/oxide-linux-x64-gnu@^4.0.1, overrides (+9 more)

### Community 7 - "malwareManagement.ts"
Cohesion: 0.23
Nodes (10): Props, MalwareTargetsListSection(), MalwareTargetsListSectionProps, StatusPill(), MOCK_MALWARE_TARGETS, MalwareFilterTab, MalwareManagementPermissions, MalwareProfileOption (+2 more)

### Community 8 - "MalwareFindingsPage.tsx"
Cohesion: 0.11
Nodes (25): MalwareFindingDetailsSection(), Props, MalwareFindingEvidenceSection(), Props, MalwareFindingHeaderSection(), Props, MalwareSelectorSection(), Props (+17 more)

### Community 9 - "MalwareScanPage.tsx"
Cohesion: 0.16
Nodes (15): getMalwareTargetFile(), MalwareRecentScansSection(), MalwareRecentScansSectionProps, MalwareScanConfigurationSection(), MOCK_MALWARE_RECENT_SCANS, MalwareRecentScanItem, MalwareScanConfigurationSectionProps, MalwareScanProgressSectionProps (+7 more)

### Community 10 - "with"
Cohesion: 0.10
Nodes (20): runs-on, steps, jobs, ci, name, on, pull_request, push (+12 more)

### Community 11 - "AdminPagesTest.php"
Cohesion: 0.17
Nodes (11): {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#9}(), {closure#3}() (+3 more)

### Community 13 - "Target"
Cohesion: 0.05
Nodes (52): {closure#2}(), {closure#4}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), ScanJob (+44 more)

### Community 14 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution (+7 more)

### Community 15 - "User"
Cohesion: 0.09
Nodes (3): {closure#1}(), RegisterController, User

### Community 16 - "MalwareDashboardPage.tsx"
Cohesion: 0.11
Nodes (24): MALWARE_DASHBOARD_RANGES, MalwareDashboardActionsSection(), MalwareDashboardActionsSectionProps, RANGES, MalwareDashboardHeaderSection(), buildTrendChart(), buildSeries(), mapPoint() (+16 more)

### Community 17 - "TargetController.php"
Cohesion: 0.16
Nodes (5): {closure#1}(), {closure#2}(), TargetController, {closure#3}(), NotificationService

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

### Community 28 - "malwareStore.ts"
Cohesion: 0.18
Nodes (10): profileListeners, profiles, save(), setMalwareProfiles(), targetFiles, targetListeners, targets, MOCK_MALWARE_PROFILES (+2 more)

### Community 29 - "Add Task Progress.request.yaml"
Cohesion: 0.22
Nodes (8): $kind, method, order, queryParams, apikey, recurse, url, url

### Community 30 - "Progress Check.request.yaml"
Cohesion: 0.22
Nodes (8): $kind, method, order, queryParams, disabled, key, value, url

### Community 31 - "Scan OWASP Top 10 (by risk).request.yaml"
Cohesion: 0.22
Nodes (8): $kind, method, order, queryParams, disabled, key, value, url

### Community 32 - "MalwareScanProfilePage.tsx"
Cohesion: 0.23
Nodes (12): useMalwareProfiles(), MalwareProfileFormSection(), MalwareProfileFormSectionProps, MalwareProfileHeaderSection(), MalwareProfileHeaderSectionProps, Flag(), MalwareProfileListSection(), MalwareProfileListSectionProps (+4 more)

### Community 33 - "Illuminate\Database\Eloquent\Relations\BelongsTo"
Cohesion: 0.08
Nodes (13): {closure#3}(), {closure#6}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), ScanJobController (+5 more)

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

### Community 49 - "MalwareManagementPage.tsx"
Cohesion: 0.29
Nodes (10): setMalwareTargetFile(), setMalwareTargets(), MalwareAddTargetSection(), MalwareAddTargetSectionProps, MalwareManagementHeaderSection(), MalwareSourceType, MalwareManagementPage(), handleAddTarget() (+2 more)

### Community 63 - "ReportPage.tsx"
Cohesion: 0.12
Nodes (28): @inertiajs/react, GeneratedReportsSection(), GeneratedReportsSectionProps, HeaderReportSection(), HeaderReportSectionProps, MaterialIcon(), RANGES, ProjectSummarySection() (+20 more)

### Community 64 - "VulnerabilityController.php"
Cohesion: 0.17
Nodes (5): {closure#1}(), {closure#2}(), {closure#3}(), VulnerabilityController, VulnerabilityReview

### Community 66 - "ScanProfilePage.tsx"
Cohesion: 0.06
Nodes (30): ConfirmDialog(), ConfirmDialogProps, ProfileFormSection(), ProfileFormSectionProps, ProfileHeaderSection(), ProfileHeaderSectionProps, Flag(), ProfileListSection() (+22 more)

### Community 67 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, @laravel/vite-plugin-wayfinder@^0.1.3, oxc-transform-react@^0.156.0, @types/node@^22.13.5, vite-plus@1.8.0, @laravel/vite-plugin-wayfinder, oxc-transform-react, @types/node

### Community 68 - "Controller"
Cohesion: 0.18
Nodes (4): LoginController, Controller, GlobalController, ReportController

### Community 69 - "bootstrap/app.php"
Cohesion: 0.12
Nodes (4): HandleInertiaRequests, {closure#1}(), {closure#2}(), {closure#3}()

### Community 70 - "web.php"
Cohesion: 0.14
Nodes (3): MalwareScanController, GET /malware./scan(), GET /malware./scan-profiles()

### Community 71 - "ScanProfile"
Cohesion: 0.27
Nodes (3): {closure#1}(), ScanProfileController, ScanProfile

### Community 73 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, axios@^1.22.0, concurrently@^10.0.3, geist@^1.10.0, @inertiajs/react@^3.0.0, react@^19.2.0, tailwindcss@^4.0.0, @types/react@^19.2.0 (+11 more)

### Community 78 - "ProfileTest.php"
Cohesion: 0.24
Nodes (3): {closure#5}(), {closure#9}(), profilePng()

### Community 91 - "MalwareScanProgressSection.tsx"
Cohesion: 0.48
Nodes (6): buildTailLines(), ENGINE_LABEL, formatElapsed(), getProgressAccent(), getStatusMeta(), MalwareScanProgressSection()

### Community 92 - "MalwareScanTest.php"
Cohesion: 0.53
Nodes (3): {closure#1}(), {closure#3}(), fakeZipUpload()

### Community 94 - "Logo"
Cohesion: 0.53
Nodes (3): FoxMark(), Logo(), LoginPage()

### Community 95 - "ActiveScanSection.tsx"
Cohesion: 0.53
Nodes (5): ActiveScanSection(), getStatusIcon(), getStatusIconClass(), getStatusLabel(), ActiveScanSectionProps

### Community 96 - "ScanStageFlow.tsx"
Cohesion: 0.21
Nodes (11): resolveStageState(), ScanStageFlow(), ScanStageFlowProps, ScanStageState, STAGE_STYLES, StageConnector(), StageDefinition, stageIcon() (+3 more)

### Community 97 - "app.tsx"
Cohesion: 0.25
Nodes (6): @fontsource-variable/geist@^5.3.1, material-symbols@^0.50.0, react-dom@^19.2.0, @fontsource-variable/geist, material-symbols, react-dom

## Knowledge Gaps
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `LayoutApp.tsx`, `app.tsx`, `ScanProfilePage.tsx`, `GlobalPage.tsx`, `ManagementPage.tsx`, `MalwareScanProfilePage.tsx`, `package.json`, `scan.ts`, `MalwareFindingsPage.tsx`, `dependencies`, `MalwareScanPage.tsx`, `MalwareDashboardPage.tsx`, `MalwareManagementPage.tsx`, `malwareStore.ts`, `Logo`, `ReportPage.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `LayoutApp.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08923076923076922 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `ReportPage.tsx` to `LayoutApp.tsx`, `app.tsx`, `ManagementPage.tsx`, `GlobalPage.tsx`, `react`, `scan.ts`, `package.json`, `malwareManagement.ts`, `MalwareFindingsPage.tsx`, `dependencies`, `MalwareScanPage.tsx`, `MalwareScanProfilePage.tsx`, `ScanProfilePage.tsx`, `MalwareDashboardPage.tsx`, `MalwareManagementPage.tsx`, `MalwareScanProgressSection.tsx`, `Logo`, `ActiveScanSection.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `GlobalPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._
- **Why does `LayoutApp()` connect `LayoutApp.tsx` to `MalwareScanProfilePage.tsx`, `app.tsx`, `ManagementPage.tsx`, `GlobalPage.tsx`, `ScanProfilePage.tsx`, `scan.ts`, `react`, `MalwareFindingsPage.tsx`, `MalwareScanPage.tsx`, `MalwareDashboardPage.tsx`, `MalwareManagementPage.tsx`, `Logo`, `ReportPage.tsx`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06101914962674456 - nodes in this community are weakly interconnected._
- **Should `scan.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14333333333333334 - nodes in this community are weakly interconnected._