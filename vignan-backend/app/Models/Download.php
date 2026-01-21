<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Download extends Model
{
    protected $fillable = [
        'name',
        'file_path',
        'category',
        'series',
        'file_type',
        'file_size',
        'is_active',
        'sort_order',
    ];
}
