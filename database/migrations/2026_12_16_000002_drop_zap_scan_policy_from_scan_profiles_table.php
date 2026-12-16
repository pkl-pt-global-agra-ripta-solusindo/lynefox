<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Policy ZAP tidak pernah dikirim ke ZAP, jadi tidak perlu disimpan.
        Schema::table('scan_profiles', function (Blueprint $table) {
            $table->dropColumn('zap_scan_policy');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('scan_profiles', function (Blueprint $table) {
            $table->string('zap_scan_policy')->nullable()->after('name');
        });
    }
};
