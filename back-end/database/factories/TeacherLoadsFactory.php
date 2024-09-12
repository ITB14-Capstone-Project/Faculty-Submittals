<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TeacherLoads>
 */
class TeacherLoadsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
                'documentLoad' => fake()->name(),
                'documentDescription' =>fake()->name() ,
                'fileFormat' => fake()->name(),
                'requiredFileName' => fake()->name(),
                'dueDate' => fake()->date(),
                'createdBy' => fake()->randomElement(['dean, departmentChair' , 'secretary']),
        ];
     
       
    }
}
