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
        Schema::create('submittals', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->enum('submitted_by', ['faculty_member']);   
            $table->string('document_name');
            $table->text('document_path');

            $table->enum('approved_by' , ['admin_dean', 'admin_department_chair', 'admin_secretary'])->nullable();
            $table->datetime('approved_date')->nullable();
            
            $table->text('resubmission_message')->nullable();
            $table->datetime('resubmission_date')->nullable();

            $table->datetime('submitted_date')->nullable();
            $table->enum('status', ['submitted', 'resubmission', 'approved']);
            $table->enum('flag',['new', 'old'])->default('new')->nullable();
            $table->timestamps();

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
        Schema::dropIfExists('submittals');
    }
};
