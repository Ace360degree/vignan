<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ProductComponent extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'product_id',
        'title',
        'description',
        'image'
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
