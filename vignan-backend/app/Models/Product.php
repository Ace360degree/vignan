<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'model',
        'subtitle',
        'display_subtitle',
        'tagline',
        'badge',
        'list_badge',
        'short_description',
        'hero_description',
        'image',
        'download_image',
        'series',
        'sort_order',
        'status'
    ];

    protected $casts = [
        'sort_order' => 'integer',
    ];

    /*
    |--------------------------------------------------------------------------
    | Relationships
    |--------------------------------------------------------------------------
    */

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function features()
    {
        return $this->hasMany(ProductFeature::class);
    }

    public function keyFeatures()
    {
        return $this->hasMany(ProductKeyFeature::class);
    }

    public function specs()
    {
        return $this->hasMany(ProductSpec::class);
    }

    public function components()
    {
        return $this->hasMany(ProductComponent::class);
    }

    public function useCases()
    {
        return $this->hasMany(ProductUseCase::class);
    }

    public function downloads()
    {
        return $this->hasMany(ProductDownload::class);
    }
}
