<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Career;

class CareersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $careers = [
            [
                'job_title' => 'Programmers / Embedded Software Engineers',
                'location' => 'Mumbai, India',
                'category' => 'Engineering',
                'experience' => 'Fresher 1-3 years Exp',
                'time_scheme' => 'Full-Time',
                'about_role' => "In This Role, You Will Contribute Directly To The Design, Development, And Advancement Of Vignan's Next-Generation Automation Solutions. Whether You Are Writing Firmware, Debugging Embedded Modules, Testing HMIs, Or Supporting Industrial Installations, Your Work Will Play A Key Part In Powering India's Manufacturing Ecosystem.",
                'key_responsibilities' => [
                    "You Will Be Responsible For Supporting Development And Deployment Activities Across The Assigned Product Line.",
                    "This May Include Programming And Debugging Embedded Firmware, Configuring HMIs, Testing Communication Interfaces, Documenting Technical Behavior, Or Assisting Customers With Real-Time Troubleshooting.",
                    "You Will Participate In Design Discussions, Support R&D Experiments, Validate System Performance, And Ensure That Each Controller Or Module Meets Vignan's Quality, Safety, And Reliability Standards."
                ],
                'technical_skills' => [
                    "B.Tech / B.E In Electronics, Electrical, Instrumentation, Or Related Fields",
                    "Strong Fundamentals In C / Assembly Programming",
                    "Experience With Embedded Processors, IDEs, Debugging Tools",
                    "Exposure To Communication Protocols (CAN, PWM, A/D Converters, Encoders, Etc.)",
                    "Familiarity With Hardware-Software Integration"
                ],
                'soft_skills' => [
                    "Curiosity And Willingness To Learn",
                    "Strong Communication Skills",
                    "Ability To Work Collaboratively With Multidisciplinary Teams",
                    "Ownership And Responsibility To Deliver High-Quality Work"
                ],
                'why_join_us' => [
                    "Work With Real Industrial Machines And Solve Real Customer Challenges",
                    "Gain Exposure To Embedded Systems, HMIs, Motion Controllers, And Automation Technology",
                    "Learn Directly From Senior Engineers Who Have Decades Of Industry Experience",
                    "Experience A Culture That Values Innovation, Teamwork, And Continuous Learning",
                    "Be Part Of India's Evolution Toward Smarter Manufacturing"
                ]
            ],
            [
                'job_title' => 'Service Engineers',
                'location' => 'Mumbai, India',
                'category' => 'Engineering / Service',
                'experience' => '1-5 years Exp',
                'time_scheme' => 'Full-Time',
                'about_role' => "As a Service Engineer at Vignan Electronics, you will be the face of our technical support on-site. You will ensure that our motion control and automation solutions are installed, commissioned, and maintained to the highest standards, providing exceptional service to our industrial clients.",
                'key_responsibilities' => [
                    "Handle on-site installation and commissioning of industrial automation systems.",
                    "Diagnose and resolve technical issues related to servo drives, HMIs, and PLCs.",
                    "Provide training to client operators on system usage and basic troubleshooting.",
                    "Collaborate with the R&D team to report field issues and suggest product improvements.",
                    "Maintain detailed service reports and follow up on customer satisfaction."
                ],
                'technical_skills' => [
                    "Diploma / Degree in Electronics or Mechatronics Engineering",
                    "Hands-on experience with industrial wiring and testing equipment",
                    "Basic understanding of PLC logic and HMI configuration",
                    "Familiarity with motion control products (Servo motors, drives)",
                    "Knowledge of industrial safety standards"
                ],
                'soft_skills' => [
                    "Excellent problem-solving skills under pressure",
                    "Effective customer handling and interpersonal skills",
                    "Ability to travel to various client sites as needed",
                    "Strong documentation and reporting habits"
                ],
                'why_join_us' => [
                    "Direct exposure to diverse industrial environments across the country",
                    "Opportunity to work with cutting-edge German and Indian automation technology",
                    "Comprehensive on-field training and technical mentorship",
                    "Dynamic work environment with a focus on field excellence",
                    "Competitive performance-based incentives"
                ]
            ]
        ];

        foreach ($careers as $career) {
            Career::create($career);
        }
    }
}
