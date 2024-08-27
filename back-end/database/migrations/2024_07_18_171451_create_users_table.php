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
            $table->string('attachedImage')->nullable();
            $table->string('firstName');
            $table->string('lastName');
            $table->string('gender');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('role');

            $table->string('civilStatus')->nullable();
            $table->string('nationality')->nullable();
            $table->string('religion')->nullable();
            $table->string('dateofBirth')->nullable();
            $table->string('placeofBirth')->nullable();
            $table->string('residency')->nullable();

            $table->rememberToken(); 
            $table->timestamp('email_verified_at')->nullable();
            $table->timestamps();
        });
        
     DB::statement("ALTER TABLE users AUTO_INCREMENT = 1001");

    }

    
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
