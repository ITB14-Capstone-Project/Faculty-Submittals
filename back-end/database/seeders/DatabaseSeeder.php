<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\TeacherLoads;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        User::factory()->create([
            'firstName' => 'departmentChair',
            'lastName' => '',
            'email' => 'departmentChair@gmail.com',
            'password' => Hash::make('123123'),
            'role' => 'departmentChair'
        ]);

        User::factory()->create([
            'firstName' => 'dean',
            'lastName' => '',
            'email' => 'dean@gmail.com',
            'password' => Hash::make('123123'),
            'role' => 'dean'
        ]);

        User::factory()->create([
            'firstName' => 'secretary',
            'lastName' => '',
            'email' => 'secretary@gmail.com',
            'password' => Hash::make('123123'),
            'role' => 'secretary'
        ]);

        User::factory()->create([
            'firstName' => 'faculty',
            'lastName' => '',
            'email' => 'faculty@gmail.com',
            'password' => Hash::make('123123'),
            'role' => 'faculty member'
        ]);


            TeacherLoads::factory()->create([
                'documentLoad' =>  'OBTLP',
                'documentDescription' => 'Outcome Based Teaching Plan',
                'fileFormat' => 'pdf',
                'requiredFileName' => 'OBTLP-SURNAME-FIRSTNAME',
                'dueDate' => '2024-09-10',
                'createdBy' => 'dean',
            ]);

        TeacherLoads::factory()->create([
            'documentLoad' =>  'Learning Materials'  ,
            'documentDescription' => 'WEEK1-17-LEARNING-MATERIALS',
            'fileFormat' => 'pdf',
            'requiredFileName' => 'LEARNING-MAT-SURNAME-FIRSTNAME',
            'dueDate' => '2024-09-10',
            'createdBy' => 'dean',
        ]);
    
        TeacherLoads::factory()->create([
            'documentLoad' => 'Quizzes' ,
            'documentDescription' => 'SEMESTRAL-QUIZZES',
            'fileFormat' => 'pdf',
            'requiredFileName' => 'QUIZZES-SURNAME-FIRSTNAME',
            'dueDate' => '2024-09-10',
            'createdBy' => 'dean',   
        ]);

        TeacherLoads::factory()->create([
            'documentLoad' => 'Examination' ,
            'documentDescription' => 'SCHOOL-YEAR-EXAMINATION',
            'fileFormat' => 'pdf',
            'requiredFileName' => 'EXAMINATION-SURNAME-FIRSTNAME',
            'dueDate' => '2024-09-10',
            'createdBy' => 'dean',
          
        ]);
    
        
    }
}
