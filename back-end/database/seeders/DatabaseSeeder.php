<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Privileges;
use App\Models\Documents;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        /* - - - - - -(user)- - - - - - */

        User::factory()->create([
            'id' => 1001,
            'attached_image' => null,
            'firstName' => 'lander',
            'lastName' => 'pelagio',
            'middlename' => 'bueno',
            'gender' => 'male',
            'email' => 'lander@gmail.com',
            'password' => Hash::make('lander123'),
            'role' => 'admin_dean',
            'department' => 'information_technology'
        ]);

        User::factory()->create([
            'id' => 1002,
            'attached_image' => null,
            'firstName' => 'alastair',
            'lastName' => 'ferrer',
            'middlename' => 'olivo',
            'gender' => 'male',
            'email' => 'ferreralastair@gmail.com',
            'password' => Hash::make('123123'),
            'role' => 'faculty_member',
            'department' => 'information_technology'
        ]);

        User::factory()->create([
            'id' => 1003,
            'attached_image' => null,
            'firstName' => 'kathleen',
            'lastName' => 'equial',
            'middlename' => '',
            'gender' => 'female',
            'email' => 'equialkathleen@gmail.com',
            'password' => Hash::make('123123'),
            'role' => 'admin_department_chair',
            'department' => 'information_technology'
        ]);

        /* - - - - - -(privileges)- - - - - - */

            $adminDepartmentChairPrivileges = [
                'viewDashboard',
                'manageAcademicYear',
                'setDocuments',
                'manageTeachingLoad',
                'manageSubmittedRequirements',
                'manageUsers',
                'manageRepository',
                'generateReports',
            ];

            $adminSecretaryPrivileges = [
                'viewDashboard',
                'manageAcademicYear',
                'manageSubmittedRequirements',
                'manageUsers',
                'manageRepository',
            ];

            $facultyMemberPrivileges = [
                'viewDashboard',
                'submitDocuments',
                'generateReports',
                'viewProfile',
                'changeCredentials',
            ];

            foreach ($adminDepartmentChairPrivileges as $privilege) {
                Privileges::create([
                    'role' => 'admin_department_chair',
                    'privilege' => $privilege,
                ]);
            }

            foreach ($adminSecretaryPrivileges as $privilege) {
                Privileges::create([
                    'role' => 'admin_secretary',
                    'privilege' => $privilege,
                ]);
            }

            foreach ($facultyMemberPrivileges as $privilege) {
                Privileges::create([
                    'role'  => 'faculty_member',
                    'privilege' => $privilege,
                ]); 
            }

             /* - - - - - -(default document)- - - - - - */
       
        $defaultDocuments = [
            [
                "document_name" => "OBTLP", 
                "document_description" => "Outcome-Based Teaching Learning Plan",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Workbook", 
                "document_description" => "Workbook",
                "file_format" => "xls"
            ],
            [
                "document_name" => "Consultation", 
                "document_description" => "Consultation",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Exams", 
                "document_description" => "Prelim-Finals",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Answer Sheet", 
                "document_description" => "Answer Sheet",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Lab manual", 
                "document_description" => "Lab manual",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Advising forms", 
                "document_description" => "Advising forms",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Grades", 
                "document_description" => "Grades",
                "file_format" => "xls"
            ]
        ];

        foreach($defaultDocuments as $default) {
            Documents::create([
                'user_id' => 1001,
                'document_name' => $default['document_name'],
                'document_description' => $default['document_description'],
                'file_format' => $default['file_format'],
                'due_date' => Carbon::createFromFormat('Y-m-d', '2025-12-21')->format('Y-m-d H:i:s'),
                'created_by' => 'admin_dean',
                'created_date' => Carbon::now()->format('Y-m-d H:i:s'),
                'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
                'updated_at' => Carbon::now()->format('Y-m-d H:i:s'),
            ]);
        }

        }
}
