<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('documents', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->string('document_name')->unique();
            $table->text('document_description');
            $table->string('file_format');
            $table->date('due_date');
            $table->enum('created_by', ['admin_dean', 'admin_department_chair', 'admin_secretary']);
            $table->date('created_date');
            $table->timestamps();

            $table->foreign('user_id')
                ->references('id')
                ->on('users')
                ->onDelete('cascade');  // Optionally, cascade deletes
        });

        DB::statement('ALTER TABLE documents AUTO_INCREMENT = 3001');

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('documents');
    }
};
