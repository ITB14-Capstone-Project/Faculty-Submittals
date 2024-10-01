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
        Schema::create('system_data', function (Blueprint $table) {
            $table->id();
            $table->enum('role', ['admin_dean', 'admin_department_chair', 'admin_secretary', 'faculty_member'])->default('faculty_member'); // If there are predefined roles
            $table->string('firstname', 100);
            $table->string('lastname', 100);
            $table->string('middlename', 100)->nullable(); // Nullable for optional middle names
            $table->enum('gender', ['male', 'female', 'other']); // Can use enum for limited options
            $table->string('email')->unique(); // Adding uniqueness to email
            $table->string('password', 255); // Password should accommodate hash
            $table->string('token', 255)->nullable(); // Adding token column
            $table->string('profile_image_path')->nullable();
            $table->string('assignedDocument', 255)->nullable();
            $table->text('documentDescription')->nullable(); // Use text for longer descriptions
            $table->string('fileFormat', 50)->nullable();
            $table->string('filename', 255)->nullable();
            $table->string('file_path')->nullable();
            $table->string('assignedBy', 100);
            $table->date('assignedDate'); // Use date instead of string
            $table->date('dueDate')->nullable();
            $table->enum('status', ['pending', 'submitted', 'not_yet_submitted'])->default('pending'); // Status field with enum
            $table->enum('flag', ['new', 'old'])->default('new'); // If the flag represents a true/false value
            $table->string('privilege'); // Store the privilege key
            $table->timestamps();

            // Add indexes if needed
            $table->index('role');
            $table->index('email');
            $table->index('assignedBy');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('system_data');
    }
};
