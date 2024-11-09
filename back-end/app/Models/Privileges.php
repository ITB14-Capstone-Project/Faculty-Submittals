<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Privileges extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'privilege',
        'role',
        'privilege_status',
        'assigned_by',
        'assigned_date',
    ];

    public function user() {
        return $this->belongsTo(User::class, 'user_id');
    }
}
