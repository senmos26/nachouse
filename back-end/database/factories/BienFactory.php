<?php
namespace Database\Factories;

use App\Models\Bien;
use Illuminate\Database\Eloquent\Factories\Factory;

class BienFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Bien::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'titre' => $this->faker->sentence,
            'description' => $this->faker->paragraph,
            'ville' => $this->faker->city,
            'adresse' => $this->faker->address,
            'superficie' => $this->faker->randomFloat(2, 50, 500),
            'prix' => $this->faker->randomNumber(6),
            'statut' => $this->faker->boolean,
            'user_id'=>1,
            'type_id'=>1,
            'operation_id'=>$this->faker->randomNumber(6)
            // Ajoutez d'autres colonnes et valeurs au besoin
        ];
    }
}
