<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AssignedLoads extends Model
{
    use HasFactory;

    protected $fillable = [
        'facultyId',
        'documentLoad',
        'remarks'
    ];
}
