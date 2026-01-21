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
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('category'); // 'upcoming', 'past'
            $table->string('title');
            $table->string('event_date'); // customizable date string
            $table->string('location_area');
            $table->string('location_booth');
            $table->text('short_description');
            $table->string('image')->nullable();
            $table->longText('overview')->nullable();
            $table->json('presented')->nullable();
            $table->json('takeaways')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
