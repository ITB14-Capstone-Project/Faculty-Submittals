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
        Schema::table('submittals', function (Blueprint $table) {
            // Add new columns
            $table->string('course_code')->after('submitted_by')->nullable();

            $table->unsignedBigInteger('document_id')->after('course_code');

            $table->foreign('document_id')
                  ->references('id')
                  ->on('set_documents')
                  ->onDelete('cascade');         
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('submittals', function (Blueprint $table) {
            // Rollback changes
          
        });
    }
};
