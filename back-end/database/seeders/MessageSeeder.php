<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Message;


use App\Models\User;


class MessageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {


        // Création du message associé à l'utilisateur
        $message = Message::factory()->create([
            'message' => 'Votre message',
            'prendre_rdv' => false, // ou true selon votre cas
            'user_id' =>1,
            // Ajoutez d'autres colonnes et valeurs au besoin
        ]);
    }


}
