<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Event;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        Event::create([
            'category' => 'upcoming',
            'title' => 'PlastIndia Expo 2026',
            'event_date' => 'Feb 7 – 12, 2026',
            'location_area' => 'Gandhinagar',
            'location_booth' => 'Hall 12 - Booth A5',
            'short_description' => "India's largest plastics exhibition showcasing the latest in plastics processing, automation and control systems.",
            'image' => '/images/events/plastindia2026.jpg',
            'overview' => 'PlastIndia 2026 is the 12th edition of the International Plastics Exhibition, Conference & Convention.',
            'presented' => ['HMI Controllers', 'Motion Control Systems'],
            'takeaways' => ['Industry 4.0 insights', 'New partnerships']
        ]);

        Event::create([
            'category' => 'past',
            'title' => 'Automation Expo 2024',
            'event_date' => 'Sept 18 – 21, 2024',
            'location_area' => 'Mumbai, India',
            'location_booth' => 'Hall 5 - Booth C12',
            'short_description' => "India's largest industrial automation and instrumentation exhibition.",
            'image' => '/images/events/automation2024.jpg',
            'overview' => 'Automation Expo 2024 served as a powerful platform to demonstrate how Vignan is supporting India\'s transition toward smarter, more efficient industrial automation.',
            'presented' => [
                'Latest Generation HMI Controllers With Enhanced UI',
                'IoT-Enabled Monitoring Solutions',
                'Live Demonstrations Of Injection Molding Control',
                'Retrofit Case Studies Presentation',
                'Technical Seminars On Industry 4.0'
            ],
            'takeaways' => [
                '200+ Qualified Leads From OEMs And System Integrators',
                'Partnership Discussions With 15+ Companies',
                'Strong Interest In IoT-Enabled Solutions',
                'Positive Feedback On User Interface Design'
            ]
        ]);

        Event::create([
            'category' => 'past',
            'title' => 'IMTEX 2024',
            'event_date' => 'Jan 19 – 25, 2024',
            'location_area' => 'Bangalore, India',
            'location_booth' => 'Hall 3A - Booth F9',
            'short_description' => "The largest machine tool exhibition in South and South-East Asia featuring cutting-edge manufacturing technologies.",
            'image' => '/images/events/imtex2024.jpg'
        ]);

        Event::create([
            'category' => 'upcoming',
            'title' => 'Plastivision 2023', // Re-using for upcoming demo as per screenshot title
            'event_date' => 'Dec 7 – 11, 2023',
            'location_area' => 'Mumbai, India',
            'location_booth' => 'Hall 7 - Booth D3',
            'short_description' => "A major plastics industry event where we demonstrated advanced injection molding controllers and automation solutions.",
            'image' => '/images/events/plastivision2023.jpg',
            'category' => 'upcoming' 
        ]);
        
        Event::create([
            'category' => 'upcoming',
            'title' => 'Automation Expo 2025',
            'event_date' => 'March, 2025',
            'location_area' => 'Mumbai, India',
            'location_booth' => 'Hall 4 - Booth 6B',
            'short_description' => 'Upcoming automation showcase.'
        ]);
    }
}
