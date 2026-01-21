<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Event extends Model
{
    /** @use HasFactory<\Database\Factories\EventFactory> */
    use HasFactory;

    protected $fillable = [
        'category',
        'title',
        'event_date',
        'location_area',
        'location_booth',
        'short_description',
        'image',
        'overview',
        'presented',
        'takeaways',
    ];

    protected $casts = [
        'presented' => 'array',
        'takeaways' => 'array',
    ];
}
