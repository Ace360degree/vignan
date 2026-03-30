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
                if (is_numeric($slug)) {
                    $q->where('id', $slug);
                } else {
                    $q->where('slug', $slug);
                }
            })
                ->where('status', 'active')
                ->orderBy('sort_order')
                ->orderBy('id')
                ->with(['features', 'downloads', 'specs'])
                ->select([
                    'id',
                    'category_id',
                    'name',
                    'model',
                    'sort_order',
                    'subtitle',
                    'tagline',
                    'badge',
                    'list_badge',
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
                'category',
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
