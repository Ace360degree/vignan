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
        // Truncate tables to reset IDs
        Schema::disableForeignKeyConstraints();
        Product::truncate();
        Category::truncate();
        DB::table('product_specs')->truncate();
        DB::table('product_features')->truncate();
        DB::table('product_key_features')->truncate();
        DB::table('product_components')->truncate();
        DB::table('product_use_cases')->truncate();
        DB::table('product_downloads')->truncate();
        Schema::enableForeignKeyConstraints();

        // 1. Create Category
        $category = Category::create([
            'name' => 'Injection Moulding Solutions',
            'slug' => Str::slug('Injection Moulding Solutions'),
            'description' => 'Advanced automation and control systems for injection moulding machines.',
            'status' => 'active',
        ]);

        // 2. Create Product SG101
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'SG101',
            'model' => 'SG101 Series',
            'tagline' => 'Advanced HMI Controller for Injection Molding Machines',
            'badge' => 'INJECTION MOLDING CONTROLLERS',
            'short_description' => 'A next-generation 10.1" HMI controller engineered for high-speed injection molding applications.',
            'hero_description' => "A next-generation 10.1\" HMI controller engineered for high-speed injection molding applications.\n\nSG101 delivers enhanced UI clarity, intelligent automation, and real-time performance analytics — built for accuracy, reliability, and Industry 4.0 requirements.",
            'image' => '/assets/img/SG101.png',
            'status' => 'active',
        ]);

        // 3. Add Specs (Technical Specifications)
        $product->specs()->createMany([
            ['label' => 'Screen Size', 'value' => '10.1"'],
            ['label' => 'Resolution', 'value' => '1024×600'],
            ['label' => 'CPU', 'value' => '32-BIT ARM CORTEX M3'],
            ['label' => 'LCD Backlight', 'value' => 'LED-TYPE DIGITALLY CONTROLLED'],
            ['label' => 'Number of Keys', 'value' => '55 KEYS WITH LED INDICATORS'],
            ['label' => 'Machine Scan Time', 'value' => '1 MSEC'],
            ['label' => 'MCM Scan Time', 'value' => '1 MSEC'],
            ['label' => 'Communication Ports', 'value' => 'USBX1, ETHERNET OR RS232'],
            ['label' => 'I/O Board Interface', 'value' => 'UTP CAT6 CABLE WITH REMOTE INTERFACE UP TO 5M'],
            ['label' => 'Data Retention', 'value' => '20GB OPTIONAL MODULE'],
            ['label' => 'Construction', 'value' => 'ABS BLEND RUGGED BODY WITH SHOCK-ABSORBING LINING'],
            ['label' => 'I/O Capacity', 'value' => '32, 48 or 64 outputs'],
            ['label' => 'Best For', 'value' => 'All Injection Moulding Machines'],
        ]);

        // 8. Add Downloads
        $product->downloads()->createMany([
            ['title' => 'Product Brochure', 'file_path' => '/assets/docs/SG101_Brochure.pdf'],
            ['title' => 'Detailed Technical Specifications', 'file_path' => '/assets/docs/SG101_Specs.pdf'],
            ['title' => 'Wiring Diagram', 'file_path' => '/assets/docs/SG101_Wiring.pdf'],
            ['title' => 'Communication Interface Guide', 'file_path' => '/assets/docs/SG101_Interface.pdf'],
            ['title' => 'Installation & Mounting Manual', 'file_path' => '/assets/docs/SG101_Manual.pdf'],
        ]);

        // 4. Add Features
        $product->features()->createMany([
            ['feature' => 'High precision control algorithm'],
            ['feature' => 'User-friendly interface with touch support'],
            ['feature' => 'Real-time monitoring and data logging'],
            ['feature' => 'Support for multi-stage injection'],
        ]);

        // 5. Add Key Features
        $product->keyFeatures()->createMany([
            [
                'title' => 'Rich Graphical HMI',
                'description' => '10.1" high-resolution (1024×600, 16.7M colors) display ensures clarity and enhanced UI experience.',
                'icon' => 'pi pi-desktop',
            ],
            [
                'title' => 'WiFi / IoT Enabled',
                'description' => 'Remote monitoring, daily report management, and in-depth SPC analytics over Wi-Fi connectivity.',
                'icon' => 'pi pi-wifi',
            ],
            [
                'title' => 'Real-Time Monitoring',
                'description' => 'Live visualization of machine parameters: cycle time, pressure, temperature, status, alarms & energy consumption.',
                'icon' => 'pi pi-chart-line',
            ],
            [
                'title' => 'Multi-Stage Execution Control',
                'description' => 'Digital & proportional outputs programmable for each execution stage.',
                'icon' => 'pi pi-cog',
            ],
            [
                'title' => 'Rugged Industrial Build',
                'description' => 'ABS shock-absorbing enclosure designed for long-term industrial use.',
                'icon' => 'pi pi-shield',
            ],
            [
                'title' => 'USB & SD Storage Support',
                'description' => 'On-field data transfer & calibration; optional 20GB long-term data retention module.',
                'icon' => 'pi pi-database',
            ],
        ]);

        // 6. Add Components
        $product->components()->createMany([
            [
                'title' => 'Main Control Module',
                'description' => 'The heart of the SG101, managing all logic and I/O.',
                'image' => '/assets/img/components/main_module.png',
            ],
            [
                'title' => 'HMI Panel',
                'description' => 'Robust industrial-grade display unit.',
                'image' => '/assets/img/components/hmi_panel.png',
            ],
        ]);

        // 7. Add Use Cases
        $product->useCases()->createMany([
            [
                'title' => 'Automotive Parts',
                'description' => 'Used in manufacturing high-tolerance automotive plastic components.',
                'image' => '/assets/img/use-cases/automotive.png',
            ],
            [
                'title' => 'Medical Grade Plastics',
                'description' => 'Ideal for clean-room environments and precise medical device production.',
                'image' => '/assets/img/use-cases/medical.png',
            ],
        ]);
    }
}
