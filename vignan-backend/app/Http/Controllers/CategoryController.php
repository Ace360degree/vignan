<?php

namespace App\Http\Controllers;

use App\Models\Category;

class CategoryController extends Controller
{
    /**
     * List all categories with product count
     */
    public function index()
    {
        return response()->json(
            Category::where('status', 'active')
                ->withCount('products')
                ->get()
        );
    }
}
