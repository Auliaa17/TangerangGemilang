<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('schedules', function (Blueprint $table) {
            $table->string('id', 36)->primary();
            $table->string('title', 255);
            $table->string('category', 50);
            $table->string('day', 20);
            $table->string('time_start', 10);
            $table->string('time_end', 10);
            $table->string('location', 255)->default('GOR PWS');
            $table->string('coach', 255);
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('schedules');
    }
};
