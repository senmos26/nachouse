<?php

namespace Database\Factories;

use App\Models\Message;
use Illuminate\Database\Eloquent\Factories\Factory;

class MessageFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Message::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'message' => $this->faker->text,
            'prendre_rdv' => $this->faker->boolean,
            'user_id' => function () {
                return \App\Models\User::factory()->create()->id;
            },
            'bien_id' => function () {
                return \App\Models\Bien::factory()->create()->id;
            },
            // Ajoutez d'autres colonnes et valeurs au besoin
        ];
    }
}
