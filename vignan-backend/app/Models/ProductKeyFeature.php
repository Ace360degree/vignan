<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ProductKeyFeature extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'product_id',
        'title',
        'description',
        'icon'
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
