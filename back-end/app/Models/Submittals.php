<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Submittals extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'submitted_by',
        'course_code',
        'status',
        'flag',
    ];

    // Relationship with User (faculty member)
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
