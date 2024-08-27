<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Foundation\Auth\User as Authenticatable;
use App\Models\MyCourseModel;

class User extends Authenticatable
{
    use HasFactory, HasApiTokens, Notifiable;

    protected $fillable = [
        'attachedImage',
        'firstName',
        'lastName',
        'gender',
        'email',
        'password',
        'role',

        'civilStatus',
        'nationality',
        'religion',
        'dateofBirth',
        'placeofBirth',
        'residency',
    ];

}
