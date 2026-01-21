<?php

namespace App\Http\Controllers;

use App\Models\Product;

class ProductController extends Controller
{
    /**
     * List products by category slug
     * Example: /api/products/injection-molding
     */
    public function byCategory(string $slug)
    {
        return response()->json(
            Product::whereHas('category', function ($q) use ($slug) {
                    $q->where('slug', $slug);
                })
                ->where('status', 'active')
                ->select([
                    'id',
                    'category_id',
                    'name',
                    'model',
                    'tagline',
                    'badge',
                    'short_description',
                    'hero_description',
                    'image'
                ])
                ->get()
        );
    }

    /**
     * Single product full detail page
     * Example: /api/product/1
     */
    public function show(int $id)
    {
        return response()->json(
            Product::with([
                'features',
                'keyFeatures',
                'specs',
                'components',
                'useCases',
                'downloads'
            ])->findOrFail($id)
        );
    }
}
