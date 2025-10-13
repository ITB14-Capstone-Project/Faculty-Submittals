<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Privileges;
use App\Models\Courses;
use App\Models\Documents;
use App\Models\Mastery;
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
                'firstname' => 'Angelica',
                'lastname' => 'Aquino',
                'middlename' => 'M',
                'gender' => null,
                'email' => 'aquino@gmail.com',
                'password' => encrypt('aquino123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1002,
                'firstname' => 'Christian',
                'lastname' => 'Bana',
                'middlename' => 'M',
                'gender' => null,
                'email' => 'bana@gmail.com',
                'password' => encrypt('bana123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1003,
                'firstname' => 'Joseph',
                'lastname' => 'Cartagenas',
                'middlename' => 'D',
                'gender' => null,
                'email' => 'cartagenas@gmail.com',
                'password' => encrypt('cartagenas123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1004,
                'firstname' => 'Ramiro',
                'lastname' => 'Dela Cruz',
                'middlename' => 'Z',
                'gender' => null,
                'email' => 'delacruz@gmail.com',
                'password' => encrypt('delacruz123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1005,
                'firstname' => 'Melissa',
                'lastname' => 'Dimaculangan',
                'middlename' => 'A',
                'gender' => null,
                'email' => 'dimaculangan@gmail.com',
                'password' => encrypt('dimaculangan123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1006,
                'firstname' => 'Luvim',
                'lastname' => 'Eusebio',
                'middlename' => 'M',
                'gender' => null,
                'email' => 'eusebio@gmail.com',
                'password' => encrypt('eusebio123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1007,
                'firstname' => 'Fe',
                'lastname' => 'Hablanida',
                'middlename' => 'L',
                'gender' => null,
                'email' => 'hablanida@gmail.com',
                'password' => encrypt('hablanida123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1008,
                'firstname' => 'Evangelina',
                'lastname' => 'Magaling',
                'middlename' => 'A',
                'gender' => null,
                'email' => 'magaling@gmail.com',
                'password' => encrypt('magaling123'),
                'role' => 'admin_department_chair',
                'program' => 'computer_science',
            ],
            [
                'id' => 1009,
                'firstname' => 'Gima',
                'lastname' => 'Montecillo',
                'middlename' => 'B',
                'gender' => null,
                'email' => 'montecillo@gmail.com',
                'password' => encrypt('montecillo123'),
                'role' => 'admin_dean',
                'program' => 'information_technology',
            ],
            [
                'id' => 1010,
                'firstname' => 'John Patrick',
                'lastname' => 'Ogalesco',
                'middlename' => 'M',
                'gender' => null,
                'email' => 'ogalesco@gmail.com',
                'password' => encrypt('ogalesco123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1011,
                'firstname' => 'Arcelito',
                'lastname' => 'Quiatchon',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'quiatchon@gmail.com',
                'password' => encrypt('quiatchon123'),
                'role' => 'admin_department_chair',
                'program' => 'information_technology',
            ],
            [
                'id' => 1012,
                'firstname' => 'Janus Raymond',
                'lastname' => 'Tan',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'tan@gmail.com',
                'password' => encrypt('tan123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            // FT-COS
            [
                'id' => 1013,
                'firstname' => 'Marvin',
                'lastname' => 'Bicua',
                'middlename' => 'H',
                'gender' => null,
                'email' => 'bicua@gmail.com',
                'password' => encrypt('bicua123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1014,
                'firstname' => 'Ronnel',
                'lastname' => 'Ocampo',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'ocampo@gmail.com',
                'password' => encrypt('ocampo123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1015,
                'firstname' => 'Sairine',
                'lastname' => 'Pregonero',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'pregonero@gmail.com',
                'password' => encrypt('pregonero123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1016,
                'firstname' => 'Kristel',
                'lastname' => 'Rebana',
                'middlename' => 'O',
                'gender' => null,
                'email' => 'rebana@gmail.com',
                'password' => encrypt('rebana123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            // PART-TIME
            [
                'id' => 1017,
                'firstname' => 'Neil Tristan',
                'lastname' => 'Alcabasa',
                'middlename' => 'M',
                'gender' => null,
                'email' => 'alcabasa@gmail.com',
                'password' => encrypt('alcabasa123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1018,
                'firstname' => 'Roselle',
                'lastname' => 'Bengco',
                'middlename' => 'R',
                'gender' => null,
                'email' => 'bengco@gmail.com',
                'password' => encrypt('bengco123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1019,
                'firstname' => 'Mc Well',
                'lastname' => 'Bunao',
                'middlename' => 'N',
                'gender' => null,
                'email' => 'bunao@gmail.com',
                'password' => encrypt('bunao123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1020,
                'firstname' => 'Fernan Christopher',
                'lastname' => 'Capito',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'capito@gmail.com',
                'password' => encrypt('capito123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1021,
                'firstname' => 'Renzo',
                'lastname' => 'Evangelista',
                'middlename' => 'F',
                'gender' => null,
                'email' => 'evangelista@gmail.com',
                'password' => encrypt('evangelista123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1022,
                'firstname' => 'Luigi Kim',
                'lastname' => 'Flora',
                'middlename' => 'L',
                'gender' => null,
                'email' => 'flora@gmail.com',
                'password' => encrypt('flora123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1023,
                'firstname' => 'Kier',
                'lastname' => 'Panollera',
                'middlename' => 'V',
                'gender' => null,
                'email' => 'panollera@gmail.com',
                'password' => encrypt('panollera123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1024,
                'firstname' => 'MC Autine Philip',
                'lastname' => 'Redondo',
                'middlename' => 'M',
                'gender' => null,
                'email' => 'redondo@gmail.com',
                'password' => encrypt('redondo123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1025,
                'firstname' => 'Bren',
                'lastname' => 'Salamat',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'salamat@gmail.com',
                'password' => encrypt('salamat123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],
            [
                'id' => 1026,
                'firstname' => 'Daniel',
                'lastname' => 'Torres',
                'middlename' => 'G',
                'gender' => null,
                'email' => 'torres@gmail.com',
                'password' => encrypt('torres123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            [
                'id' => 1027,
                'firstname' => 'Gia Mae',
                'lastname' => 'Gaviola',
                'middlename' => 'L',
                'gender' => null,
                'email' => 'gaviola@gmail.com',
                'password' => encrypt('gaviola123'),
                'role' => 'admin_secretary',
                'program' => null,
            ],

            [
                'id' => 1028,
                'firstname' => 'Arcelito',
                'lastname' => 'Quiatchon',
                'middlename' => 'C',
                'gender' => null,
                'email' => 'quiatchon11@gmail.com',
                'password' => encrypt('quiatchon123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
            ],

            [
                'id' => 1029,
                'firstname' => 'Evangelina',
                'lastname' => 'Magaling',
                'middlename' => 'A',
                'gender' => null,
                'email' => 'magaling08@gmail.com',
                'password' => encrypt('magaling123'),
                'role' => 'faculty_member',
                'program' => 'computer_science',
            ],
            
            [
                'id' => 1030,
                'firstname' => 'Gima',
                'lastname' => 'Montecillo',
                'middlename' => 'B',
                'gender' => null,
                'email' => 'montecillo09@gmail.com',
                'password' => encrypt('montecillo123'),
                'role' => 'faculty_member',
                'program' => 'information_technology',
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
            'manageUnits',
            'manageMastery',
            'generateReports',
        ];

        $adminSecretaryPrivileges = [
            'viewDashboard',
            'manageAcademicTracker',
            'manageSubmittedRequirements',
            'manageUsers',
            'manageUnits',
            'manageMastery',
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

     

    // Default mastery courses
    $defaultMastery = [
    'Business Process and software development courses' => [
        ['course' => 'CCS101', 'course_description' => 'Introduction to Computing'],
        ['course' => 'CCS105', 'course_description' => 'Human Computer Interaction 1'],
        ['course' => 'CCS106', 'course_description' => 'Social and Professional Issues'],
        ['course' => 'CCS109', 'course_description' => 'System Analysis and Design'],
        ['course' => 'CCS110', 'course_description' => 'Information and Management 1'],
        ['course' => 'CCS112', 'course_description' => 'Application and Development and Emerging Technologies'],
        ['course' => 'CS104', 'course_description' => 'Database Management System'],
        ['course' => 'CS120', 'course_description' => 'Seminars'],
        ['course' => 'IT101', 'course_description' => 'E-Commerce'],
        ['course' => 'IT102', 'course_description' => 'Database Administration'],
        ['course' => 'ITE13', 'course_description' => 'Object-Oriented Analysis and Design using UML'],
        ['course' => 'IT500', 'course_description' => 'On-the-Job Training'],
        ['course' => 'Free Elective 1', 'course_description' => 'Knowledge Management'],
        ['course' => 'Free Elective 2', 'course_description' => 'Technopreneurship']
    ],
    'Core Computing Studies and Research' => [
        ['course' => 'CCS101', 'course_description' => 'Computer Programming 1'],
        ['course' => 'CCS102', 'course_description' => 'Computer Programming 2'],
        ['course' => 'CCS104', 'course_description' => 'Discrete Structures'],
        ['course' => 'CCS105', 'course_description' => 'Data Structures and Algorithms'],
        ['course' => 'CCS108', 'course_description' => 'Object-Oriented Programming'],
        ['course' => 'CS116', 'course_description' => 'Thesis 1'],
        ['course' => 'CS117', 'course_description' => 'Thesis 2'],
        ['course' => 'CS118', 'course_description' => 'Computing Graphics Programming'],
        ['course' => 'CS119', 'course_description' => 'Artificial Intelligence'],
        ['course' => 'Free Elective 3', 'course_description' => 'Data Mining'],
        ['course' => 'Free Elective 4', 'course_description' => 'Human Computer Interaction']
    ],
    'Computer Architecture, Networks and Communication' => [
        ['course' => 'CCS111', 'course_description' => 'Networking and Communication'],
        ['course' => 'CCS113', 'course_description' => 'Information Assurance and Security'],
        ['course' => 'CS108', 'course_description' => 'Logic Design and Switching'],
        ['course' => 'CS112', 'course_description' => 'Principles of Operating System'],
        ['course' => 'IT103', 'course_description' => 'Information System Security'],
        ['course' => 'IT105', 'course_description' => 'Parallel Processing']
    ],
    'Multimedia, Mobile and Web Development' => [
        ['course' => 'CS109', 'course_description' => 'Web Development'],
        ['course' => 'CS121', 'course_description' => 'Animation'],
        ['course' => 'ITE14', 'course_description' => 'Mobile Application Development']
    ]
];

// user_ids for each mastery
$user_ids = [
    'Business Process and software development courses' => [1005, 1029, 1010],
    'Core Computing Studies and Research' => [1005, 1029, 1012],
    'Computer Architecture, Networks and Communication' => [1003, 1004],
    'Multimedia, Mobile and Web Development' => [1012, 1004]
];

// Loop through each mastery and its corresponding courses
foreach ($defaultMastery as $mastery => $courses) {
    // Get the corresponding user_ids for the mastery
    $users = $user_ids[$mastery];

    // Loop through all user_ids for the given mastery
    foreach ($users as $user_id) {
        // Loop through each course for the current mastery
        foreach ($courses as $course) {
            // Insert the course for the current user_id
            Mastery::create([
                'user_id' => $user_id,
                'mastery' => $mastery,
                'course_code' => $course['course'],
                'course_description' => $course['course_description']
            ]);
        }
    }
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
                'created_by' => 'Administrator',
                'created_date' => Carbon::now()->format('Y-m-d H:i:s'),
                'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
                'updated_at' => Carbon::now()->format('Y-m-d H:i:s'),
            ]);
        }

        /* - - - - - -(default courses per IT/CS program)- - - - - - */

        $IT = [
            // First Year - First Semester
            ['course_code' => 'MATH101', 'course_description' => 'Mathematics in the Modern World', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PSY101', 'course_description' => 'Understanding the Self', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'READ101', 'course_description' => 'Science and Development of Reading', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS101', 'course_description' => 'Introduction to Computing', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS102', 'course_description' => 'Computer Programming 1', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'PHD101', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'first_semester' , 'units_lecture' => 1 ,'units_laboratory' => 0],
            ['course_code' => 'NSTP1', 'course_description' => 'National Service Training Program 1', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PED101', 'course_description' => 'Physical Activities Toward Health and Fitness 1', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],

            // First Year - Second Semester
            ['course_code' => 'CCS103', 'course_description' => 'Computer Programming 2', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS114', 'course_description' => 'Web Technologies', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'GAD101', 'course_description' => 'Gender and Development', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'HIS101', 'course_description' => 'Readings in Philippine History', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'HMN101', 'course_description' => 'Art Appreciation', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'COM101', 'course_description' => 'Purposive Communication', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PHD102', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 1 ,'units_laboratory' => 0],
            ['course_code' => 'NSTP2', 'course_description' => 'National Service Training Program 2', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PED102', 'course_description' => 'Physical Activities Toward Health and Fitness 2', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],

            // Second Year - First Semester
            ['course_code' => 'CCS105', 'course_description' => 'Human Computer Interaction 1', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS107', 'course_description' => 'Data Structures and Algorithms', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'STS101', 'course_description' => 'Science, Technology and Society', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'SOC101', 'course_description' => 'The Contemporary World', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'RIZ101', 'course_description' => 'Life and Works of Rizal', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'ENT101', 'course_description' => 'The Entrepreneurial Mind', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'ETH101', 'course_description' => 'Ethics', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'IT', 'course_description' => '*IT Elective 1', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'PED103', 'course_description' => 'Physical Activities Toward Health and Fitness 3', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],

            // Second Year - Second Semester
            ['course_code' => 'CCS104', 'course_description' => 'Discrete Structures', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS106', 'course_description' => 'Social and Professional Issues', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS108', 'course_description' => 'Object-Oriented Programming', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS110', 'course_description' => 'Information Management 1', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP102', 'course_description' => 'Integrative Programming & Technologies', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP106', 'course_description' => 'Human Computer Interaction 2', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'IT', 'course_description' => '*IT Elective 2', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'PED104', 'course_description' => 'Physical Activities Toward Health and Fitness 4', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],

            // Third Year - First Semester
            ['course_code' => 'CCS109', 'course_description' => 'System Analysis and Design', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS111', 'course_description' => 'Networking and Communication 1', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP103', 'course_description' => 'System Integration and Architecture', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP104', 'course_description' => 'Information Management 2', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP107', 'course_description' => 'Mobile Application Development', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'IT', 'course_description' => '*IT Elective 3', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],

            // Third Year - Second Semester
            ['course_code' => 'CCS113', 'course_description' => 'Information Assurance and Security', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP108', 'course_description' => 'Capstone Project 1', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'ITP109', 'course_description' => 'Platform Technologies', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'IT', 'course_description' => '*IT Elective 4', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'TEC101', 'course_description' => 'Technopreneurship', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'ENV101', 'course_description' => 'Environmental Science', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

            // Fourth Year - First Semester
            ['course_code' => 'ITP111', 'course_description' => 'System Administration and Maintenance', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ITP112', 'course_description' => 'Capstone Project 2', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

            // Fourth Year - Second Semester
            ['course_code' => 'ITP113', 'course_description' => 'IT Practicum (500 hours)', 'year_level' => 4, 'semester' => 'second_semester', 'units_lecture' => 6 ,'units_laboratory' => 0],

        ];

        $CS = [
            // First Year - First Semester
            ['course_code' => 'MATH101', 'course_description' => 'Mathematics in the Modern World', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PSY100', 'course_description' => 'Understanding the Self', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'READ100', 'course_description' => 'Science and Development of Reading', 'year_level' => 1, 'semester' => 'first_semester','units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS101', 'course_description' => 'Introduction to Computing', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS102', 'course_description' => 'Computer Programming 1', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'PHD101', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'NSTP1', 'course_description' => 'National Service Training Program 1', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PED101', 'course_description' => 'Physical Activities Toward Health and Fitness', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],
            ['course_code' => 'GAD101', 'course_description' => 'Gender and Development', 'year_level' => 1, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

            // First Year - Second Semester
            ['course_code' => 'HIS101', 'course_description' => 'Readings in Philippine History', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'HMN101', 'course_description' => 'Art Appreciation', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS114', 'course_description' => 'Web Technologies', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS103', 'course_description' => 'Computer Programming 2', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS105', 'course_description' => 'Human-Computer Interaction 1', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'PHD102', 'course_description' => 'PnCians Holistic Development', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 1 ,'units_laboratory' => 0],
            ['course_code' => 'NSTP2', 'course_description' => 'National Service Training Program 2', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PED102', 'course_description' => 'Physical Activities Toward Health and Fitness 2', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],
            ['course_code' => 'COM101', 'course_description' => 'Purposive Communication', 'year_level' => 1, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

            // Second Year - First Semester
            ['course_code' => 'CCS104', 'course_description' => 'Discrete Structures 1', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'STS101', 'course_description' => 'Science, Technology and Society', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'SOC101', 'course_description' => 'The Contemporary World', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'ENT101', 'course_description' => 'The Entrepreneurial Mind', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'ETH101', 'course_description' => 'Ethics', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS107', 'course_description' => 'Data Structures and Algorithms', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'PED103', 'course_description' => 'Physical Activities Toward Health and Fitness 3', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],
            ['course_code' => 'CSP101', 'course_description' => 'Differential Calculus with Analytical Geometry', 'year_level' => 2, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

            // Second Year - Second Semester
            ['course_code' => 'CSP102', 'course_description' => 'Discrete Structures 2', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS108', 'course_description' => 'Object-Oriented Programming', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CNT101', 'course_description' => 'Number Theory', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS110', 'course_description' => 'Information Management 1', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CSP104', 'course_description' => 'Integral Calculus with Differential Equation', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'RIZ101', 'course_description' => 'Life and Works of Rizal', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'PED104', 'course_description' => 'Physical Activities Toward Health and Fitness 4', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 0],
            ['course_code' => 'CSP107', 'course_description' => 'Computer Organization and Assembly Language Programming', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS113', 'course_description' => 'Information Assurance', 'year_level' => 2, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],

            // Third Year - First Semester
            ['course_code' => 'CCS109', 'course_description' => 'System Analysis and Design', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CCS112', 'course_description' => 'Applications Development and Emerging Technologies', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CSP108', 'course_description' => 'Programming Languages', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS106', 'course_description' => 'Social Issues and Professional Practice', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CS', 'course_description' => '*CS Elective 1', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'ENV101', 'course_description' => 'Environmental Science', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CSP105', 'course_description' => 'Algorithms and Complexity', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

            // Third Year - Second Semester
            ['course_code' => 'CSP109', 'course_description' => 'Software Engineering 1', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CSP111', 'course_description' => 'Thesis 1', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'TEC101', 'course_description' => 'Technopreneurship', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CSP106', 'course_description' => 'Automata Theory and Formal Languages', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CS', 'course_description' => '*CS Elective 2', 'year_level' => 3, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CSP112', 'course_description' => 'Operating Systems', 'year_level' => 3, 'semester' => 'second_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],

            // Fourth Year - First Semester
            ['course_code' => 'CSP110', 'course_description' => 'Numerical Analysis', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CSP113', 'course_description' => 'Software Engineering 2', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CSP114', 'course_description' => 'Thesis 2', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],
            ['course_code' => 'CCS111', 'course_description' => 'Networking and Communication', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CSPS101', 'course_description' => 'Probability and Statistics', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],
            ['course_code' => 'CS', 'course_description' => '*CS Elective 3', 'year_level' => 4, 'semester' => 'first_semester', 'units_lecture' => 2 ,'units_laboratory' => 1],

            // Fourth Year - Second Semester
            ['course_code' => 'CSP115', 'course_description' => 'CS Practicum (200 hours)', 'year_level' => 4, 'semester' => 'second_semester', 'units_lecture' => 3 ,'units_laboratory' => 0],

        ];

        foreach ($IT as $IT_courses) {
            Courses::create([
                "user_id" => 1001,
                "course_code" => $IT_courses['course_code'],
                "course_description" => $IT_courses['course_description'],
                "year_level" =>  $IT_courses['year_level'],
                "semester" => $IT_courses['semester'],
                "units_lecture" => $IT_courses['units_lecture'],
                "units_laboratory" => $IT_courses['units_laboratory'],
                "program" => "information_technology",

                "created_by" => 'Administrator',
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
                "units_lecture" => $CS_courses['units_lecture'],
                "units_laboratory" => $CS_courses['units_laboratory'],
                "program" => "computer_science",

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
