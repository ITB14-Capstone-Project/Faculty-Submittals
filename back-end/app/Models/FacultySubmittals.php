<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FacultySubmittals extends Model
{
    use HasFactory;

    protected $fillable = [
        'facultyId',
        'documentLoad',
        'document',
        'documentDescription',
        'flag',
    ];
}
