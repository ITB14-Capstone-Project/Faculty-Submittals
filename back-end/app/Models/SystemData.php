<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SystemData extends Model
{
    use HasFactory;

    // Specify the table name if it doesn't follow Laravel's convention
    protected $table = 'system_data';

    // Specify the fillable attributes for mass assignment
    protected $fillable = [
        'role',
        'firstname',
        'lastname',
        'middlename',
        'gender',
        'email',
        'password',
        'token',
        'profile_image_path',
        'assignedDocument',
        'documentDescription',
        'fileFormat',
        'filename',
        'file_path',
        'assignedBy',
        'assignedDate',
        'dueDate',
        'status',
        'flag',
        'privilege', // Store the privilege key
    ];
}
