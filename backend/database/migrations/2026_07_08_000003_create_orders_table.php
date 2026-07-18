<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('user_id', 36);
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->string('invoice', 20)->unique();
            $table->decimal('total', 12, 0);
            $table->string('status', 20)->default('dibuat');
            $table->string('payment_method', 50)->nullable();
            $table->string('customer_name', 255);
            $table->string('phone', 20);
            $table->text('address');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
