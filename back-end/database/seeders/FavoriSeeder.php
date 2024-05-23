<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Bien;
use Illuminate\Database\Seeder;

class FavoriSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Récupérer tous les utilisateurs et biens existants
        $users = User::all();
        $biens = Bien::all();

        // Pour chaque utilisateur, attacher aléatoirement des biens comme favoris
        foreach ($users as $user) {
            // Sélectionner un nombre aléatoire de biens à ajouter comme favoris
            $selectedBiens = $biens->random(rand(1, 5));

            // Attacher chaque bien sélectionné comme favori pour cet utilisateur
            foreach ($selectedBiens as $bien) {
                // Utiliser la méthode attach avec des données supplémentaires pour la table pivot
                $user->favoris()->attach($bien->id, ['created_at' => now(), 'updated_at' => now()]);
            }
        }
    }
}
