<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VideoTutorial extends Model
{
    protected $fillable = [
        'title',
        'description',
        'series',
        'tags',
        'thumbnail_url',
        'video_url',
    ];

    protected $casts = [
        'tags' => 'array',
    ];
}
