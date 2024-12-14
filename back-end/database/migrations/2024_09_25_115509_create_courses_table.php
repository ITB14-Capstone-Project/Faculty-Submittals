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
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->string('course_code');
            $table->text('course_description');
            $table->string('created_by');
            $table->datetime('created_date');

            $table->enum('year_level', [1, 2, 3, 4]);
            $table->enum('semester', ["first_semester", "second_semester"]);
            $table->enum('program', ["information_technology", "computer_science"]);

            $table->integer('units_lecture')->default(0)->nullable();
            $table->integer('units_laboratory')->default(0)->nullable();

            $table->timestamps();   

           
            $table->foreign('user_id')
                ->references('id')
                ->on('users')
                ->onDelete('cascade');  
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
