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
        Schema::create('teacher_loads', function (Blueprint $table) {
            $table->id();   
            $table->string('documentLoad')->unique();
            $table->string('documentDescription');
            $table->string('fileFormat');
            $table->string('requiredFileName');
            $table->date('dueDate');    
            $table->string('createdBy');
                                 
            $table->timestamps();
      
        });

        DB::statement('ALTER TABLE teacher_loads auto_increment = 2001');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('teacher_loads');
    }
};
