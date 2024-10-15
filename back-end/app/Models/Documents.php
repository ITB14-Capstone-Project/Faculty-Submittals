<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Documents extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'document_name',
        'document_description',
        'file_format',
        'due_date',
        'created_by',
        'created_date',
    ];

    // Relationship with User (faculty member)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    // Optionally, relationship with the user who assigned the load
    public function createdByUser()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
