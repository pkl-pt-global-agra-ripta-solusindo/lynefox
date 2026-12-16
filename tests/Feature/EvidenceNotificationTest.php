<?php

use App\Models\ScanJob;
use App\Models\ScanProfile;
use App\Models\SystemNotification;
use App\Models\Target;
use App\Models\User;
use App\Models\Vulnerability;
use App\Models\VulnerabilityReview;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

/**
 * Minimal vulnerability fixture owned by a checker so evidence uploads can be
 * exercised without going through a real ZAP scan.
 */
function evidenceVulnerability(): Vulnerability
{
    $owner = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $vulnerability = new Vulnerability([
        'fingerprint' => str_repeat('e', 64),
        'title' => 'Evidence test finding',
        'severity' => 'high',
        'status' => 'open',
        'url' => 'http://evidence.test/',
    ]);
    $target = new Target([
        'name' => 'evidence.test',
        'target_url' => 'http://evidence.test',
        'target_type' => 'web',
        'environment' => 'staging',
        'is_verified' => true,
    ]);
    $target->creator()->associate($owner);
    $target->save();

    $profile = ScanProfile::create([
        'name' => 'Evidence Profile',
        'spider_enabled' => true,
        'active_scan_enabled' => false,
        'max_duration_minutes' => 10,
    ]);

    $scanJob = new ScanJob([
        'zap_scan_id' => '88',
        'status' => 'completed',
        'progress' => 100,
        'started_at' => now()->subMinutes(5),
        'finished_at' => now(),
    ]);
    $scanJob->target()->associate($target);
    $scanJob->scanProfile()->associate($profile);
    $scanJob->save();

    $vulnerability->scanJob()->associate($scanJob);
    $vulnerability->target()->associate($target);
    $vulnerability->save();

    return $vulnerability;
}

test('remediation evidence is stored and fingerprinted', function () {
    Storage::fake('public');

    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $vulnerability = evidenceVulnerability();

    $this->actingAs($checker)
        ->post(route('vulnerability-reviews.store'), [
            'vulnerability_id' => $vulnerability->id,
            'action' => 'submitted_fix',
            'proof_notes' => 'Query parameterised.',
            'proof_attachment' => UploadedFile::fake()->create(
                'fix-proof.pdf',
                120,
                'application/pdf',
            ),
        ])
        ->assertRedirect();

    $review = VulnerabilityReview::query()->firstOrFail();

    expect($vulnerability->refresh()->status)->toBe('pending_approval')
        ->and($review->proof_attachment_path)->not->toBeNull()
        ->and($review->proof_attachment_name)->toBe('fix-proof.pdf')
        ->and($review->proof_attachment_size)->toBeGreaterThan(0)
        ->and($review->evidence_hash)->toHaveLength(64);

    Storage::disk('public')->assertExists($review->proof_attachment_path);
});

test('image evidence is exposed from the public storage link', function () {
    Storage::fake('public');

    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $vulnerability = evidenceVulnerability();

    $path = tempnam(sys_get_temp_dir(), 'evidence');
    file_put_contents(
        $path,
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='),
    );

    $this->actingAs($checker)
        ->post(route('vulnerability-reviews.store'), [
            'vulnerability_id' => $vulnerability->id,
            'action' => 'submitted_fix',
            'proof_attachment' => new UploadedFile($path, 'screen.png', 'image/png', null, true),
        ])
        ->assertRedirect();

    $review = VulnerabilityReview::query()->firstOrFail();

    $this->actingAs($checker)
        ->get(route('vulnerability', ['vulnerability_id' => $vulnerability->id]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where(
                'vulnerabilities.0.reviews.0.proofAttachmentUrl',
                Storage::disk('public')->url($review->proof_attachment_path),
            ));
});

test('code evidence stays behind the authenticated download route', function () {
    Storage::fake('public');

    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $vulnerability = evidenceVulnerability();

    $this->actingAs($checker)
        ->post(route('vulnerability-reviews.store'), [
            'vulnerability_id' => $vulnerability->id,
            'action' => 'submitted_fix',
            'proof_attachment' => UploadedFile::fake()->create(
                'request.log',
                10,
                'text/plain',
            ),
        ])
        ->assertRedirect();

    $review = VulnerabilityReview::query()->firstOrFail();

    $this->actingAs($checker)
        ->get(route('vulnerability', ['vulnerability_id' => $vulnerability->id]))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where(
                'vulnerabilities.0.reviews.0.proofAttachmentUrl',
                route('evidence.download', $review),
            ));
});

test('an upload rejected by the php limit names the server maximum', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $vulnerability = evidenceVulnerability();

    $this->actingAs($checker)
        ->post(route('vulnerability-reviews.store'), [
            'vulnerability_id' => $vulnerability->id,
            'action' => 'submitted_fix',
            'proof_attachment' => new UploadedFile(
                __FILE__,
                'evidence.png',
                'image/png',
                UPLOAD_ERR_INI_SIZE,
                true,
            ),
        ])
        ->assertSessionHasErrors('proof_attachment');

    $message = session('errors')->getBag('default')->first('proof_attachment');

    expect($message)
        ->toContain('server accepts')
        ->toContain(ini_get('upload_max_filesize'));

    expect(VulnerabilityReview::query()->count())->toBe(0);
});

test('evidence is downloadable only by an authenticated administrator', function () {
    Storage::fake('public');

    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $vulnerability = evidenceVulnerability();

    $this->actingAs($checker)
        ->post(route('vulnerability-reviews.store'), [
            'vulnerability_id' => $vulnerability->id,
            'action' => 'submitted_fix',
            'proof_notes' => 'Attached log.',
            'proof_attachment' => UploadedFile::fake()->create(
                'request.log',
                10,
                'text/plain',
            ),
        ]);

    $review = VulnerabilityReview::query()->firstOrFail();

    $this->actingAs($checker)
        ->get(route('evidence.download', $review))
        ->assertOk();
});

test('target registration notifies approvers and read state is per user', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $approver = User::factory()->create(['role' => User::ROLE_APPROVER]);
    $otherChecker = User::factory()->create(['role' => User::ROLE_CHECKER]);

    $this->actingAs($checker)->post(route('targets.store'), [
        'address' => 'http://notification.test',
        'name' => 'Notification Target',
    ])->assertRedirect();

    $notification = SystemNotification::query()
        ->where('user_id', $approver->id)
        ->where('type', 'target.submitted')
        ->firstOrFail();

    expect($notification->read_at)->toBeNull();

    $this->actingAs($otherChecker)
        ->post(route('notifications.read', $notification))
        ->assertForbidden();

    $this->actingAs($approver)
        ->post(route('notifications.read', $notification))
        ->assertRedirect();

    expect($notification->refresh()->read_at)->not->toBeNull();
});

test('mark all read clears only the current users inbox', function () {
    $checker = User::factory()->create(['role' => User::ROLE_CHECKER]);
    $approver = User::factory()->create(['role' => User::ROLE_APPROVER]);

    $checker->systemNotifications()->create([
        'type' => 'test',
        'title' => 'Checker notice',
        'message' => 'For checker.',
    ]);
    $approver->systemNotifications()->create([
        'type' => 'test',
        'title' => 'Approver notice',
        'message' => 'For approver.',
    ]);

    $this->actingAs($checker)
        ->post(route('notifications.read-all'))
        ->assertRedirect();

    expect($checker->systemNotifications()->unread()->count())->toBe(0)
        ->and($approver->systemNotifications()->unread()->count())->toBe(1);
});
