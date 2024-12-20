<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mastery extends Model
{
    use HasFactory;
    
    protected $fillable = ['user_id','mastery','course_code','course_description'];

    public function users(){
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}
