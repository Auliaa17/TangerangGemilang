<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('name', 255);
            $table->string('category', 50);
            $table->text('description')->nullable();
            $table->integer('price');
            $table->string('duration', 100)->nullable();
            $table->text('schedule')->nullable();
            $table->integer('quota')->default(20);
            $table->integer('registered')->default(0);
            $table->string('coach', 255)->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamp('created_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('programs');
    }
};
