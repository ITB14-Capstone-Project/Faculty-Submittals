<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserCredentials extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'gender',
        'civil_status',
        'nationality',
        'religion',
        'date_of_birth',
        'place_of_birth',
        'residency'
    ];

}
