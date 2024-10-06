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
           
            $table->string('mime_type')->after('document_path');
            $table->bigInteger('size')->after('mime_type');

            // Modify the 'document_path' column
            $table->string('document_path')->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('submittals', function (Blueprint $table) {
            //Rollback Changes
            $table->dropColumn(['mime_type', 'size']);
            $table->text('document_path')->change(); // Revert back to 'text'
        });
    }
};
