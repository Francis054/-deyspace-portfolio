<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->unsignedSmallInteger('position')->default(0)->index();
            $table->string('number', 8);          // "01" .. "04"
            $table->string('chip');               // e.g. "Lab & training"
            $table->string('title');
            $table->text('description');
            $table->string('meta')->nullable();   // footer line, e.g. "BURP SUITE · OWASP TOP 10"
            $table->string('variant', 16);        // CSS class: svc-1 .. svc-4
            $table->jsonb('rain')->nullable();     // {"ink": "...", "opacity": "..."} or null
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
