<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    use HasFactory, HasApiTokens, Notifiable;

    protected $fillable = [
        'attached_image',
        'firstname',
        'lastname',
        'middlename',
        'gender',
        'email',
        'password',
        'role',
    ];

    public function user_credentials(){
        return $this->hasOne(UserCredentials::class,'user_id', 'id');
    }
}
