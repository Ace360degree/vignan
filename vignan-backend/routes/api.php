<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\CareerController;
use App\Http\Controllers\VideoTutorialController;
use App\Http\Controllers\Api\DownloadController;
use App\Http\Controllers\SubmissionController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::get('/categories', [CategoryController::class, 'index']);

Route::get('/products/{categorySlug}', [ProductController::class, 'byCategory']);

Route::get('/product/{id}', [ProductController::class, 'show']);

Route::post('/contact', [ContactController::class, 'send']);

Route::get('/events', [EventController::class, 'index']);
Route::get('/events/{id}', [EventController::class, 'show']);

Route::get('/careers', [CareerController::class, 'index']);
Route::get('/careers/{id}', [CareerController::class, 'show']);

Route::get('/video-tutorials', [VideoTutorialController::class, 'index']);
Route::get('/video-tutorials/{id}', [VideoTutorialController::class, 'show']);

Route::get('/downloads', [DownloadController::class, 'index']);

// Form Submissions
Route::post('/appointments', [SubmissionController::class, 'appointment']);
Route::post('/career-apply', [SubmissionController::class, 'career']);
Route::post('/product-assistance', [SubmissionController::class, 'productAssistance']);
Route::post('/track-download', [SubmissionController::class, 'download']);
Route::post('/newsletter-subscribe', [SubmissionController::class, 'newsletter']);
