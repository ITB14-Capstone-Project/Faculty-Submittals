<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class TeacherLoads extends Model
{
    use HasFactory;

    protected $fillable = [
        'documentLoad',
        'documentDescription',
        'fileFormat',
        'requiredFileName',
        'dueDate',
        'createdBy',

    ];

    
}
