<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

echo "=== PRODUCTS ===\n";
$products = App\Models\Product::all();
echo "Total products: " . $products->count() . "\n\n";

foreach ($products as $product) {
    echo "ID: {$product->id}\n";
    echo "Name: {$product->name}\n";
    echo "Key Features: {$product->keyFeatures()->count()}\n";
    echo "Specs: {$product->specs()->count()}\n";
    echo "---\n";
}
