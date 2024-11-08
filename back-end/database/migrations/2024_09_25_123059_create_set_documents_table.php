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
            $table->unsignedBigInteger('teaching_loads_id');
            $table->string('course');
            $table->string('document_name');
            $table->text('document_description');
            $table->string('file_format');
            $table->datetime('due_date');
            $table->enum('assigned_by', ['admin_dean', 'admin_department_chair', 'admin_secretary']);
            $table->datetime('assigned_date');
            $table->enum('flag',['new', 'old'])->default('new')->nullable();
            $table->timestamps();

            $table->foreign('teaching_loads_id')
                ->references('id')
                ->on('teaching_loads')
                ->onDelete('cascade');  // Optionally, cascade deletes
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
