<?php

namespace Database\Seeders;

use App\Models\Type;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Type::create(['nom' => 'Maison']);
        Type::create(['nom' => 'Appartement']);
        Type::create(['nom' => 'Studio']);
        Type::create(['nom' => 'Terrain']);
    }
}
