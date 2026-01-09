<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AddHeroSpecsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('product_specs')->insert([
            [
                'product_id' => 1,
                'label' => 'I/O Capacity',
                'value' => '32, 48 or 64 outputs',
            ],
            [
                'product_id' => 1,
                'label' => 'Best For',
                'value' => 'All Injection Moulding Machines',
            ],
        ]);

        $this->command->info('Hero specs added successfully!');
    }
}
