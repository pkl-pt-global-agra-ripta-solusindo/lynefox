<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $scan_job_id
 * @property string $engine
 * @property string $status
 * @property int $scanned_files
 * @property int $matched_files
 * @property int $duration_ms
 * @property string|null $log_path
 * @property string|null $error_message
 * @property Carbon|null $started_at
 * @property Carbon|null $finished_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read ScanJob $scanJob
 * @property-read Collection<int, ScanFinding> $findings
 */
#[Fillable([
    'engine',
    'status',
    'scanned_files',
    'matched_files',
    'duration_ms',
    'log_path',
    'error_message',
    'started_at',
    'finished_at',
])]
class ScanEngineRun extends Model
{
    /**
     * The model's default values for attributes.
     *
     * @var array<string, mixed>
     */
    protected $attributes = [
        'status' => 'queued',
        'scanned_files' => 0,
        'matched_files' => 0,
        'duration_ms' => 0,
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'scanned_files' => 'integer',
            'matched_files' => 'integer',
            'duration_ms' => 'integer',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }

    public function scanJob(): BelongsTo
    {
        return $this->belongsTo(ScanJob::class);
    }

    public function findings(): HasMany
    {
        return $this->hasMany(ScanFinding::class);
    }
}
