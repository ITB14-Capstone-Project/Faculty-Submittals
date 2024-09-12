<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('assigned_loads', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('facultyId');

            $table->foreign('facultyId')
                  ->references('id')
                  ->on('users')
                  ->onDelete('cascade');

            $table->string('documentLoad');

            $table->foreign('documentLoad')
                  ->references('documentLoad')
                  ->on('teacher_loads')
                  ->onDelete('cascade');
            $table->string('remarks');      
            $table->timestamps();
        });

        DB::statement('ALTER TABLE assigned_loads AUTO_INCREMENT = 3001');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assigned_loads');
    }
};
