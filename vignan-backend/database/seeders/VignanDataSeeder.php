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
        // 1. Get or Create Category
        $category = Category::firstOrCreate(
            ['slug' => Str::slug('Injection Moulding Solutions')],
            [
                'name' => 'Injection Moulding Solutions',
                'description' => 'Advanced automation and control systems for injection moulding machines.',
                'status' => 'active',
            ]
        );

        $productsData = [
            [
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
                    ['label' => 'Wi-Fi', 'value' => '1'], // Boolean represented as string for uniform handling
                ]
            ],
            [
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
                ]
            ],
            [
                'name' => 'SUPER',
                'model' => 'SUPER',
                'subtitle' => '7" HMI | Toggle Machine Specialist',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Compact design',
                    'Toggle machine optimized',
                    'Cost-effective solution',
                ],
                'specs' => [
                    ['label' => 'Screen Size', 'value' => '7"'],
                    ['label' => 'Suitable For', 'value' => 'Toggle IM'],
                    ['label' => 'I/O Capacity', 'value' => 'Medium'],
                    ['label' => 'Wi-Fi', 'value' => '0'],
                ]
            ],
            [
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
                    ['label' => 'Screen Size', 'value' => '10.1"'],
                    ['label' => 'Suitable For', 'value' => 'Blow/IM'],
                    ['label' => 'I/O Capacity', 'value' => 'Medium'],
                    ['label' => 'Wi-Fi', 'value' => '1'],
                ]
            ],
            [
                'name' => 'SV84',
                'model' => 'SV84',
                'subtitle' => '7" HMI | Compact Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Space-saving design',
                    'Essential features',
                    'Easy integration',
                ]
            ],
            [
                'name' => 'SS57',
                'model' => 'SS57',
                'subtitle' => '5.7" HMI | Entry-Level Controller',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Budget-friendly',
                    'Core functionality',
                    'Simple operation',
                ]
            ],
            [
                'name' => 'SSB / I/O Systems',
                'model' => 'SSB',
                'subtitle' => '4 Line Display',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Scalable I/O options',
                    'PLC integration',
                    'Industrial grade',
                ]
            ],
            [
                'name' => 'AMPLIFIER CARD',
                'model' => 'AMPLIFIER CARD',
                'subtitle' => 'Accessory Module',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Signal amplification',
                    'System expansion',
                    'OEM compatible',
                ]
            ],
            [
                'name' => '40 I/O Board System',
                'model' => '40 I/O Board',
                'subtitle' => '16-Bit Microchip® DSP Processor',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Onsite programmable',
                    'Advanced Adaptive PID control',
                    '4 Nos. digitally user calibrated',
                ]
            ],
            [
                'name' => '32 I/O Board System',
                'model' => '32 I/O Board',
                'subtitle' => '16-Bit Microchip® DSP Processor',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Onsite programmable',
                    'Advanced Adaptive PID control',
                    '4 Nos. digitally user calibrated',
                ]
            ],
            [
                'name' => '64 I/O Board System',
                'model' => '64 I/O Board',
                'subtitle' => '32-Bit ARM-Cortex M4 Embedded Processor',
                'image' => '/images/injection-molding/hmi-controller.png',
                'features' => [
                    'Field-programmable',
                    '8 Nos. digitally user calibrated',
                    'Single board form with LED indication',
                ]
            ],
        ];

        foreach ($productsData as $index => $pData) {
            $features = $pData['features'] ?? [];
            $specs = $pData['specs'] ?? [];
            unset($pData['features'], $pData['specs']);

            $pData['category_id'] = $category->id;
            $pData['status'] = 'active';
            $pData['sort_order'] = $pData['sort_order'] ?? ($index + 1);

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
