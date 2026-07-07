<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('qnas', function (Blueprint $table) {
            $table->string('id', 36)->primary();
            $table->string('name', 255);
            $table->text('question');
            $table->text('answer')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('answered_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('qnas');
    }
};
