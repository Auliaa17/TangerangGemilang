<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->string('id', 36)->primary();
            $table->string('user_id', 36)->default('guest');
            $table->string('full_name', 255);
            $table->date('birth_date');
            $table->string('gender', 10);
            $table->text('address');
            $table->string('phone', 20);
            $table->string('parent_name', 255);
            $table->string('parent_phone', 20);
            $table->string('category', 50);
            $table->string('position', 50);
            $table->string('experience', 50)->default('Pemula');
            $table->string('school', 255)->nullable();
            $table->text('notes')->nullable();
            $table->string('status', 20)->default('pending');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};
