<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class TeachingLoad extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'email',
        'course',
        'course_description',
        'assigned_by',
        'assigned_date',
    ];

    // Relationship with User (faculty member)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // Optionally, relationship with the user who assigned the load
    public function assignedByUser()
    {
        return $this->belongsTo(User::class, 'assigned_by');
    }
}
