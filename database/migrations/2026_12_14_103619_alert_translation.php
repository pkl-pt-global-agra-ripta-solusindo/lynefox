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
        Schema::create('alert_translations', function (Blueprint $table) {
            $table->id();
            $table->string('alert_ref')->unique();
            $table->string('plugin_id')->nullable()->index();
            $table->string('alert_name_id')->nullable();
            $table->text('description_id')->nullable();
            $table->text('solution_id')->nullable();
            $table->boolean('is_translated')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alert_translations');
    }
};
