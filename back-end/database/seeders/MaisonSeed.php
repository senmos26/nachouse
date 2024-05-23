<?php

namespace Database\Seeders;

use App\Models\Maison;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MaisonSeed extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Maison::factory()->create([
            'bien_id' => 1, // Remplacez par l'ID du bien associé à la maison
            'nbr_chambres' => 3, // Nombre de chambres
            'nbr_salles_bain' => 2, // Nombre de salles de bain
            // Ajoutez d'autres colonnes et valeurs au besoin
        ]);
    }
}


