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
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        /* - - - - - -(users)- - - - - - */
        $facultyMembers = [
            // FT-PERMANENT
            [
                'id' => 1001,
                'firstName' => 'Angelica',
                'lastName' => 'Aquino',
                'middleName' => 'M',
                'gender' => null,
                'email' => 'aquino@gmail.com',
                'password' => Hash::make('aquino123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1002,
                'firstName' => 'Christian',
                'lastName' => 'Bana',
                'middleName' => 'M',
                'gender' => null,
                'email' => 'bana@gmail.com',
                'password' => Hash::make('bana123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1003,
                'firstName' => 'Joseph',
                'lastName' => 'Cartagenas',
                'middleName' => 'D',
                'gender' => null,
                'email' => 'cartagenas@gmail.com',
                'password' => Hash::make('cartagenas123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1004,
                'firstName' => 'Ramiro',
                'lastName' => 'Dela Cruz',
                'middleName' => 'Z',
                'gender' => null,
                'email' => 'delacruz@gmail.com',
                'password' => Hash::make('delacruz123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1005,
                'firstName' => 'Melissa',
                'lastName' => 'Dimaculangan',
                'middleName' => 'A',
                'gender' => null,
                'email' => 'dimaculangan@gmail.com',
                'password' => Hash::make('dimaculangan123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1006,
                'firstName' => 'Luvim',
                'lastName' => 'Eusebio',
                'middleName' => 'M',
                'gender' => null,
                'email' => 'eusebio@gmail.com',
                'password' => Hash::make('eusebio123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1007,
                'firstName' => 'Fe',
                'lastName' => 'Hablanida',
                'middleName' => 'L',
                'gender' => null,
                'email' => 'hablanida@gmail.com',
                'password' => Hash::make('hablanida123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1008,
                'firstName' => 'Evangelina',
                'lastName' => 'Magaling',
                'middleName' => 'A',
                'gender' => null,
                'email' => 'magaling@gmail.com',
                'password' => Hash::make('magaling123'),
                'role' => 'admin_department_chair',
                'department' => 'computer_science',
            ],
            [
                'id' => 1009,
                'firstName' => 'Gima',
                'lastName' => 'Montecillo',
                'middleName' => 'B',
                'gender' => null,
                'email' => 'montecillo@gmail.com',
                'password' => Hash::make('montecillo123'),
                'role' => 'admin_dean',
                'department' => 'information_technology',
            ],
            [
                'id' => 1010,
                'firstName' => 'John Patrick',
                'lastName' => 'Ogalesco',
                'middleName' => 'M',
                'gender' => null,
                'email' => 'ogalesco@gmail.com',
                'password' => Hash::make('ogalesco123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1011,
                'firstName' => 'Arcelito',
                'lastName' => 'Quiatchon',
                'middleName' => 'C',
                'gender' => null,
                'email' => 'quiatchon@gmail.com',
                'password' => Hash::make('quiatchon123'),
                'role' => 'admin_department_chair',
                'department' => 'information_technology',
            ],
            [
                'id' => 1012,
                'firstName' => 'Janus Raymond',
                'lastName' => 'Tan',
                'middleName' => 'C',
                'gender' => null,
                'email' => 'tan@gmail.com',
                'password' => Hash::make('tan123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            // FT-COS
            [
                'id' => 1013,
                'firstName' => 'Marvin',
                'lastName' => 'Bicua',
                'middleName' => 'H',
                'gender' => null,
                'email' => 'bicua@gmail.com',
                'password' => Hash::make('bicua123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1014,
                'firstName' => 'Ronnel',
                'lastName' => 'Ocampo',
                'middleName' => 'C',
                'gender' => null,
                'email' => 'ocampo@gmail.com',
                'password' => Hash::make('ocampo123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1015,
                'firstName' => 'Sairine',
                'lastName' => 'Pregonero',
                'middleName' => 'C',
                'gender' => null,
                'email' => 'pregonero@gmail.com',
                'password' => Hash::make('pregonero123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1016,
                'firstName' => 'Kristel',
                'lastName' => 'Rebana',
                'middleName' => 'O',
                'gender' => null,
                'email' => 'rebana@gmail.com',
                'password' => Hash::make('rebana123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            // PART-TIME
            [
                'id' => 1017,
                'firstName' => 'Neil Tristan',
                'lastName' => 'Alcabasa',
                'middleName' => 'M',
                'gender' => null,
                'email' => 'alcabasa@gmail.com',
                'password' => Hash::make('alcabasa123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1018,
                'firstName' => 'Roselle',
                'lastName' => 'Bengco',
                'middleName' => 'R',
                'gender' => null,
                'email' => 'bengco@gmail.com',
                'password' => Hash::make('bengco123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1019,
                'firstName' => 'Mc Well',
                'lastName' => 'Bunao',
                'middleName' => 'N',
                'gender' => null,
                'email' => 'bunao@gmail.com',
                'password' => Hash::make('bunao123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1020,
                'firstName' => 'Fernan Christopher',
                'lastName' => 'Capito',
                'middleName' => 'C',
                'gender' => null,
                'email' => 'capito@gmail.com',
                'password' => Hash::make('capito123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1021,
                'firstName' => 'Renzo',
                'lastName' => 'Evangelista',
                'middleName' => 'F',
                'gender' => null,
                'email' => 'evangelista@gmail.com',
                'password' => Hash::make('evangelista123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1022,
                'firstName' => 'Luigi Kim',
                'lastName' => 'Flora',
                'middleName' => 'L',
                'gender' => null,
                'email' => 'flora@gmail.com',
                'password' => Hash::make('flora123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1023,
                'firstName' => 'Kier',
                'lastName' => 'Panollera',
                'middleName' => 'V',
                'gender' => null,
                'email' => 'panollera@gmail.com',
                'password' => Hash::make('panollera123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1024,
                'firstName' => 'MC Autine Philip',
                'lastName' => 'Redondo',
                'middleName' => 'M',
                'gender' => null,
                'email' => 'redondo@gmail.com',
                'password' => Hash::make('redondo123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1025,
                'firstName' => 'Bren',
                'lastName' => 'Salamat',
                'middleName' => 'C',
                'gender' => null,
                'email' => 'salamat@gmail.com',
                'password' => Hash::make('salamat123'),
                'role' => 'faculty_member',
                'department' => 'information_technology',
            ],
            [
                'id' => 1026,
                'firstName' => 'Daniel',
                'lastName' => 'Torres',
                'middleName' => 'G',
                'gender' => null,
                'email' => 'torres@gmail.com',
                'password' => Hash::make('torres123'),
                'role' => 'faculty_member',
                'department' => 'computer_science',
            ],
            [
                'id' => 1027,
                'firstName' => 'Gia Mae',
                'lastName' => 'Gaviola',
                'middleName' => 'L',
                'gender' => null,
                'email' => 'gaviola@gmail.com',
                'password' => Hash::make('gaviola123'),
                'role' => 'admin_secretary',
                'department' => null,
            ],
        ];

        // Insert the faculty members into the database
        DB::table('users')->insert($facultyMembers);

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
                "document_name" => "Work Declaration",
                "document_description" => "Work Declaration",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "IPCR",
                "document_description" => "Individual Performance Commitment and Review",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "TOS",
                "document_description" => "Transcript of Sales",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Exam Paper",
                "document_description" => "Exam",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Academic Consultation",
                "document_description" => "Consultation",
                "file_format" => "pdf"
            ],
            [
                "document_name" => "Clearance/Portfolio",
                "document_description" => "Clearance/Portfolio",
                "file_format" => "pdf"
            ],
        ];

        foreach ($defaultDocuments as $default) {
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
            ['course_code' => 'MATH101', 'course_description' => 'Mathematics in the Modern World', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'PSY101', 'course_description' => 'Understanding the Self', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'READ101', 'course_description' => 'Science and Development of Reading', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'CCS101', 'course_description' => 'Introduction to Computing', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'CCS102', 'course_description' => 'Computer Programming 1', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'PHD101', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'NSTP1', 'course_description' => 'National Service Training Program 1', 'year_level' => 1, 'semester' => 'first_semester'],
            ['course_code' => 'PED101', 'course_description' => 'Physical Activities Toward Health and Fitness 1', 'year_level' => 1, 'semester' => 'first_semester'],

            // First Year - Second Semester
            ['course_code' => 'CCS103', 'course_description' => 'Computer Programming 2', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'CCS114', 'course_description' => 'Web Technologies', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'GAD101', 'course_description' => 'Gender and Development', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'HIS101', 'course_description' => 'Readings in Philippine History', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'HMN101', 'course_description' => 'Art Appreciation', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'COM101', 'course_description' => 'Purposive Communication', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'PHD102', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'NSTP2', 'course_description' => 'National Service Training Program 2', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'PED102', 'course_description' => 'Physical Activities Toward Health and Fitness 2', 'year_level' => 1, 'semester' => 'second_semester'],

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
            ['course_code' => 'HMN101', 'course_description' => 'Art Appreciation', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'CCS114', 'course_description' => 'Web Technologies', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'CCS103', 'course_description' => 'Computer Programming 2', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'CCS105', 'course_description' => 'Human-Computer Interaction 1', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'PHD102', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'NSTP2', 'course_description' => 'National Service Training Program 2', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'PED102', 'course_description' => 'Physical Activities Toward Health and Fitness 2', 'year_level' => 1, 'semester' => 'second_semester'],
            ['course_code' => 'COM101', 'course_description' => 'Purposive Communication', 'year_level' => 1, 'semester' => 'second_semester'],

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

        foreach ($IT as $IT_courses) {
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

        foreach ($CS as $CS_courses) {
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

        // $default_documents_template = [
        //     [
        //         'template_code'=>'PNC AA-FO-15', 
        //         'template_description'=>'Table of Specifications (TOS)',
        //         'template_path'=>'document_template/',
        //     ],
        // ];
    }
}
