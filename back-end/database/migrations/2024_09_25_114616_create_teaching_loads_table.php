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
        Schema::create('teaching_loads', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->string('email');
            $table->string('course');
            $table->text('course_description');
            $table->enum('assigned_by', ['admin_dean', 'admin_department_chair', 'admin_secretary']);
            $table->datetime('assigned_date');
            $table->enum('flag',['new', 'old'])->default('new')->nullable();
            $table->timestamps();

            // Add a foreign key constraint to link to the users table
            $table->foreign('user_id')
                ->references('id')
                ->on('users')
                ->onDelete('cascade');  // Optionally, cascade deletes
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('teaching_loads');
    }
};
