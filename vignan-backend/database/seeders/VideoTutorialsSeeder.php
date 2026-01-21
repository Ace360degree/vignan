<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VideoTutorialsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $videos = [
            [
                'title' => 'Wiring Basics for Vignan SG101',
                'description' => 'A comprehensive guide to wiring the SG101 controller correctly.',
                'series' => 'SG Series',
                'tags' => ['Wiring', 'Basics'],
                'thumbnail_url' => 'https://img.youtube.com/vi/dQw4w9WgXcQ/0.jpg', // Placeholder
                'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            ],
            [
                'title' => 'Parameter Setup Guide',
                'description' => 'How to configure initial parameters for optimal performance.',
                'series' => 'Setup',
                'tags' => ['Parameter', 'Configuration'],
                'thumbnail_url' => 'https://img.youtube.com/vi/jNQXAC9IVRw/0.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
            ],
            [
                'title' => 'Installation Workflow',
                'description' => 'Step-by-step physical installation of Vignan controllers.',
                'series' => 'Hardware',
                'tags' => ['Installation', 'Physical'],
                'thumbnail_url' => 'https://img.youtube.com/vi/5qap5aO4i9A/0.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=5qap5aO4i9A',
            ],
            [
                'title' => 'Driver Card Synchronization',
                'description' => 'Ensuring your driver cards are perfectly synced with the main controller.',
                'series' => 'Driver Card',
                'tags' => ['Driver Card', 'Sync'],
                'thumbnail_url' => 'https://img.youtube.com/vi/YVglP9LVP_k/0.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=YVglP9LVP_k',
            ],
            [
                'title' => 'Firmware Upgrade Tutorial',
                'description' => 'Safe procedures for updating your controller firmware.',
                'series' => 'Updates',
                'tags' => ['Firmware', 'Upgrade'],
                'thumbnail_url' => 'https://img.youtube.com/vi/0pA7G-hM-24/0.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=0pA7G-hM-24',
            ],
        ];

        foreach ($videos as $video) {
            \App\Models\VideoTutorial::create($video);
        }
    }
}
