<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $scan_engine_run_id
 * @property string|null $file_path
 * @property string $rule_name
 * @property string $severity
 * @property string $description
 * @property string $fingerprint
 * @property string $evidence
 * @property Carbon|null $created_at
 * @property-read ScanEngineRun $engineRun
 */
#[Fillable([
    'file_path',
    'rule_name',
    'severity',
    'description',
    'fingerprint',
    'evidence',
])]
class ScanFinding extends Model
{
    /**
     * Findings are immutable: records are never updated after creation.
     */
    const UPDATED_AT = null;

    public function engineRun(): BelongsTo
    {
        return $this->belongsTo(ScanEngineRun::class, 'scan_engine_run_id');
    }
}
