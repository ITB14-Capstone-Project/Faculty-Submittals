<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class MyCourse extends Model
{
    use HasFactory;

    protected $fillable = [
        'attachedFile',
        'email',
        'requiredFilename',
        'postedDate',
        'assignedBy',
        'document',
        'duedate',
        'status'
    ];

    
}
