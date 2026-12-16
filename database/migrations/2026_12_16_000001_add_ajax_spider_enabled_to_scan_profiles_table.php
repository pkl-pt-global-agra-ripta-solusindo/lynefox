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
        // Database lama sudah menjalankan create_scan_profiles sebelum kolom ini ditambahkan.
        if (! Schema::hasColumn('scan_profiles', 'ajax_spider_enabled')) {
            Schema::table('scan_profiles', function (Blueprint $table) {
                $table->boolean('ajax_spider_enabled')->default(true)->after('spider_enabled');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('scan_profiles', 'ajax_spider_enabled')) {
            Schema::table('scan_profiles', function (Blueprint $table) {
                $table->dropColumn('ajax_spider_enabled');
            });
        }
    }
};
