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
        Schema::table('scan_jobs', function (Blueprint $table) {
            $table->string('spider_scan_id')->nullable()->after('zap_scan_id');
            $table->string('ascan_scan_id')->nullable()->after('spider_scan_id');
            $table->boolean('ajax_spider_enabled')->default(false)->after('ascan_scan_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('scan_jobs', function (Blueprint $table) {
            $table->dropColumn(['spider_scan_id', 'ascan_scan_id', 'ajax_spider_enabled']);
        });
    }
};
