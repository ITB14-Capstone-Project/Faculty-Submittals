<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Courses extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'course_code',
        'course_description',
        'year_level',
        'semester',
        'units_lecture',
        'units_laboratory',
        'program',
        
        'created_by',
        'created_date',
    ];

    // Relationship with User (faculty member)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // Optionally, relationship with the user who assigned the load
    public function createdByUser()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
