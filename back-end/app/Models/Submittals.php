<?php

namespace App\Models;

use App\Models\Documents;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Submittals extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'submitted_by',
        'document_id',
        'document_name',
        'document_path',
        'mime_type',
        'submitted_date',
        'size',
        'course_code',
        'status',
        'flag',
    ];

    // Relationship with Documents 'user_id' (faculty member)
    public function user()
    {
        return $this->belongsTo(Documents::class, 'user_id');
    }
}
