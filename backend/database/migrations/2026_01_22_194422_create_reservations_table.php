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
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();

            // Customer details
            $table->string('name');
            $table->string('phone', 20);
            $table->string('email')->nullable();

            // Reservation details
            $table->date('date');
            $table->time('time');
            $table->unsignedTinyInteger('guests');

            // Optional note
            $table->text('note')->nullable();

            // Meta
            $table->string('status')->default('pending'); // pending / confirmed / cancelled
            $table->string('channel')->default('WEB');    // WEB / ADMIN

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
