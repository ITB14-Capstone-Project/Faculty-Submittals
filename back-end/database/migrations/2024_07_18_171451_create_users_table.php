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
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('attached_image')->nullable(); // Nullable instead of default empty string
            $table->string('firstname', 100);  // Set max length for names
            $table->string('lastname', 100);
            $table->string('middlename', 100)->nullable();
            $table->enum('gender', ['male', 'female'])->nullable(); // Use enum for gender
            $table->string('email')->unique();  // Ensure email is unique
            $table->string('password', 255);  // Explicit password length
            $table->enum('role', ['admin_dean', 'admin_department_chair', 'admin_secretary', 'faculty_member']); // Enum for roles
            $table->enum('department', ['information_technology', 'computer_science'])->nullable();
            

            $table->timestamp('role_updated_at')->nullable(); // Track role updates
            $table->timestamp('email_verified_at')->nullable();
            $table->rememberToken();
            $table->timestamps();

            $table->index('email'); // Index for email
            $table->index('email_verified_at'); // Index for email verification status
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
