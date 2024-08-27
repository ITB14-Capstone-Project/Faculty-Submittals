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
        Schema::create('my_courses', function (Blueprint $table) {
            $table->string('attachedFile');
            $table->id();   

            $table->string('email');

            $table->foreign('email')
                    ->references('email')
                    ->on('users')
                    ->onDelete('cascade');

            $table->string('requiredFilename')->nullable();
            $table->string('postedDate')->nullable();       
            $table->string('assignedBy')->nullable();      
            $table->string('document')->nullable();
            $table->string('duedate')->nullable(); 
            $table->string('status')->nullable();
                                 
            $table->timestamps();
      
        });

        DB::statement('ALTER TABLE my_courses auto_increment = 2001');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('my_courses');
    }
};
