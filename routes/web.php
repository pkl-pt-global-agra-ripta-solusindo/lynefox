<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\GlobalController;
use App\Http\Controllers\MalwareScanController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\ScanJobController;
use App\Http\Controllers\ScanProfileController;
use App\Http\Controllers\TargetController;
use App\Http\Controllers\VulnerabilityController;
use App\Http\Controllers\VulnerabilityReviewController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Guest: hanya untuk pengguna yang belum login
Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'show'])->name('login');
    Route::post('/login', [LoginController::class, 'authenticate'])->middleware('throttle:5,1');
});

// Auth: hanya untuk pengguna yang sudah login
Route::middleware('auth')->group(function () {

    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

    // Vulnerability mode (default)
    Route::prefix('vulnerability')->group(function () {
        Route::get('/dashboard', [GlobalController::class, 'index'])->name('home');

        Route::get('/targets', [TargetController::class, 'index'])->name('management');
        Route::post('/targets', [TargetController::class, 'store'])->name('targets.store');
        Route::patch('/targets/{target}/verify', [TargetController::class, 'verify'])->name('targets.verify');
        Route::delete('/targets/{target}', [TargetController::class, 'destroy'])->name('targets.destroy');

        Route::get('/scan', [ScanJobController::class, 'index'])->name('scan');
        Route::get('/scan-jobs', [ScanJobController::class, 'index'])->name('scan-jobs.index');
        Route::post('/scan-jobs', [ScanJobController::class, 'store'])->name('scan-jobs.store');
        Route::patch('/scan-jobs/{scanJob}/status', [ScanJobController::class, 'updateStatus'])->name('scan-jobs.update-status');

        Route::get('/findings', [VulnerabilityController::class, 'index'])->name('vulnerability');
        Route::get('/reviews', [VulnerabilityReviewController::class, 'index'])->name('vulnerability-reviews.index');
        Route::post('/reviews', [VulnerabilityReviewController::class, 'store'])->name('vulnerability-reviews.store');
        Route::get('/evidence/{review}', [VulnerabilityReviewController::class, 'downloadEvidence'])->name('evidence.download');

        Route::get('/reports', [ReportController::class, 'index'])->name('report');

        Route::get('/scan-profiles', [ScanProfileController::class, 'index'])->name('scan-profiles.index');
        Route::post('/scan-profiles', [ScanProfileController::class, 'store'])->name('scan-profiles.store');
        Route::patch('/scan-profiles/{scanProfile}', [ScanProfileController::class, 'update'])->name('scan-profiles.update');
        Route::delete('/scan-profiles/{scanProfile}', [ScanProfileController::class, 'destroy'])->name('scan-profiles.destroy');
    });

    // Malware mode (frontend preview data for now)
    Route::prefix('malware')->name('malware.')->group(function () {
        Route::get('/dashboard', fn () => Inertia::render('Admin/MalwareDashboardPage'))->name('dashboard');
        Route::get('/targets', fn () => Inertia::render('Admin/MalwareManagementPage'))->name('targets');
        Route::get('/scan', function (Request $request) {
            abort_unless($request->user()?->isChecker() ?? false, 403);

            return Inertia::render('Admin/MalwareScanPage');
        })->name('scan');
        Route::get('/findings', fn () => Inertia::render('Admin/MalwareFindingsPage'))->name('findings');
        Route::get('/reports', fn () => Inertia::render('Admin/MalwareReportPage'))->name('reports');
        Route::get('/scan-profiles', function (Request $request) {
            abort_unless($request->user()?->isMaster() ?? false, 403);

            return Inertia::render('Admin/MalwareScanProfilePage');
        })->name('scan-profiles');
    });

    Route::post('/malware/scans', [MalwareScanController::class, 'store'])
        ->name('malware-scans.store');

    Route::get('/register', [RegisterController::class, 'index'])->name('register');
    Route::post('/register', [RegisterController::class, 'store'])->name('register.store');
    Route::delete('/register/{user}', [RegisterController::class, 'destroy'])->name('register.destroy');
    Route::delete('/register/{user}/avatar', [ProfileController::class, 'destroyAvatar'])->name('register.avatar.destroy');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar'])->name('profile.avatar.update');
    Route::delete('/profile/avatar', [ProfileController::class, 'destroyOwnAvatar'])->name('profile.avatar.destroy');

    Route::post('/notifications/{notification}/read', [NotificationController::class, 'markRead'])->name('notifications.read');
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('notifications.read-all');
    Route::delete('/notifications', [NotificationController::class, 'destroyAll'])->name('notifications.clear');

    // Old URLs kept as redirects for bookmarks and stored notification links.
    Route::redirect('/', '/vulnerability/dashboard');
    Route::redirect('/management', '/vulnerability/targets');
    Route::redirect('/targets', '/vulnerability/targets');
    Route::redirect('/scan', '/vulnerability/scan');
    Route::redirect('/scan-jobs', '/vulnerability/scan');
    Route::redirect('/vulnerability', '/vulnerability/findings');
    Route::redirect('/vulnerabilities', '/vulnerability/findings');
    Route::redirect('/report', '/vulnerability/reports');
    Route::redirect('/reports', '/vulnerability/reports');
    Route::redirect('/scan-profiles', '/vulnerability/scan-profiles');
    Route::redirect('/malware', '/malware/scan');
    Route::redirect('/malwares', '/malware/findings');
});
