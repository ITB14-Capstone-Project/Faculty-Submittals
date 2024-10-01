<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SetDocuments extends Model
{
    use HasFactory;

    protected $fillable = [
        'teaching_loads_id',
        'course',
        'document_name',
        'document_description',
        'file_format',
        'due_date',
        'assigned_by',
        'assigned_date',
    ];

    // Relationship with User (faculty member)
    public function teachingLoad()
    {
        return $this->belongsTo(TeachingLoad::class, 'teaching_loads_id');
    }

    // Optionally, relationship with the user who assigned the load
    public function assignedByUser()
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }
}
