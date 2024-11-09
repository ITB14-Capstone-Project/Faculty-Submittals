<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Privileges;
use App\Models\SystemData;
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
        /* - - - - - -(user)- - - - - - */

        // User::factory()->create([
        //     'id' => 1001,
        //     'attached_image' => null,
        //     'firstName' => 'lander',
        //     'lastName' => 'pelagio',
        //     'middlename' => 'bueno',
        //     'gender' => 'male',
        //     'email' => 'lander@gmail.com',
        //     'password' => Hash::make('lander123'),
        //     'role' => 'admin_dean',
        // ]);

        // User::factory()->create([
        //     'id' => 1002,
        //     'attached_image' => null,
        //     'firstName' => 'alastair',
        //     'lastName' => 'ferrer',
        //     'middlename' => 'olivo',
        //     'gender' => 'male',
        //     'email' => 'ferreralastair@gmail.com',
        //     'password' => Hash::make('123123'),
        //     'role' => 'faculty_member',
        // ]);

        // User::factory()->create([
        //     'id' => 1003,
        //     'attached_image' => null,
        //     'firstName' => 'kathleen',
        //     'lastName' => 'equial',
        //     'middlename' => '',
        //     'gender' => 'female',
        //     'email' => 'equialkathleen@gmail.com',
        //     'password' => Hash::make('123123'),
        //     'role' => 'admin_department_chair',
        // ]);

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



        // Define an array of dummy user data
        // $users = [
        //     [
        //         'role' => 'admin_dean',
        //         'firstname' => 'lander',
        //         'lastname' => 'pelagio',
        //         'middlename' => 'buelo',
        //         'gender' => 'male',
        //         'email' => 'lander@gmail.com',
        //         'password' => bcrypt('lander123'), // Hash the password
        //         'token' => null,
        //         'profile_image_path' => null,
        //         'assignedDocument' => null,
        //         'documentDescription' => null,
        //         'fileFormat' => null,
        //         'filename' => null,
        //         'file_path' => null,
        //         'assignedBy' => 'dean',
        //         'assignedDate' => '2024-09-24',
        //         'dueDate' => null,
        //         'status' => 'pending',
        //         'flag' => 'new',
        //         'privilege' => 'none',
        //     ],
        //     [
        //         'role' => 'admin_department_chair',
        //         'firstname' => 'Anna',
        //         'lastname' => 'Smith',
        //         'middlename' => 'C.',
        //         'gender' => 'female',
        //         'email' => 'anna@gmail.com',
        //         'password' => bcrypt('anna123'),
        //         'token' => null,
        //         'profile_image_path' => null,
        //         'assignedDocument' => null,
        //         'documentDescription' => null,
        //         'fileFormat' => null,
        //         'filename' => null,
        //         'file_path' => null,
        //         'assignedBy' => 'dean',
        //         'assignedDate' => '2024-09-24',
        //         'dueDate' => null,
        //         'status' => 'pending',
        //         'flag' => 'new',
        //         'privilege' => 'none',
        //     ],
        //     [
        //         'role' => 'admin_secretary',
        //         'firstname' => 'John',
        //         'lastname' => 'Doe',
        //         'middlename' => 'A.',
        //         'gender' => 'male',
        //         'email' => 'john@gmail.com',
        //         'password' => bcrypt('john123'),
        //         'token' => null,
        //         'profile_image_path' => null,
        //         'assignedDocument' => null,
        //         'documentDescription' => null,
        //         'fileFormat' => null,
        //         'filename' => null,
        //         'file_path' => null,
        //         'assignedBy' => 'dean',
        //         'assignedDate' => '2024-09-24',
        //         'dueDate' => null,
        //         'status' => 'pending',
        //         'flag' => 'new',
        //         'privilege' => 'none',
        //     ],
        //     [
        //         'role' => 'faculty_member',
        //         'firstname' => 'Emily',
        //         'lastname' => 'Johnson',
        //         'middlename' => null,
        //         'gender' => 'female',
        //         'email' => 'emily@gmail.com',
        //         'password' => bcrypt('emily123'),
        //         'token' => null,
        //         'profile_image_path' => null,
        //         'assignedDocument' => null,
        //         'documentDescription' => null,
        //         'fileFormat' => null,
        //         'filename' => null,
        //         'file_path' => null,
        //         'assignedBy' => 'dean',
        //         'assignedDate' => '2024-09-24',
        //         'dueDate' => null,
        //         'status' => 'pending',
        //         'flag' => 'new',
        //         'privilege' => 'none',
        //     ],
        // ];

        // // Loop through the user data and create entries
        // foreach ($users as $user) {
        //     SystemData::create($user);
        // }

        // // Array of users to be created
        // $users = [
        //     [
        //         'firstName' => 'lander',
        //         'lastName' => 'pelagio',
        //         'email' => 'lander@gmail.com',
        //         'password' => '123123',
        //         'role' => 'admin_department_chair'
        //     ],
        //     [
        //         'firstName' => 'alatair',
        //         'lastName' => 'ferrer',
        //         'email' => 'alastair@gmail.com',
        //         'password' => '123123',
        //         'role' => 'admin_dean'
        //     ],
        //     [
        //         'firstName' => 'kathleen',
        //         'lastName' => 'equial',
        //         'email' => 'kathleen@gmail.com',
        //         'password' => '123123',
        //         'role' => 'admin_secretary'
        //     ],
        //     [
        //         'firstName' => 'xyrus',
        //         'lastName' => 'abucal',
        //         'email' => 'xyrus@gmail.com',
        //         'password' => '123123',
        //         'role' => 'faculty_member'
        //     ]
        // ];

        // // Loop to create users
        // foreach ($users as $user) {
        //     User::factory()->create([
        //         'firstName' => $user['firstName'],
        //         'lastName' => $user['lastName'],
        //         'email' => $user['email'],
        //         'password' => Hash::make($user['password']),
        //         'role' => $user['role']
        //     ]);
        // }

        // // Array of teacher loads to be created
        // $teacherLoads = [
        //     [
        //         'documentLoad' => 'OBTLP',
        //         'documentDescription' => 'Outcome Based Teaching Plan',
        //         'fileFormat' => 'pdf',
        //         'requiredFileName' => 'OBTLP-SURNAME-FIRSTNAME',
        //         'dueDate' => '2024-09-10',
        //         'createdBy' => 'dean'
        //     ],
        //     [
        //         'documentLoad' => 'Learning Materials',
        //         'documentDescription' => 'WEEK1-17-LEARNING-MATERIALS',
        //         'fileFormat' => 'pdf',
        //         'requiredFileName' => 'LEARNING-MAT-SURNAME-FIRSTNAME',
        //         'dueDate' => '2024-09-10',
        //         'createdBy' => 'dean'
        //     ],
        //     [
        //         'documentLoad' => 'Quizzes',
        //         'documentDescription' => 'SEMESTRAL-QUIZZES',
        //         'fileFormat' => 'pdf',
        //         'requiredFileName' => 'QUIZZES-SURNAME-FIRSTNAME',
        //         'dueDate' => '2024-09-10',
        //         'createdBy' => 'dean'
        //     ],
        //     [
        //         'documentLoad' => 'Examination',
        //         'documentDescription' => 'SCHOOL-YEAR-EXAMINATION',
        //         'fileFormat' => 'pdf',
        //         'requiredFileName' => 'EXAMINATION-SURNAME-FIRSTNAME',
        //         'dueDate' => '2024-09-10',
        //         'createdBy' => 'dean'
        //     ]
        // ];

        // // Loop to create teacher loads
        // foreach ($teacherLoads as $load) {
        //     TeacherLoads::factory()->create([
        //         'documentLoad' => $load['documentLoad'],
        //         'documentDescription' => $load['documentDescription'],
        //         'fileFormat' => $load['fileFormat'],
        //         'requiredFileName' => $load['requiredFileName'],
        //         'dueDate' => $load['dueDate'],
        //         'createdBy' => $load['createdBy'],
        //     ]);
        // }
    }
}
