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
        Schema::create('careers', function (Blueprint $table) {
            $table->id();
            $table->string('job_title');
            $table->string('location');
            $table->string('category');
            $table->string('experience');
            $table->string('time_scheme');
            $table->text('about_role');
            $table->json('key_responsibilities');
            $table->json('technical_skills');
            $table->json('soft_skills');
            $table->json('why_join_us');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('careers');
    }
};
