<?php

namespace Database\Seeders;

use App\Models\Operation;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class OperationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Operation::create(['nom' => 'Vente']);
        Operation::create(['nom' => 'Location']);
        Operation::create(['nom' => 'Location saisonnière']);
    }
}
