<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DownloadSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Clear existing downloads first to avoid duplicates
        \App\Models\Download::truncate();

        $downloads = [
            // User Manuals
            ['name' => 'SG101 Operating Manual', 'file_path' => '/assets/docs/SG101_Operating_Manual.pdf', 'category' => 'User Manual', 'series' => 'SG101', 'file_size' => '36 KB'],
            ['name' => 'SS57 Color T32 Manual', 'file_path' => '/assets/docs/SS57_Color_T32_manual.pdf', 'category' => 'User Manual', 'series' => 'SS57', 'file_size' => '1.4 MB'],
            ['name' => 'SS57 Color R40 Manual', 'file_path' => '/assets/docs/SS57_Color_R40_manual.pdf', 'category' => 'User Manual', 'series' => 'SS57', 'file_size' => '1.6 MB'],
            ['name' => 'SV84 T64 Manual (Corrected)', 'file_path' => '/assets/docs/SV84_T64 manualcorr.pdf', 'category' => 'User Manual', 'series' => 'SV84', 'file_size' => '4.4 MB'],

            // Wiring Diagrams
            ['name' => 'SG101 T32 EuroMap Wiring Diagram', 'file_path' => '/assets/docs/SG101T32_EuroMap_Wiring.pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SG101', 'file_size' => '5.5 MB'],
            
            // Product Brochures
            ['name' => 'SG101 Product Brochure', 'file_path' => '/assets/docs/SG101_Brochure.pdf', 'category' => 'Brochures', 'series' => 'SG101', 'file_size' => '2.3 MB'],
            ['name' => 'SS57 Series Brochure', 'file_path' => '/assets/docs/SS57_brochure.pdf', 'category' => 'Brochures', 'series' => 'SS57', 'file_size' => '902 KB'],
            ['name' => 'SSB Series Brochure', 'file_path' => '/assets/docs/SSB_brochure.pdf', 'category' => 'Brochures', 'series' => 'SSB', 'file_size' => '1.1 MB'],
            ['name' => 'SUPER Series Brochure', 'file_path' => '/assets/docs/SUPER_brochure.pdf', 'category' => 'Brochures', 'series' => 'SUPER', 'file_size' => '860 KB'],
            ['name' => 'SV121 Series Brochure', 'file_path' => '/assets/docs/SV121_brochure.pdf', 'category' => 'Brochures', 'series' => 'SV121', 'file_size' => '987 KB'],
            ['name' => 'SV84 Series Brochure', 'file_path' => '/assets/docs/SV84_brochure.pdf', 'category' => 'Brochures', 'series' => 'SV84', 'file_size' => '995 KB'],
            ['name' => 'Flexem Series Brochure', 'file_path' => '/assets/docs/flexem_brochure.pdf', 'category' => 'Brochures', 'series' => 'Flexem', 'file_size' => '1.0 MB'],

            // Certificates
            ['name' => 'ISO 9001 Certificate', 'file_path' => '/assets/docs/download.pdf', 'category' => 'Certificates', 'series' => 'General', 'file_size' => '24 MB'],
        ];

        foreach ($downloads as $index => $download) {
            $download['sort_order'] = $index;
            \App\Models\Download::create($download);
        }
    }
}
