<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SetDocuments extends Model
{
    use HasFactory;

    protected $fillable = [
        'teaching_loads_id',
        'user_id',
        'course',
        'document_name',
        'document_description',
        'file_format',
        'due_date',
        'assigned_by',
        'assigned_date',

        'semester',
        'start_year',
        'end_year'
    ];

    public function users(){
        return $this->belongsTo(User::class, 'user_id','id');
    }
    // Relationship with User (faculty member)
    public function teachingLoad()
    {
        return $this->belongsTo(TeachingLoad::class, 'teaching_loads_id', 'id');
    }

    // Optionally, relationship with the submittal's id that are being submitted
    /* SetDocuments and Submittals full-duplex connection*/
    public function submittals(){
        return $this->hasMany(Submittals::class, 'document_id', 'id');
    }

    public function courses(){
        return $this->belongsTo(Courses::class, 'course', 'course_code');
    }

    public function academicYear(){
        return $this->belongsTo(AcademicYear::class, 'user_id','user_id');
    }
}
