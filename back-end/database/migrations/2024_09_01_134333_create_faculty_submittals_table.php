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
        Schema::create('faculty_submittals', function (Blueprint $table) {
            $table->id();

            $table->unsignedBigInteger('facultyId');

            $table->foreign('facultyId')
                  ->references('facultyId')
                  ->on('assigned_loads')
                  ->onDelete('cascade');

            $table->string('documentLoad');

            $table->foreign('documentLoad')
                  ->references('documentLoad')
                  ->on('assigned_loads')
                  ->onDelete('cascade');

           $table->string('document')->nullable();
           $table->string('original_file_name');
           $table->string('documentDescription');
           $table->string('flag');

           $table->timestamps();
    
        });

        DB::statement('ALTER TABLE faculty_submittals AUTO_INCREMENT = 4001');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('faculty_submittals');
    }
};
