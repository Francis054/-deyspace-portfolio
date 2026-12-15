<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Per-section showcase settings (style, panel title, caps label) for the
 * work, cybersecurity, certifications and labs showcases.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('showcase_sets', function (Blueprint $table) {
            $table->id();
            $table->string('key', 32)->unique(); // work | cyber | certs | labs
            $table->string('style', 16);
            $table->string('top');
            $table->string('caps_label');
            $table->jsonb('items')->nullable();  // only for sets without their own table (cyber)
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('showcase_sets');
    }
};
