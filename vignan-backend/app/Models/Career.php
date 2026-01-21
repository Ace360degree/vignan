<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    protected $fillable = [
        'job_title',
        'location',
        'category',
        'experience',
        'time_scheme',
        'about_role',
        'key_responsibilities',
        'technical_skills',
        'soft_skills',
        'why_join_us',
    ];

    protected $casts = [
        'key_responsibilities' => 'array',
        'technical_skills' => 'array',
        'soft_skills' => 'array',
        'why_join_us' => 'array',
    ];
}
