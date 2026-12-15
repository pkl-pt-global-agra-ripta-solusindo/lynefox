# Graph Report - lynefox  (2026-12-15)

## Corpus Check
- 149 files · ~50,053 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .neon 1)

## Summary
- 938 nodes · 1718 edges · 74 communities (49 shown, 25 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b36aeea`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ManagementPage.tsx
- web.php
- Illuminate\Database\Schema\Blueprint
- GlobalPage.tsx
- VulnerabilityPage.tsx
- LayoutApp.tsx
- User
- ScanProfile
- ScanJob
- PentestDataSeeder.php
- with
- AdminPagesTest.php
- Illuminate\Database\Eloquent\Relations\BelongsTo
- app.tsx
- compilerOptions
- Vulnerability.php
- package.json
- reviewVulnerability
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
- VulnerabilityReview.php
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
- ScanProfileTest.php
- ReportPage.tsx
- ScanJob.php
- Illuminate\Http\RedirectResponse
- Target
- bootstrap/app.php
- ScanProfile.php
- PentestDataSeeder
- dependencies
- deploy.sh script

## God Nodes (most connected - your core abstractions)
1. `User` - 37 edges
2. `Target` - 32 edges
3. `react` - 23 edges
4. `@inertiajs/react` - 22 edges
5. `ScanJob` - 20 edges
6. `VulnerabilityPage()` - 18 edges
7. `reviewVulnerability()` - 17 edges
8. `LayoutApp()` - 14 edges
9. `VulnerabilityItem` - 14 edges
10. `ScanProfile` - 14 edges

## Surprising Connections (you probably didn't know these)
- `{closure#4}()` --calls--> `Target`  [INFERRED]
  tests/Feature/ScanProfileTest.php → app/Models/Target.php
- `reviewVulnerability()` --calls--> `Target`  [INFERRED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/Target.php
- `{closure#4}()` --calls--> `ScanJob`  [INFERRED]
  tests/Feature/ScanProfileTest.php → app/Models/ScanJob.php
- `reviewVulnerability()` --calls--> `ScanJob`  [INFERRED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/ScanJob.php
- `{closure#1}()` --references_constant--> `User`  [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/User.php

## Import Cycles
- None detected.

## Communities (74 total, 25 thin omitted)

### Community 0 - "ManagementPage.tsx"
Cohesion: 0.16
Nodes (13): AddTargetSection(), AddTargetSectionProps, ManagementHeaderSection(), ManagementHeaderSectionProps, TargetsListSection(), TargetsListSectionProps, FilterTab, ManagementPageProps (+5 more)

### Community 2 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.06
Nodes (16): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#1}(), {closure#1}() (+8 more)

### Community 3 - "GlobalPage.tsx"
Cohesion: 0.05
Nodes (44): @inertiajs/react@^3.0.0, @inertiajs/react, FoxMark(), Logo(), HeaderGlobalSection(), buildSparklinePaths(), MetricCardItem(), MetricsGlobalSection() (+36 more)

### Community 4 - "VulnerabilityPage.tsx"
Cohesion: 0.06
Nodes (57): react, Props, RemediationWorkflowSection(), PocTab, Props, VulnerabilityActionsSection(), Props, VulnerabilityDetailsSection() (+49 more)

### Community 5 - "LayoutApp.tsx"
Cohesion: 0.09
Nodes (30): api, configuredBaseUrl, ActiveScanSection(), getStatusIcon(), getStatusIconClass(), getStatusLabel(), countAlertsBySeverity(), getAlerts() (+22 more)

### Community 6 - "User"
Cohesion: 0.12
Nodes (4): Report, User, {closure#3}(), NotificationService

### Community 7 - "ScanProfile"
Cohesion: 0.21
Nodes (4): {closure#1}(), {closure#2}(), ScanProfile, DatabaseSeeder

### Community 8 - "ScanJob"
Cohesion: 0.36
Nodes (10): ScanJob, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}() (+2 more)

### Community 10 - "with"
Cohesion: 0.10
Nodes (20): runs-on, steps, jobs, ci, name, on, pull_request, push (+12 more)

### Community 11 - "AdminPagesTest.php"
Cohesion: 0.16
Nodes (10): {closure#10}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#8}() (+2 more)

### Community 12 - "Illuminate\Database\Eloquent\Relations\BelongsTo"
Cohesion: 0.14
Nodes (5): Vulnerability, VulnerabilityReview, {closure#1}(), {closure#2}(), evidenceVulnerability()

### Community 13 - "app.tsx"
Cohesion: 0.25
Nodes (6): @fontsource-variable/geist@^5.3.1, material-symbols@^0.50.0, react-dom@^19.2.0, @fontsource-variable/geist, material-symbols, react-dom

### Community 14 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution (+7 more)

### Community 15 - "Vulnerability.php"
Cohesion: 0.16
Nodes (12): {closure#2}(), {closure#3}(), {closure#4}(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}() (+4 more)

### Community 16 - "package.json"
Cohesion: 0.14
Nodes (17): description, name, optionalDependencies, @laravel/multiplex@^0.4.1, lightningcss-linux-x64-gnu@^1.29.1, @rollup/rollup-linux-x64-gnu@4.9.5, @tailwindcss/oxide-linux-x64-gnu@^4.0.1, overrides (+9 more)

### Community 17 - "reviewVulnerability"
Cohesion: 0.36
Nodes (8): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), reviewVulnerability()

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

### Community 28 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, @laravel/vite-plugin-wayfinder@^0.1.3, oxc-transform-react@^0.156.0, @types/node@^22.13.5, vite-plus@1.8.0, @laravel/vite-plugin-wayfinder, oxc-transform-react, @types/node (+1 more)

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

### Community 33 - "VulnerabilityReview.php"
Cohesion: 0.23
Nodes (4): {closure#1}(), {closure#2}(), VulnerabilityController, VulnerabilityReviewController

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

### Community 61 - "Illuminate\Http\Request"
Cohesion: 0.11
Nodes (7): LoginController, Controller, GlobalController, RegisterController, ReportController, TargetController, ZapController

### Community 62 - "ScanProfileTest.php"
Cohesion: 0.60
Nodes (5): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), customProfilePayload()

### Community 63 - "ReportPage.tsx"
Cohesion: 0.15
Nodes (16): GeneratedReportsSection(), GeneratedReportsSectionProps, HeaderReportSection(), HeaderReportSectionProps, MaterialIcon(), RANGES, ProjectSummarySection(), ProjectSummarySectionProps (+8 more)

### Community 68 - "Target"
Cohesion: 0.16
Nodes (8): Target, approvalProfile(), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#7}()

### Community 69 - "bootstrap/app.php"
Cohesion: 0.14
Nodes (4): HandleInertiaRequests, {closure#1}(), {closure#2}(), {closure#3}()

### Community 70 - "ScanProfile.php"
Cohesion: 0.23
Nodes (3): {closure#2}(), {closure#1}(), ScanProfileController

### Community 73 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, axios@^1.22.0, concurrently@^10.0.3, geist@^1.10.0, react@^19.2.0, tailwindcss@^4.0.0, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+10 more)

## Knowledge Gaps
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `VulnerabilityPage.tsx` to `ManagementPage.tsx`, `RegisterPage.tsx`, `GlobalPage.tsx`, `LayoutApp.tsx`, `dependencies`, `app.tsx`, `package.json`, `ScanProfilePage.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Target` (e.g. with `{closure#4}()` and `reviewVulnerability()`) actually correct?**
  _`Target` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Illuminate\Database\Schema\Blueprint` be split into smaller, more focused modules?**
  _Cohesion score 0.061952861952861954 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `GlobalPage.tsx` to `ManagementPage.tsx`, `RegisterPage.tsx`, `VulnerabilityPage.tsx`, `LayoutApp.tsx`, `app.tsx`, `package.json`, `ScanProfilePage.tsx`, `ReportPage.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `GlobalPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05288207297726071 - nodes in this community are weakly interconnected._
- **Why does `User` connect `User` to `web.php`, `Target`, `ScanProfile`, `PentestDataSeeder`, `PentestDataSeeder.php`, `ScanJob`, `Illuminate\Database\Eloquent\Relations\BelongsTo`, `Illuminate\Http\Request`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `VulnerabilityPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06101914962674456 - nodes in this community are weakly interconnected._