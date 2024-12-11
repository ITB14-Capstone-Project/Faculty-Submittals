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
        Schema::create('set_documents', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('teaching_loads_id')->nullable();
            $table->string('course')->nullable();
            $table->string('document_name')->nullable();
            $table->text('document_description');
            $table->string('file_format');
            $table->datetime('due_date');
            $table->string('assigned_by');
            $table->datetime('assigned_date');
            $table->enum('flag',['new', 'old'])->default('new')->nullable();

            // $table->enum('semester', ["first_semester", "second_semester"]);
            // $table->string('start_year');
            // $table->string('end_year');
            
            $table->timestamps();

            $table->foreign('teaching_loads_id')
                ->references('id')
                ->on('teaching_loads')
                ->onDelete('cascade'); 
                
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
        Schema::dropIfExists('set_documents');
    }
};
