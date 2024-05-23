<?php

namespace Database\Seeders;

use App\Models\Bien;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BienSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Insérer des données dans la table 'biens'
        Bien::factory()->count(10)->create();
    }
}
