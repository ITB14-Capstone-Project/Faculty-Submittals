<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class TeachingLoad extends Model
{
    use HasFactory;

    protected $table = 'teaching_loads';

    protected $fillable = [
        'user_id',
        'email',
        'course',
        'course_description',
        'assigned_by',
        'assigned_date',
    ];

    // Relationship with User (faculty member)
    public function users()
    {
        return $this->belongsTo(User::class, 'user_id' , 'id');
    }

    // Optionally, relationship with the user who assigned the load
    /* 
    public function assignedByUser()
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }
    */    
}
