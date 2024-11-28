<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Privileges;
use App\Models\Courses;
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
            'department' => null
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
            'department' => null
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
        
            /* - - - - - -(default courses per IT/CS department)- - - - - - */

            $IT = [
                // First Year - First Semester
                ['course_code' => 'CCS101', 'course_description' => 'Mathematics in the Modern World', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'CCS102', 'course_description' => 'Understanding the Self', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'MATH101', 'course_description' => 'Science and Development of Reading', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'PSY101', 'course_description' => 'Introduction to Computing', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'READ101', 'course_description' => 'Computer Programming 1', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'PHD101', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'NSTP1', 'course_description' => 'National Service Training Program 1', 'year_level' => 1, 'semester' => 'first_semester'],
                ['course_code' => 'PED101', 'course_description' => 'Physical Activities Toward Health and Fitness', 'year_level' => 1, 'semester' => 'first_semester'],
        
                // First Year - Second Semester
                ['course_code' => 'CCS103', 'course_description' => 'Computer Programming 2', 'year_level' => 1, 'semester' => 'second_semester'],
                ['course_code' => 'CCS114', 'course_description' => 'Web Technologies', 'year_level' => 1 , 'semester' => 'second_semester'],
                ['course_code' => 'GAD101', 'course_description' => 'Gender and Development', 'year_level' => 1, 'semester' => 'second_semester'],
                ['course_code' => 'HIS101', 'course_description' => 'Readings in Philippine History', 'year_level' => 1, 'semester' => 'second_semester'],
                ['course_code' => 'HMN101', 'course_description' => 'Art Appreciation', 'year_level' => 1, 'semester' => 'second_semester'],
                ['course_code' => 'COM101', 'course_description' => 'Purposive Communication', 'year_level' => 1 , 'semester' => 'second_semester'],
                ['course_code' => 'PHD102', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1 , 'semester' => 'second_semester'],
                ['course_code' => 'NSTP2', 'course_description' => 'National Service Training Program 2', 'year_level' => 1 , 'semester' => 'second_semester'],
                ['course_code' => 'PED102', 'course_description' => 'Physical Activities Toward Health and Fitness 2', 'year_level' => 1 , 'semester' => 'second_semester'],
    
                // Second Year - First Semester
                ['course_code' => 'CCS105', 'course_description' => 'Human Computer Interaction 1', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'CCS107', 'course_description' => 'Data Structures and Algorithms', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'STS101', 'course_description' => 'Science, Technology and Society', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'SOC101', 'course_description' => 'The Contemporary World', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'RIZ101', 'course_description' => 'Life and Works of Rizal', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'ENT101', 'course_description' => 'The Entrepreneurial Mind', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'ETH101', 'course_description' => 'Ethics', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'IT', 'course_description' => 'IT Elective 1', 'year_level' => 2, 'semester' => 'first_semester'],
                ['course_code' => 'PED103', 'course_description' => 'Physical Activities Toward Health and Fitness 3', 'year_level' => 2, 'semester' => 'first_semester'],
    
                // Second Year - Second Semester
                ['course_code' => 'CCS104', 'course_description' => 'Discrete Structures', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'CCS106', 'course_description' => 'Social and Professional Issues', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'CCS108', 'course_description' => 'Object-Oriented Programming', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'CCS110', 'course_description' => 'Information Management 1', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'ITP102', 'course_description' => 'Integrative Programming & Technologies', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'ITP106', 'course_description' => 'Human Computer Interaction 2', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'IT', 'course_description' => 'IT Elective 2', 'year_level' => 2, 'semester' => 'second_semester'],
                ['course_code' => 'PED104', 'course_description' => 'Physical Activities Toward Health and Fitness 4', 'year_level' => 2, 'semester' => 'second_semester'],

                // Third Year - First Semester
                ['course_code' => 'CCS109', 'course_description' => 'System Analysis and Design', 'year_level' => 3, 'semester' => 'first_semester'],
                ['course_code' => 'CCS111', 'course_description' => 'Networking and Communication 1', 'year_level' => 3, 'semester' => 'first_semester'],
                ['course_code' => 'ITP103', 'course_description' => 'System Integration and Architecture', 'year_level' => 3, 'semester' => 'first_semester'],
                ['course_code' => 'ITP104', 'course_description' => 'Information Management 2', 'year_level' => 3, 'semester' => 'first_semester'],
                ['course_code' => 'ITP107', 'course_description' => 'Mobile Application Development', 'year_level' => 3, 'semester' => 'first_semester'],
                ['course_code' => 'IT', 'course_description' => 'IT Elective 3', 'year_level' => 3, 'semester' => 'first_semester'],
    
                // Third Year - Second Semester
                ['course_code' => 'CCS113', 'course_description' => 'Information Assurance and Security', 'year_level' => 3, 'semester' => 'second_semester'],
                ['course_code' => 'ITP108', 'course_description' => 'Capstone Project 1', 'year_level' => 3, 'semester' => 'second_semester'],
                ['course_code' => 'ITP109', 'course_description' => 'Platform Technologies', 'year_level' => 3, 'semester' => 'second_semester'],
                ['course_code' => 'IT', 'course_description' => 'IT Elective 4', 'year_level' => 3, 'semester' => 'second_semester'],
                ['course_code' => 'TEC101', 'course_description' => 'Technopreneurship', 'year_level' => 3, 'semester' => 'second_semester'],
                ['course_code' => 'ENV101', 'course_description' => 'Environmental Science', 'year_level' => 3, 'semester' => 'second_semester'],
    
                // Fourth Year - First Semester
                ['course_code' => 'ITP111', 'course_description' => 'System Administration and Maintenance', 'year_level' => 4, 'semester' => 'first_semester'],
                ['course_code' => 'ITP112', 'course_description' => 'Capstone Project 2', 'year_level' => 4, 'semester' => 'first_semester'],        
    
                // Fourth Year - Second Semester
                ['course_code' => 'ITP113', 'course_description' => 'IT Practicum (500 hours)', 'year_level' => 4, 'semester' => 'second_semester'],
     
            ];

                $CS = [
                    // First Year - First Semester
                    ['course_code' => 'MAT101', 'course_description' => 'Mathematics in the Modern World', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'PSY100', 'course_description' => 'Understanding the Self', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'READ100', 'course_description' => 'Science and Development of Reading', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'CCS101', 'course_description' => 'Introduction to Computing', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'CCS102', 'course_description' => 'Computer Programming 1', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'PHD101', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'NSTP1', 'course_description' => 'National Service Training Program 1', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'PED101', 'course_description' => 'Physical Activities Toward Health and Fitness', 'year_level' => 1, 'semester' => 'first_semester'],
                    ['course_code' => 'GAD101', 'course_description' => 'Gender and Development', 'year_level' => 1, 'semester' => 'first_semester'],

                    // First Year - Second Semester
                    ['course_code' => 'HIS101', 'course_description' => 'Readings in Philippine History', 'year_level' => 1, 'semester' => 'second_semester'],
                    ['course_code' => 'HMN101', 'course_description' => 'Art Appreciation', 'year_level' => 1 , 'semester' => 'second_semester'],
                    ['course_code' => 'CCS114', 'course_description' => 'Web Technologies', 'year_level' => 1, 'semester' => 'second_semester'],
                    ['course_code' => 'CCS103', 'course_description' => 'Computer Programming 2', 'year_level' => 1, 'semester' => 'second_semester'],
                    ['course_code' => 'CCS105', 'course_description' => 'Human-Computer Interaction 1', 'year_level' => 1, 'semester' => 'second_semester'],
                    ['course_code' => 'PHD102', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1 , 'semester' => 'second_semester'],
                    ['course_code' => 'NSTP2', 'course_description' => 'National Service Training Program 2', 'year_level' => 1 , 'semester' => 'second_semester'],
                    ['course_code' => 'PED102', 'course_description' => 'Physical Activities Toward Health and Fitness 2', 'year_level' => 1 , 'semester' => 'second_semester'],
                    ['course_code' => 'COM101', 'course_description' => 'Purposive Communication', 'year_level' => 1 , 'semester' => 'second_semester'],
        
                    // Second Year - First Semester
                    ['course_code' => 'CCS104', 'course_description' => 'Discrete Structures 1', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'STS101', 'course_description' => 'Science, Technology and Society', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'SOC101', 'course_description' => 'The Contemporary World', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'ENT101', 'course_description' => 'The Entrepreneurial Mind', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'ETH101', 'course_description' => 'Ethics', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'CCS107', 'course_description' => 'Data Structures and Algorithms', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'CSP101', 'course_description' => 'Differential Calculus with Analytical Geometry', 'year_level' => 2, 'semester' => 'first_semester'],
                    ['course_code' => 'PED103', 'course_description' => 'Physical Activities Toward Health and Fitness 3', 'year_level' => 2, 'semester' => 'first_semester'],
        
                    // Second Year - Second Semester
                    ['course_code' => 'CSP102', 'course_description' => 'Discrete Structures 2', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'CCS108', 'course_description' => 'Object-Oriented Programming', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'CNT101', 'course_description' => 'Number Theory', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'CCS110', 'course_description' => 'Information Management 1', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'CSP104', 'course_description' => 'Integral Calculus with Differential Equation', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'RIZ101', 'course_description' => 'Life and Works of Rizal', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'PED104', 'course_description' => 'Physical Activities Toward Health and Fitness 4', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'CSP107', 'course_description' => 'Computer Organization and Assembly Language Programming', 'year_level' => 2, 'semester' => 'second_semester'],
                    ['course_code' => 'CCS113', 'course_description' => 'Information Assurance', 'year_level' => 2, 'semester' => 'second_semester'],

                    // Third Year - First Semester
                    ['course_code' => 'CCS109', 'course_description' => 'System Analysis and Design', 'year_level' => 3, 'semester' => 'first_semester'],
                    ['course_code' => 'CCS112', 'course_description' => 'Applications Development and Emerging Technologies', 'year_level' => 3, 'semester' => 'first_semester'],
                    ['course_code' => 'CSP108', 'course_description' => 'Programming Languages', 'year_level' => 3, 'semester' => 'first_semester'],
                    ['course_code' => 'CCS106', 'course_description' => 'Social Issues and Professional Practice', 'year_level' => 3, 'semester' => 'first_semester'],
                    ['course_code' => 'CS', 'course_description' => '*CS Elective 1', 'year_level' => 3, 'semester' => 'first_semester'],
                    ['course_code' => 'ENV101', 'course_description' => 'Environmental Science', 'year_level' => 3, 'semester' => 'first_semester'],
                    ['course_code' => 'CSP105', 'course_description' => 'Algorithms and Complexity', 'year_level' => 3, 'semester' => 'first_semester'],
        
                    // Third Year - Second Semester
                    ['course_code' => 'CSP109', 'course_description' => 'Software Engineering 1', 'year_level' => 3, 'semester' => 'second_semester'],
                    ['course_code' => 'CSP111', 'course_description' => 'Thesis 1', 'year_level' => 3, 'semester' => 'second_semester'],
                    ['course_code' => 'TEC101', 'course_description' => 'Technopreneurship', 'year_level' => 3, 'semester' => 'second_semester'],
                    ['course_code' => 'CSP106', 'course_description' => 'Automata Theory and Formal Languages', 'year_level' => 3, 'semester' => 'second_semester'],
                    ['course_code' => 'CSP112', 'course_description' => 'Operating Systems', 'year_level' => 3, 'semester' => 'second_semester'],
        
                    // Fourth Year - First Semester
                    ['course_code' => 'CSP110', 'course_description' => 'Numerical Analysis', 'year_level' => 4, 'semester' => 'first_semester'],
                    ['course_code' => 'CSP113', 'course_description' => 'Software Engineering 2', 'year_level' => 4, 'semester' => 'first_semester'],
                    ['course_code' => 'CSP114', 'course_description' => 'Thesis 2', 'year_level' => 4, 'semester' => 'first_semester'],
                    ['course_code' => 'CCS111', 'course_description' => 'Networking and Communication', 'year_level' => 4, 'semester' => 'first_semester'],
                    ['course_code' => 'CSPS101', 'course_description' => 'Probability and Statistics', 'year_level' => 4, 'semester' => 'first_semester'],
        
                    // Fourth Year - Second Semester
                    ['course_code' => 'CSP115', 'course_description' => 'CS Practicum (200 hours)', 'year_level' => 4, 'semester' => 'second_semester'],
        
                ];

                foreach($IT as $IT_courses){
                   Courses::create([
                    "user_id" => 1001,
                    "course_code" => $IT_courses['course_code'],
                    "course_description" => $IT_courses['course_description'],
                    "year_level" =>  $IT_courses['year_level'],
                    "semester" => $IT_courses['semester'],
                    "department" => "information_technology",
                    
                    "created_by" => 'admin_dean',
                    "created_date" => Carbon::now()->format('Y-m-d H:i:s'),
                    "created_at" => Carbon::now()->format('Y-m-d H:i:s'),
                    "updated_at" => Carbon::now()->format('Y-m-d H:i:s'),
                   ]);
                }

                foreach($CS as $CS_courses){
                    Courses::create([
                     "user_id" => 1001,
                     "course_code" => $CS_courses['course_code'],
                     "course_description" => $CS_courses['course_description'],
                     "year_level" =>  $CS_courses['year_level'],
                     "semester" => $CS_courses['semester'],
                     "department" => "computer_science",

                     "created_by" => 'Administrator',
                     "created_date" => Carbon::now()->format('Y-m-d H:i:s'),
                     "created_at" => Carbon::now()->format('Y-m-d H:i:s'),
                     "updated_at" => Carbon::now()->format('Y-m-d H:i:s'),
                    ]);
                 }
        }
}
