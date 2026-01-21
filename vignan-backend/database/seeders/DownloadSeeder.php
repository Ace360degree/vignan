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
        $downloads = [
            // User Manuals
            ['name' => 'SG101 User Manual v3.2', 'file_path' => '/downloads/sg101_man_v3.2.pdf', 'category' => 'User Manual', 'series' => 'SG101', 'file_size' => '3.28 MB'],
            ['name' => 'SG101 User Manual v3.1', 'file_path' => '/downloads/sg101_man_v3.1.pdf', 'category' => 'User Manual', 'series' => 'SG101', 'file_size' => '3.28 MB'],
            ['name' => 'SG101 Quick Start Guide', 'file_path' => '/downloads/sg101_qsg.pdf', 'category' => 'User Manual', 'series' => 'SG101', 'file_size' => '1.5 MB'],

            // Wiring Diagrams
            ['name' => 'SG101 Full Wiring Diagram', 'file_path' => '/downloads/sg101_wiring.pdf', 'category' => 'Wiring Diagrams & Electrical Schematics', 'series' => 'SG101', 'file_size' => '4.12 MB'],
            
            // Firmware Updates
            ['name' => 'SG101 Firmware v4.0.2', 'file_path' => '/downloads/sg101_fw_v4.0.2.zip', 'category' => 'Firmware Updates', 'series' => 'SG101', 'file_type' => 'ZIP', 'file_size' => '12.4 MB'],
            
            // Software Tools
            ['name' => 'Vignan Configuration Tool v2.1', 'file_path' => '/downloads/vignan_tool_v2.1.exe', 'category' => 'Software Tools', 'series' => 'Universal', 'file_type' => 'EXE', 'file_size' => '45.8 MB'],
            
            // Certificates
            ['name' => 'CE Certification SG101', 'file_path' => '/downloads/ce_sg101.pdf', 'category' => 'Certificates', 'series' => 'SG101', 'file_size' => '2.1 MB'],
            ['name' => 'ISO 9001 Certificate', 'file_path' => '/downloads/iso9001.pdf', 'category' => 'Certificates', 'series' => 'General', 'file_size' => '1.8 MB'],
        ];

        foreach ($downloads as $download) {
            \App\Models\Download::create($download);
        }
    }
}
