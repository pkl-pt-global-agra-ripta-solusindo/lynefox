# Graph Report - lynefox (2026-12-11)

## Corpus Check

- cluster-only mode — file stats not available

## Summary

- 752 nodes · 1255 edges · 61 communities (41 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness

- Built from commit: `7e6186d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- @inertiajs/react
- Illuminate\Http\Request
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
- Illuminate\Database\Eloquent\Relations\HasMany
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
- global.d.ts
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
- concurrently@^10.0.3

## God Nodes (most connected - your core abstractions)

1. `Target` - 32 edges
2. `ScanJob` - 27 edges
3. `User` - 25 edges
4. `Vulnerability` - 20 edges
5. `@inertiajs/react` - 19 edges
6. `reviewVulnerability()` - 16 edges
7. `react` - 16 edges
8. `ScanProfile` - 14 edges
9. `compilerOptions` - 14 edges
10. `scripts` - 13 edges

## Surprising Connections (you probably didn't know these)

- `approvalProfile()` --references--> `ScanProfile` [EXTRACTED]
  tests/Feature/TargetApprovalTest.php → app/Models/ScanProfile.php
- `scanTarget()` --references--> `Target` [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/Target.php
- `reviewVulnerability()` --calls--> `Target` [EXTRACTED]
  tests/Feature/VulnerabilityReviewTest.php → app/Models/Target.php
- `{closure#4}()` --calls--> `ScanJob` [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/ScanJob.php
- `{closure#5}()` --calls--> `ScanJob` [EXTRACTED]
  tests/Feature/ScanJobTest.php → app/Models/ScanJob.php

## Import Cycles

- None detected.

## Communities (61 total, 20 thin omitted)

### Community 0 - "@inertiajs/react"

Cohesion: 0.06
Nodes (37): @inertiajs/react, react, AddTargetSection(), AddTargetSectionProps, ManagementHeaderSection(), ManagementHeaderSectionProps, TargetsListSection(), TargetsListSectionProps (+29 more)

### Community 1 - "Illuminate\Http\Request"

Cohesion: 0.06
Nodes (14): LoginController, Controller, {closure#2}(), {closure#4}(), GlobalController, ReportController, ScanProfileController, VulnerabilityController (+6 more)

### Community 2 - "Illuminate\Database\Schema\Blueprint"

Cohesion: 0.08
Nodes (12): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#1}(), {closure#1}() (+4 more)

### Community 3 - "GlobalPage.tsx"

Cohesion: 0.09
Nodes (31): api, HeaderGlobalSection(), buildSparklinePaths(), MetricCardItem(), MetricsGlobalSection(), getScoreColor(), ProjectSecurityStatusGlobalSection(), VulnerabilityTrendGlobalSection() (+23 more)

### Community 4 - "VulnerabilityPage.tsx"

Cohesion: 0.12
Nodes (23): Props, VulnerabilityActionsSection(), Props, VulnerabilityDetailsSection(), Props, VulnerabilityEmptyState(), Props, VulnerabilityHeaderSection() (+15 more)

### Community 5 - "scan.ts"

Cohesion: 0.12
Nodes (22): ActiveScanSection(), getStatusDotClass(), getStatusLabel(), countAlertsBySeverity(), getAlerts(), OwaspAlertsSection(), getScanVisual(), RecentScansSection() (+14 more)

### Community 6 - "User"

Cohesion: 0.15
Nodes (9): User, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), scanProfile() (+1 more)

### Community 7 - "Target"

Cohesion: 0.17
Nodes (12): {closure#4}(), {closure#1}(), {closure#2}(), TargetController, Target, approvalProfile(), {closure#1}(), {closure#2}() (+4 more)

### Community 8 - "ScanJob"

Cohesion: 0.17
Nodes (7): {closure#3}(), {closure#1}(), {closure#3}(), {closure#4}(), {closure#5}(), ScanJobController, ScanJob

### Community 9 - "PentestDataSeeder.php"

Cohesion: 0.12
Nodes (3): UserFactory, DatabaseSeeder, PentestDataSeeder

### Community 10 - "with"

Cohesion: 0.10
Nodes (20): runs-on, steps, jobs, ci, name, on, pull_request, push (+12 more)

### Community 11 - "AdminPagesTest.php"

Cohesion: 0.16
Nodes (10): {closure#10}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#8}() (+2 more)

### Community 12 - "Vulnerability"

Cohesion: 0.20
Nodes (11): {closure#1}(), {closure#2}(), {closure#3}(), Vulnerability, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}() (+3 more)

### Community 13 - "dependencies"

Cohesion: 0.12
Nodes (17): dependencies, axios@^1.22.0, @inertiajs/react@^3.0.0, react@^19.2.0, react-dom@^19.2.0, tailwindcss@^4.0.0, @types/react@^19.2.0, @types/react-dom@^19.2.0 (+9 more)

### Community 14 - "compilerOptions"

Cohesion: 0.12
Nodes (15): compilerOptions, allowJs, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution (+7 more)

### Community 16 - "package.json"

Cohesion: 0.17
Nodes (14): optionalDependencies, @laravel/multiplex@^0.4.1, lightningcss-linux-x64-gnu@^1.29.1, @rollup/rollup-linux-x64-gnu@4.9.5, @tailwindcss/oxide-linux-x64-gnu@^4.0.1, overrides, vite, private (+6 more)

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

### Community 32 - "global.d.ts"

Cohesion: 0.25
Nodes (6): Auth, User, @inertiajs/core, InertiaConfig, react, InputHTMLAttributes

### Community 33 - "VulnerabilityController.php"

Cohesion: 0.36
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

## Knowledge Gaps

- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `@inertiajs/react` connect `@inertiajs/react` to `GlobalPage.tsx`, `VulnerabilityPage.tsx`, `scan.ts`, `dependencies`, `package.json`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `@inertiajs/react` be split into smaller, more focused modules?**
  _Cohesion score 0.06001984126984127 - nodes in this community are weakly interconnected._
- **Why does `react` connect `@inertiajs/react` to `GlobalPage.tsx`, `VulnerabilityPage.tsx`, `scan.ts`, `dependencies`, `package.json`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `Illuminate\Http\Request` be split into smaller, more focused modules?**
  _Cohesion score 0.06140350877192982 - nodes in this community are weakly interconnected._
- **Why does `User` connect `User` to `Illuminate\Http\Request`, `Target`, `PentestDataSeeder.php`, `Vulnerability`, `Illuminate\Database\Eloquent\Relations\HasMany`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Illuminate\Database\Schema\Blueprint` be split into smaller, more focused modules?**
  _Cohesion score 0.08013937282229965 - nodes in this community are weakly interconnected._
- **Should `GlobalPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09059233449477352 - nodes in this community are weakly interconnected._
