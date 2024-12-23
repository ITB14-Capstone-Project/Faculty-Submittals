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
        'program',
        'employment_status',
        'units_laboratory',
        'units_lecture'
    ];

  public function masteries(){
    return $this->hasOne(Mastery::class, 'user_id', 'id');
  }
}
