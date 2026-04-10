<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class VignanDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create Categories
        $injectionCategory = Category::updateOrCreate(
            ['slug' => Str::slug('Injection Moulding Solutions')],
            [
                'name' => 'Injection Moulding Solutions',
                'description' => 'Advanced automation and control systems for injection moulding machines.',
                'status' => 'active',
            ]
        );

        $blowCategory = Category::updateOrCreate(
            ['slug' => Str::slug('Blow Moulding Solutions')],
            [
                'name' => 'Blow Moulding Solutions',
                'description' => 'Expertly engineered control systems for high-performance blow molding applications.',
                'status' => 'active',
            ]
        );

        // 2. Products Data
        $productsData = [
            // Injection Molding Products
            [
                'category_id' => $injectionCategory->id,
                'name' => 'SG101',
                'model' => 'SG101 Series',
                'subtitle' => '10.1" HMI | New Generation Controller',
                'list_badge' => 'POPULAR',
                'tagline' => 'Advanced HMI Controller for Injection Molding Machines',
                'badge' => 'INJECTION MOLDING CONTROLLERS',
                'short_description' => 'A next-generation 10.1" HMI controller engineered for high-speed injection molding applications.',
                'hero_description' => "A next-generation 10.1\" HMI controller engineered for high-speed injection molding applications.\n\nSG101 delivers enhanced UI clarity, intelligent automation, and real-time performance analytics — built for accuracy, reliability, and Industry 4.0 requirements.",
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Real-time monitoring',
                    'Wi-Fi enabled',
                    'High clarity 1024×600 display',
                ],
                'specs' => [
                    ['label' => 'Screen Size', 'value' => '10.1"'],
                    ['label' => 'Suitable For', 'value' => 'All IM'],
                    ['label' => 'I/O Capacity', 'value' => 'Up to 64'],
                    ['label' => 'Wi-Fi', 'value' => '1'],
                ],
                'series' => 'SG101'
            ],
            [
                'category_id' => $injectionCategory->id,
                'name' => 'SG121',
                'model' => 'SG121',
                'subtitle' => '12" HMI | Premium Controller',
                'list_badge' => 'PREMIUM',
                'tagline' => 'Premium HMI Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Extended I/O support',
                    'Advanced diagnostics',
                    'Multi-protocol connectivity',
                ],
                'specs' => [
                    ['label' => 'Screen Size', 'value' => '12"'],
                    ['label' => 'Suitable For', 'value' => 'All IM'],
                    ['label' => 'I/O Capacity', 'value' => 'High'],
                    ['label' => 'Wi-Fi', 'value' => '1'],
                ],
                'series' => 'SG121'
            ],
            // Blow Molding Products
            [
                'category_id' => $blowCategory->id,
                'name' => 'FLEXEM',
                'model' => 'FLEXEM',
                'subtitle' => '10.1" HMI | Versatile Controller',
                'list_badge' => 'VERSATILE',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Blow & IM compatible',
                    'Flexible configuration',
                    'Modern interface',
                ],
                'specs' => [
                    ['label' => 'Standard Feature', 'value' => 'Multi-Industry'],
                    ['label' => 'Screen Size', 'value' => '10.1" TFT'],
                    ['label' => 'Blow Molding Capacity', 'value' => 'Single Station'],
                    ['label' => 'Machine Type', 'value' => 'Extrusion/Injection Blow'],
                    ['label' => 'Parison Programming', 'value' => 'Yes'],
                    ['label' => 'I/O Support', 'value' => 'Upto 48'],
                    ['label' => 'Wi-Fi Ready', 'value' => 'Yes'],
                    ['label' => 'Real-time Trends', 'value' => 'Yes'],
                ]
            ],
            [
                'category_id' => $blowCategory->id,
                'name' => 'PV100',
                'model' => 'PV100',
                'subtitle' => 'Blow Molding Specialist',
                'list_badge' => 'NEW',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Parison control ready',
                    'Dual station support',
                    'Rapid cycle tuning',
                ],
                'specs' => [
                    ['label' => 'Standard Feature', 'value' => 'High Output Specialist'],
                    ['label' => 'Screen Size', 'value' => '12.1" TFT'],
                    ['label' => 'Blow Molding Capacity', 'value' => 'Double Station'],
                    ['label' => 'Machine Type', 'value' => 'Accumulator Blow Molding'],
                    ['label' => 'Parison Programming', 'value' => 'Yes'],
                    ['label' => 'I/O Support', 'value' => 'Upto 128'],
                    ['label' => 'Wi-Fi Ready', 'value' => 'Yes'],
                    ['label' => 'Real-time Trends', 'value' => 'Yes'],
                ]
            ],
            [
                'category_id' => $blowCategory->id,
                'name' => 'SSB (BLUE SCREEN)',
                'model' => 'SSB-BLUE',
                'subtitle' => '4.7" HMI | Compact Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Compact design',
                    'High reliability',
                    'Entry level control',
                ],
                'specs' => [
                    ['label' => 'Screen Size', 'value' => '4.7" HMI'],
                    ['label' => 'Blow Molding Capacity', 'value' => 'Single Station'],
                    ['label' => 'Parison Programming', 'value' => 'No'],
                    ['label' => 'I/O Support', 'value' => 'Upto 24'],
                    ['label' => 'Wi-Fi Ready', 'value' => 'No'],
                ],
                'series' => 'SSB-BLUE'
            ],
            [
                'category_id' => $blowCategory->id,
                'name' => 'SSB (GREEN SCREEN)',
                'model' => 'SSB-GREEN',
                'subtitle' => '4.7" HMI | Classic Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Classic interface',
                    'Rugged performance',
                    'Cost effective',
                ],
                'specs' => [
                    ['label' => 'Screen Size', 'value' => '4.7" HMI'],
                    ['label' => 'Blow Molding Capacity', 'value' => 'Single Station'],
                    ['label' => 'Parison Programming', 'value' => 'No'],
                    ['label' => 'I/O Support', 'value' => 'Upto 24'],
                    ['label' => 'Wi-Fi Ready', 'value' => 'No'],
                ],
                'series' => 'SSB-GREEN'
            ],
            // ... Adding others back to Injection Molding for completeness
            [
                'category_id' => $injectionCategory->id,
                'name' => 'SUPER',
                'model' => 'SUPER',
                'subtitle' => '7" HMI | Toggle Machine Specialist',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Compact design',
                    'Toggle machine optimized',
                    'Cost-effective solution',
                ],
                'series' => 'SUPER'
            ],
            [
                'category_id' => $injectionCategory->id,
                'name' => 'SV84',
                'model' => 'SV84',
                'subtitle' => '7" HMI | Compact Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Space-saving design',
                    'Essential features',
                    'Easy integration',
                ],
                'series' => 'SV84'
            ],
            [
                'category_id' => $injectionCategory->id,
                'name' => 'SS57',
                'model' => 'SS57',
                'subtitle' => '5.7" HMI | Entry-Level Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Budget-friendly',
                    'Core functionality',
                    'Simple operation',
                ],
                'series' => 'SS57'
            ],
        ];

        foreach ($productsData as $index => $pData) {
            $features = $pData['features'] ?? [];
            $specs = $pData['specs'] ?? [];
            unset($pData['features'], $pData['specs']);

            $pData['status'] = 'active';
            $pData['sort_order'] = $pData['sort_order'] ?? ($index + 1);

            // Dynamically determine image path if it exists
            $imageDirName = $pData['model'] ?? $pData['name'];
            // Clean up name for directory check (remove Series, etc.)
            $cleanName = str_replace(' Series', '', $imageDirName);
            $potentialImagePath = "/images/products-inner/{$cleanName}/product.png";
            
            // Check in the root public directory (one level up from backend)
            $absolutePath = base_path('../public' . $potentialImagePath);

            if (file_exists($absolutePath)) {
                $pData['image'] = $potentialImagePath;
            }

            $product = Product::updateOrCreate(
                ['name' => $pData['name']],
                $pData
            );

            // Sync Features
            if (!empty($features)) {
                $product->features()->delete();
                foreach ($features as $feature) {
                    $product->features()->create(['feature' => $feature]);
                }
            }

            // Sync Comparison Specs
            if (!empty($specs)) {
                foreach ($specs as $spec) {
                    $product->specs()->updateOrCreate(
                        ['label' => $spec['label']],
                        ['value' => $spec['value']]
                    );
                }
            }
        }
    }
}
