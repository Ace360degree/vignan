<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ContactController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::get('/categories', [CategoryController::class, 'index']);

Route::get('/products/{categorySlug}', [ProductController::class, 'byCategory']);

Route::get('/product/{id}', [ProductController::class, 'show']);

Route::post('/contact', [ContactController::class, 'send']);


 