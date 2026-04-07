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
            // SG101 Series
            ['name' => 'SG101 R32 User Manual', 'file_path' => '/downloads/SG101/Operating Manual/SG101R32 User Manual.pdf', 'category' => 'User Manual', 'series' => 'SG101', 'file_size' => '58.5 MB'],
            ['name' => 'SG101 T40 User Manual', 'file_path' => '/downloads/SG101/Operating Manual/SG101T40 User Manual.pdf', 'category' => 'User Manual', 'series' => 'SG101', 'file_size' => '79.4 MB'],
            ['name' => 'SG101 T32 EuroMap Wiring Diagram', 'file_path' => '/downloads/SG101/SG101T32 EuroMap Wir..pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SG101', 'file_size' => '5.5 MB'],
            ['name' => 'SG101 T40 Wiring Diagram', 'file_path' => '/downloads/SG101/SG101T40 Wir..pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SG101', 'file_size' => '3.8 MB'],
            
            // SS57 Series
            ['name' => 'SS57 Color T40 Wiring Diagram', 'file_path' => '/downloads/SS57/SS57 Color T40 Wir..pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SS57', 'file_size' => '2.1 MB'],
            ['name' => 'SS57 Color T32 Wiring Diagram', 'file_path' => '/downloads/SS57/SS57_Color_T32 Wir..pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SS57', 'file_size' => '2.2 MB'],
            ['name' => 'SS5 Color R40 Wiring', 'file_path' => '/downloads/SS57/SS5_Color_R40.pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SS57', 'file_size' => '1.1 MB'],

            // SV84 Series
            ['name' => 'SV84 T64 Manual (Corrected)', 'file_path' => '/downloads/SV84/Operating Manual/SV84 T64 manualcorr.pdf', 'category' => 'User Manual', 'series' => 'SV84', 'file_size' => '4.2 MB'],
            ['name' => 'SV84-T64 Wiring Diagram', 'file_path' => '/downloads/SV84/SV84-T64 Wir..pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SV84', 'file_size' => '6.4 MB'],
            ['name' => 'SV84 R64 Wiring Diagram', 'file_path' => '/downloads/SV84/SV84 R64 Wir..pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SV84', 'file_size' => '622 KB'],
        ];

        foreach ($downloads as $index => $download) {
            $download['sort_order'] = $index;
            \App\Models\Download::create($download);
        }
    }
}
