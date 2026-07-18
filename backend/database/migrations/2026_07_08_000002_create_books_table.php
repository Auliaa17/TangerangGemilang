<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();
            $table->string('title', 255);
            $table->string('author', 255);
            $table->text('description')->nullable();
            $table->decimal('price', 12, 0);
            $table->foreignId('category_id')->constrained()->onDelete('cascade');
            $table->string('cover_image')->nullable();
            $table->integer('stock')->default(0);
            $table->decimal('rating', 2, 1)->default(0.0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
