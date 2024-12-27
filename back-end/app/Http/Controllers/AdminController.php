<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use App\Models\Courses;
use App\Models\Documents;
use App\Models\Privileges;
use App\Models\SetDocuments;
use App\Models\Submittals;
use App\Models\TeachingLoad;
use App\Models\User;
use App\Models\Mastery;
use App\Models\AcademicYear;
use App\Models\DocumentTemplate;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;

use Barryvdh\DomPDF\Facade\Pdf;

class AdminController
{
    public function consolidatedReports(Request $request)
    {
        try {
            DB::beginTransaction();

            $semester = $request->input('semester');
            $start_year = $request->input('start_year');
            $end_year = $request->input('end_year');
            $document_name = $request->input('document_name');
            $notCompleted = $request->input('not_completed');
            $mastery = $request->input('mastery');
        
            $notCompletedResults = null;
            $masteryResults = null;
            $semesterResults = null;
            $documentNameResults = null;
        
            // Fetch results for 'notCompleted' condition
            if (!empty($notCompleted) && !in_array('', $notCompleted)) {
                $notCompletedResults = SetDocuments::with(['users:id,firstname,lastname,middlename', 'teachingLoad', 
                'submittals' => function ($query) {
                    $query->whereIn('status', ['submitted', 'resubmission', null]);
                }])->get();
            }
        
            // Fetch results for 'mastery' condition
            if (!empty($mastery) && !in_array('', $mastery)) {
                $masteryResults = Mastery::with('users:id,firstname,lastname,middlename')
                    ->whereIn('mastery', $mastery)
                    ->get();
            }
        
            // Fetch results for semester, start_year, end_year condition
            if (!empty($start_year) && !empty($end_year) && !empty($semester) &&
               !in_array('', $start_year) && !in_array('', $end_year) && !in_array('', $semester)) {
                $semesterResults = Submittals::with(['user:id,firstname,lastname,middlename', 'setDocumentData', 'masteries'])
                    ->whereHas('setDocumentData', function ($query) use ($start_year, $end_year, $semester) {
                        $query->whereIn('semester', $semester)
                            ->whereIn('start_year', $start_year)
                            ->whereIn('end_year', $end_year);
                    })->get();
            }
        
            // Fetch results for multiple document names efficiently using whereIn()
            if (!empty($document_name) && !in_array('', $document_name)) {
                $documentNameResults = Submittals::with(['user:id,firstname,lastname,middlename', 'setDocumentData', 'masteries'])
                    ->whereHas('setDocumentData', function ($query) use ($document_name) {           
                        $query->whereIn('document_name', $document_name);
                    })->get();
            }
        
            // Prepare data for response
            $data = compact('notCompletedResults', 'semesterResults', 'documentNameResults', 'masteryResults');
            $data = array_filter($data);  
        
            DB::commit();
        
         
            // return response()->json([ 'data' => $data ], 200);
            $pdf = Pdf::loadView('reports.report', $data)->setPaper('a4', 'landscape');
            return $pdf->download('Faculty-Submittals-Report.pdf');	

        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }
    

    function documentInComplete()
    {
        $submittals = SetDocuments::with(['teachingLoad', 'submittals' => function ($query) {
            $query->where('status', '')
                ->orWhere('status', 'submitted')
                ->orWhere('status', 'resubmission');
        }])->get();

        return response()->json($submittals, 200);
    }

    function submittalsSummary()
    {

        $submittals_summary = Submittals::groupBy('course_code')
            ->select('course_code', DB::raw('COALESCE(count(*), 0) as total'))
            ->pluck('total', 'course_code');


        $total_assigned_documents  = SetDocuments::groupBy('course')
            ->select('course', DB::raw('COALESCE(count(*), 0) as total'))
            ->pluck('total', 'course');

        return response()->json([
            'submittals_summary' => $submittals_summary,
            'assigned_documents_summary' => $total_assigned_documents
        ]);
    }


    function overallSubmittalsSummary(Request $request)
    {
        $get_user_id = User::where('email', $request->email)->first();

        $get_submittals_summary =  Submittals::groupBy('course_code')
            ->select('course_code', DB::raw('COALESCE(count(*), 0) as total'))
            ->where('user_id', $get_user_id)
            ->pluck('total', 'course_code');

        return response()->json([
            'submittals_summary' => $get_submittals_summary
        ]);
    }


    function fetchFacultyUsers()
    {

        $data = User::select('id', 'firstname', 'lastname', 'email', 'program')->where('role', 'faculty_member')->get();

        return response()->json(['status' => 200, 'data' => $data]);
    }

    public function fetchCurrentUser()
    {
        $data = Auth::user();

        if ($data) {
            return response()->json([
                'status' => 200,
                'message' => 'User found',
                'data' => $data
            ], 200);
        } else {
            return response()->json([
                'status' => 404,
                'message' => 'User not found'
            ], 404);
        }
    }


    function viewUsers()
    {
        try {

            $data = User::with('masteries:id,user_id,mastery')->select(
                'id',
                'firstname',
                'lastname',
                'middlename',
                'gender',
                'email',
                'role',
                'program',
                'employment_status'
            )->get();

            return response()->json(['status' => 200, 'data' => $data], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Internal Server Error',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    function assignUsers(Request $request)
    {
        try {
            // Validate the incoming request data
            $validator = Validator::make($request->all(), [
                'attached_image' => 'nullable|string',
                'firstname' => 'required|string|max:255',
                'lastname' => 'required|string|max:255',
                'middlename' => 'nullable|string|max:255',
                'gender' => 'nullable|in:male,female',
                'email' => 'required|email|unique:users,email',
                'password' => 'required|string',
                'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
                'program' => 'nullable|in:information_technology,computer_science',
                'employment_status' => 'nullable|in:COS,full_time,part_time,permanent'
            ]);

            // Handle validation errors
            if ($validator->fails()) {
                return response()->json(["message" => $validator->errors()], 422);
            }

            // Hash the password
            $validatedData = $validator->validated();
            $validatedData['password'] = encrypt($validatedData['password']);

            if($validatedData['employment_status'] === 'COS') {
                $validatedData['units_laboratory'] = 24;
                $validatedData['units_lecture'] = 24;
            }elseif($validatedData['employment_status'] === 'full_time') {
                $validatedData['units_laboratory'] = 9;
                $validatedData['units_lecture'] = 9;

            }elseif($validatedData['employment_status'] === 'part_time') {
                $validatedData['units_laboratory'] = 9;
                $validatedData['units_lecture'] = 9;
            }elseif($validatedData['employment_status'] === 'permanent') {
                $validatedData['units_laboratory'] = 21;
                $validatedData['units_lecture'] = 21;
            }

            $user = User::create([
                'firstname' => $validatedData['firstname'] ?? null,
                'lastname' => $validatedData['lastname'] ?? null,
                'middlename' => $validatedData['middlename'] ?? null,
                'gender' => $validatedData['gender'] ?? null,
                'email' => $validatedData['email'] ?? null,
                'password' => $validatedData['password'] ?? null,
                'role' => $validatedData['role'] ?? null,
                'program' => $validatedData['program'] ?? null,
                'employment_status' => $validatedData['employment_status'] ?? null,
                'units_laboratory' => $validatedData['units_laboratory'] ?? null,
                'units_lecture' => $validatedData['units_lecture'] ?? null,

                'units_laboratory' => $validatedData['units_laboratory'] ?? null,
                'units_lecture' => $validatedData['units_lecture'] ?? null
            ]);

            return response()->json(['data' => $user, "message" => "New faculty member has been created successfully."], 201);
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()]);
        }
    }


    public function updateUsers(Request $request, $id)
    {
        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json(['status' => 404, 'message' => 'User not found'], 404);
            }

            $validator = Validator::make($request->all(), [
                'attached_image' => 'nullable|string',
                'firstname' => 'required|string|max:255',
                'lastname' => 'required|string|max:255',
                'middlename' => 'nullable|string|max:255',
                'gender' => 'nullable|in:male,female',
                'email' => 'required|email|unique:users,email,' . $user->id,
                'password' => 'nullable|string',
                'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
                'program' => 'nullable|in:information_technology,computer_science',
                'employment_status' => 'required|in:COS,full_time,part_time,permanent'
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }

            $validatedData = $validator->validated();

            if (isset($validatedData['password'])) {
                $validatedData['password'] = encrypt($validatedData['password']);
            } else {
                unset($validatedData['password']);
            }

            if($validatedData['employment_status'] === 'COS') {
                $validatedData['units_laboratory'] = 24;
                $validatedData['units_lecture'] = 24;
            }elseif($validatedData['employment_status'] === 'full_time') {
                $validatedData['units_laboratory'] = 9;
                $validatedData['units_lecture'] = 9;

            }elseif($validatedData['employment_status'] === 'part_time') {
                $validatedData['units_laboratory'] = 9;
                $validatedData['units_lecture'] = 9;
            }elseif($validatedData['employment_status'] === 'permanent') {
                $validatedData['units_laboratory'] = 21;
                $validatedData['units_lecture'] = 21;
            }

            $user->update([
                'firstname' => $validatedData['firstname'] ?? null,
                'lastname' => $validatedData['lastname'] ?? null,
                'middlename' => $validatedData['middlename'] ?? null,
                'gender' => $validatedData['gender'] ?? null,
                'email' => $validatedData['email'] ?? null,
                'role' => $validatedData['role'] ?? null,
                'password' => isset($validatedData['password']) ? $validatedData['password'] : $user->password,
                'program' => $validatedData['program'] ?? null,
                'employment_status' => $validatedData['employment_status'] ?? null,
                'units_laboratory' => $validatedData['units_laboratory'] ?? null,
                'units_lecture' => $validatedData['units_lecture'] ?? null
            ]);

            return response()->json(['data' => $user, "message" => 'Updated Successfully!' ], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }


    function deleteUsers($id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['status' => 404, 'message' => 'User not found'], 404);
        }

        $user->delete();

        return response()->json(['status' => 200, 'message' => 'User deleted successfully']);
    }

    function viewTeachingLoad()
    {
        /* -- DRAFT -- */
        //  ->selectRaw('MIN(id) as id , course')
        //  ->groupBy('course')   

        $data = TeachingLoad::with("users:id,firstname,lastname,middlename", 'courses:course_code,units_laboratory,units_lecture')
            ->select('id', 'user_id', 'course', 'course_description')
            ->get();

        return response()->json(['status' => 200, 'data' => $data]);
    }

    public function assignTeachingLoad(Request $request)
    {
        try {
            DB::beginTransaction();
    
            // Validate the incoming request data
            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id',
                'email' => 'required|email',
                'course' => 'required|string|max:255',
                'course_description' => 'required|string',
                'assigned_by' => 'required|string',
                'assigned_date' => 'required|date',
                'units_laboratory' => 'required',
                'units_lecture' => 'required'
            ]);
    
            // Handle validation errors
            if ($validator->fails()) {
                return response()->json($validator->errors(), 422);
            }
    
            $validatedData = $validator->validated();
            $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');
    
            // Check if a teaching load for this email and course already exists
            $boolCourseAndEmailExist = TeachingLoad::where('email', $request->email)
                ->where('course', $request->course)
                ->exists();
    
            if ($boolCourseAndEmailExist) {
                return response()->json(['error' => 'Teaching Load exists for this faculty already!'], 400);
            }
    
            // Fetch user details
            $filterUser = User::select('id', 'firstname', 'lastname', 'role', 'employment_status')
                ->where('id', $validatedData['user_id'])
                ->first();
    
            // Count users with the same first and last name
            $countExistName = User::select('role', 'units')
                ->where('firstname', $filterUser->firstname)
                ->where('lastname', $filterUser->lastname)
                ->count();
    
            $getExistName = User::where('firstname', $filterUser->firstname)
                ->where('lastname', $filterUser->lastname)
                ->where('role', '!=', $filterUser->role)
                ->where('employment_status', '!=', $filterUser->employment_status)
                ->get();
                
    
            // Case where there's not exactly 2 users with the same first and last name
            if ($countExistName !== 2) {
                foreach ($getExistName as $names) {
                    $filterRole = User::select('id', 'role', 'employment_status', 'units_laboratory', 'units_lecture')
                        ->where('role', $names->role)
                        ->where('employment_status', $names->employment_status)
                        ->get();
                }
    
                $filterRole = User::select('id', 'role', 'employment_status', 'units_laboratory', 'units_lecture')
                    ->where('id', $filterUser->id)
                    ->where('role', $filterUser->role)
                    ->where('employment_status', $filterUser->employment_status)
                    ->get();
    
                foreach ($filterRole as $unitsData) {
                    // Check if requested laboratory units exceed available units
                    if ($request->units_laboratory > $unitsData->units_laboratory) {
                        return response()->json(['error' => 'Laboratory units exceed available units!'], 400);
                    }
    
                    // Check if requested lecture units exceed available units
                    if ($request->units_lecture > $unitsData->units_lecture) {
                        return response()->json(['error' => 'Lecture units exceed available units!'], 400);
                    }
    
                    // Update the units for laboratory and lecture
                    $unitsData->units_laboratory -= $request->units_laboratory;
                    $unitsData->units_lecture -= $request->units_lecture;
                    $unitsData->save();
                }
    
                // Commit the transaction only after all updates are done
                DB::commit();
    
                // Create the teaching load
                $teachingLoad = TeachingLoad::create($validatedData);
    
                return response()->json([
                    'status' => 201,
                    'message' => 'Teaching Load Assigned!',
                    'data' => $teachingLoad
                ], 201);
            }

            foreach ($getExistName as $names) {
                $filterRole = User::select('id', 'role', 'employment_status', 'units_laboratory', 'units_lecture')
                    ->where('role', $names->role)
                    ->where('employment_status', $names->employment_status)
                    ->get();
            }

            $filterRole = User::select('id', 'role', 'employment_status', 'units_laboratory', 'units_lecture')
                ->where('id', $filterUser->id)
                ->where('role', $filterUser->role)
                ->where('employment_status', $filterUser->employment_status)
                ->get();
    
            // If there's exactly 2 users with the same name, update units and assign load
            foreach ($filterRole as $unitsData) {
                // Check if requested laboratory units exceed available units
                if ($request->units_laboratory > $unitsData->units_laboratory) {
                    return response()->json(['error' => 'Laboratory units exceed available units!'], 400);
                }
    
                // Check if requested lecture units exceed available units
                if ($request->units_lecture > $unitsData->units_lecture) {
                    return response()->json(['error' => 'Lecture units exceed available units!'], 400);
                }
    
                // Update the units for laboratory and lecture

                $unitsData->units_laboratory -= $request->units_laboratory;
                $unitsData->units_lecture -= $request->units_lecture;
                $unitsData->save();
    
                // Commit the transaction only after all updates are done
                DB::commit();
    
                // Create the teaching load
                $teachingLoad = TeachingLoad::create($validatedData);
    
                return response()->json([
                    'status' => 201,
                    'message' => 'Teaching Load Assigned!',
                    'data' => $teachingLoad
                ], 201);
            }
            
        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }
    

    function assignedPerFaculty(Request $request)
    {
        $data = SetDocuments::with(['submittals', 'users' => function ($query) use ($request) {
            $query->select('id', 'email')->where('email', $request->email);
        }])
            ->where('course', null)
            ->get();


        return response()->json(['status' => 200, 'data' => $data]);
    }

    function assignedTeachingLoad(Request $request)
    {
        $data = TeachingLoad::with(['users' => function($query)  {
            $query->select('id', 'units_laboratory', 'units_lecture', 'program');
        }, 'courses:course_code,units_lecture,units_laboratory'])
          ->select('user_id', 'course', 'course_description', 'assigned_by', 'assigned_date')
          ->where('email', $request->email)
          ->get();
        

        return response()->json(['status' => 200, 'data' => $data]);
    }

    function updateTeachingLoad(Request $request, $id)
    {
        try {

            $teachingLoad = TeachingLoad::find($id);

            if (!$teachingLoad) {
                return response()->json(['status' => 404, 'message' => 'Teaching Load Not Found!'], 404);
            }

            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id',
                'course' => 'required|string|max:255',
                'course_description' => 'required|string',
                'assigned_by' => 'required|string',
                'assigned_date' => 'required|date',
            ]);

            if ($validator->fails()) {
                return response()->json($validator->errors(), 422);
            }
            $validatedData = $validator->validated();

            $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

            $teachingLoad->update($validatedData);

            return response()->json(['status' => 200, 'message' => 'Teaching Load Updated', 'data' => $teachingLoad]);
        } catch (\Throwable $th) {
            return response()->json(["message" => $th->getMessage()], 500);
        }
    }

    function deleteTeachingLoad($id)
    {
        $teachingLoad = TeachingLoad::find($id);

        if (!$teachingLoad) {
            return response()->json(['status' => 404, 'message' => 'Teaching Load Not Found'], 404);
        }

        $teachingLoad->delete();

        return response()->json(['status' => 200, 'message' => 'Teaching Load Deleted']);
    }

    function viewCourses()
    {
        $courses = Courses::select(
            'id',
            'user_id',
            'course_code',
            'course_description',
            'created_by',
            'created_date',
            "year_level",
            "semester",
            "units_lecture",
            "units_laboratory",
            'program'
        )->get();

        return response()->json(['status' => 200, 'data' => $courses]);
    }

    function viewDistinctCourses()
    {
        $courses = Courses::select(
            DB::raw('MAX(id) as id'),
            DB::raw('MAX(user_id) as user_id'),
            DB::raw('MAX(course_code) as course_code'),
            DB::raw('MAX(course_description) as course_description'),
        )
        ->groupBy('course_code')
        ->get();

        return response()->json(['status' => 200, 'data' => $courses]);
    }

    function assignCourses(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id',
                'course_code' => 'required|string|max:255|unique:Courses',
                'course_description' => 'required|string',
                'year_level' => 'required|in:1,2,3,4',
                'semester' => 'required|in:first_semester,second_semester',
                'units_lecture' => 'required',
                'program' => 'required|in:information_technology,computer_science',
                'units_laboratory' => 'required',
                'created_by' => 'required|string',
                'created_date' => 'required|date',
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }

            $validatedData = $validator->validated();

            if ($validatedData['units_lecture'] < 0 || $validatedData['units_laboratory'] < 0) {
                return response()->json(['message' => 'Invalid Negative Inputs!'], 400);
            }

            $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

            $course = Courses::create($validatedData);

            return response()->json(['status' => 201, 'message' => 'Course Created!', 'data' => $course]);
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }

    function updateCourses(Request $request, $id)
    {
        $course = Courses::find($id);

        if (!$course) {
            return response()->json(['status' => 404, 'message' => 'Course Not Found!'], 404);
        }

        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'course_code' => 'required|string|max:255',
            'course_description' => 'required|string',
            'year_level' => 'required|in:1,2,3,4',
            'semester' => 'required|in:first_semester,second_semester',
            'program' => 'required|in:information_technology,computer_science',
            'units_lecture' => 'nullable',
            'units_laboratory' => 'nullable',
            'created_by' => 'required|string',
            'created_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $validatedData = $validator->validated();

        if ($validatedData['units_lecture'] < 0 || $validatedData['units_laboratory'] < 0) {
            return response()->json(['message' => 'Invalid Negative Inputs!'], 400);
        }

        $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $course->update($validatedData);

        return response()->json(['status' => 200, 'message' => 'Course Updated!', 'data' => $course]);
    }

    function deleteCourses($id)
    {
        try {
            $course = Courses::find($id);

            if (!$course) {
                return response()->json(['message' => 'Course Not Found!'], 404);
            }

            $course->delete();

            return response()->json(['message' => 'Course Deleted!'], 200);
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }

    function viewDocuments()
    {
        $documents = Documents::select(
            'id',
            'user_id',
            'document_name',
            'document_description',
            'file_format',
            'due_date',
            'created_by',
            'created_date'
        )->with(['user'])->get();

        return response()->json(['status' => 200, 'data' => $documents]);
    }

    function assignDocuments(Request $request)
    {
        try {

            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id',
                'document_name' => 'required|string|unique:Documents|max:255',
                'document_description' => 'required|string',
                'file_format' => 'required|string',
                'due_date' => 'required|date',
                'created_by' => 'required|string',
                'created_date' => 'required|date',
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }

            $validatedData = $validator->validated();

            $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

            $document = Documents::create($validatedData);

            return response()->json(['message' => 'Document Created Successfully!', 'data' => $document], 201);
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }


    function updateDocuments(Request $request, $id)
    {
        $document = Documents::find($id);

        if (!$document) {
            return response()->json(['status' => 404, 'message' => 'Document Not Found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'document_name' => 'required|string|max:255',
            'document_description' => 'required|string',
            'file_format' => 'required|string',
            'due_date' => 'required|date',
            'created_by' => 'required|string',
            'created_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }
        $validatedData = $validator->validated();

        $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $document->update($validatedData);

        return response()->json(['message' => 'Document Updated!', 'data' => $document], 200);
    }

    function deleteDocuments($id)
    {
        $document = Documents::find($id);

        if (!$document) {
            return response()->json(['status' => 404, 'message' => 'Document Not Found'], 404);
        }

        $document->delete();

        return response()->json(['status' => 200, 'message' => 'Document Deleted']);
    }

    function viewSetDocuments()
    {
        try {
            $documents = SetDocuments::with(['teachingLoad', 'submittals', 'courses', 'users' => function ($query) {
                $query->select('id', 'lastname', 'firstname', 'middlename');
            }])->get();


            return response()->json(['status' => 200, 'data' => $documents], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Internal Server Error',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    function viewOtherSubmittals(Request $request)
    {
        try {
            $documents =  SetDocuments::with(['teachingLoad', 'submittals', 'courses'])
                ->where('user_id', $request->user_id)
                ->where('course', null)
                ->get();

            return response()->json(['status' => 200, 'data' => $documents], 200);
        } catch (\Throwable $th) {
            return response()->json([
                'message' => 'Internal Server Error',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    function assignedDocuments(Request $request)
    {
        $data = SetDocuments::with(['teachingLoad', 'submittals'])->select('teaching_loads_id', 'course', 'id', 'document_name', 'document_description', 'file_format', 'due_date', 'assigned_by', 'assigned_date')->where('course', $request->course)->get();

        return response()->json(['status' => 200, 'data' => $data], 200);
    }

    function assignSetDocuments(Request $request)
    {
        try {

            DB::beginTransaction();

            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id',
                'teaching_loads_id' => 'nullable',
                'course' => 'nullable|string|max:255',
                'document_name' => 'required',
                'document_description' => 'nullable|string',
                'file_format' => 'required|string|max:50',
                'due_date' => 'required|date_format:Y-m-d H:i:s',
                'assigned_by' => 'required|string',
                'assigned_date' => 'required|date',

                'semester' => 'required|in:first_semester,second_semester',
                'start_year' => 'required|exists:academic_years,start_year',
                'end_year' => 'required|exists:academic_years,end_year'
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->messages()], 422);
            }

            $isExist = SetDocuments::select('user_id', 'course', 'document_name')
                ->where('user_id', $request->user_id)
                ->where('course', $request->course)
                ->where('document_name', $request->document_name)
                ->exists();

            if ($isExist) {
                return response()->json(['error' => $isExist], 400);
            }

            DB::commit();

            $validatedData = $validator->validated();

            $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

            $document = SetDocuments::create($validatedData);

            return response()->json([
                'message' => 'Document created successfully!',
                'data' => $document
            ], 201);
        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    function updateSetDocuments(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'teaching_loads_id' => 'required|exists:teaching_loads,id',
            'course' => 'required|string|max:255',
            'document_name' => 'required|string|max:255',
            'document_description' => 'required|string',
            'file_format' => 'required|string|max:50',
            'due_date' => 'required|date',
            'assigned_by' => 'required|string',
            'assigned_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $document = SetDocuments::find($id);

        if (!$document) {
            return response()->json(['message' => 'Document not found'], 404);
        }
        $validatedData = $validator->validated();

        $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $document->update($validatedData);

        return response()->json([
            'message' => 'Document updated successfully',
            'data' => $document
        ], 200);
    }

    function deleteSetDocuments($id)
    {
        $document = SetDocuments::find($id);

        if (!$document) {
            return response()->json(['message' => 'Document not found'], 404);
        }

        $document->delete();

        return response()->json([
            'message' => 'Document deleted successfully'
        ], 200);
    }

    function viewSubmittals()
    {
        $submittals = Submittals::with(['user', 'setDocumentData', 'masteries'])->get();

        return response()->json(['status' => 200, 'data' => $submittals]);
    }

    function approveSubmittals(Request $request, $id = 0)
    {
        try {
            $findId = Submittals::find($id);
            if ($findId) {

                $findId->update([
                    'status' => 'approved',
                    'approved_by' => $request->approved_by,
                    'approved_date' => Carbon::now('Asia/Manila')->format('Y-m-d H:i:s'),
                ]);

                return response()->json(['message' => 'Successfully Approved!'], 200);
            } else {
                return response()->json(['message' => 'Submittal not found.'], 404);
            }
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }


    function resubmitSubmittals(Request $request, $id = 0)
    {
        try {

            $findId = Submittals::find($id);

            if ($findId) {

                $findId->resubmission_message = $request->resubmission_message;
                $findId->resubmission_date = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');
                $findId->status = 'resubmission';
                $findId->flag = 'new';
                $findId->save();

                return response()->json(['message' => 'Resubmitted Successfully!', 'data' => $findId], 200);
            } else {
                return;
            }
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function remindtoSubmit($id)
    {
        try {
            $model = SetDocuments::find($id);

            if ($model->flag === 'old') {
                $model->flag = 'new';
                $model->save();

                return response()->json(['message' => 'Successfully reminded to faculty!'], 200);
            } else {
                return response()->json(['message' => 'Reminded already!'], 404);
            }
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function submittalsNotified($id)
    {
        try {
            $model = Submittals::find($id);

            if ($model) {
                $model->flag = 'old';
                $model->save();

                return response()->json(['data' => $model], 200);
            } else {
                return response()->json(['message' => 'not found!'], 404);
            }
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function Notifications()
    {
        try{

            $SubmittedNotification = Submittals::with('user', 'setDocumentData')
                ->select('id', 'document_id', 'user_id', 'status', 'submitted_date', 'document_name', 'document_path')
                ->where('status', 'submitted')
                ->orderBy('submitted_date', 'desc')
                ->where('flag', 'new')
                ->get();


            $notifications = [
                'notifications' => [
                    'submitted' =>  $SubmittedNotification
                ]
            ];

            return response()->json($notifications, 200);
            
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function Reminder()
    {
        try {
            $SubmittedReminder = Submittals::with('user')
                ->select('user_id', 'status', 'submitted_date', 'document_name', 'document_path')
                ->where('status', 'submitted')
                ->get();

            $reminder = [
                'reminder' => [
                    'submitted' =>  $SubmittedReminder
                ]
            ];

            return response()->json($reminder, 200);
        } catch (\Throwable $th) {
            return response()->json(['errors' => $th->getMessage()], 500);
        }
    }

    function viewPrivileges()
    {

        $privileges = Privileges::with(['user'])->get();
        return response()->json(['data' => $privileges], 200);
    }

    public function updatePrivilegesBatch(Request $request)
    {
        DB::beginTransaction();

        try {
            $validator = Validator::make($request->all(), [
                '*.user_id' => 'nullable|exists:users,id',
                '*.role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
                '*.privilege' => 'required|string',
                '*.privilege_status' => 'required|in:false,true',
                '*.id' => 'required|exists:privileges,id'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation Error',
                    'errors' => $validator->errors()
                ], 422);
            }

            foreach ($request->all() as $privilegeData) {
                $privilege = Privileges::find($privilegeData['id']);

                $privilege->update([
                    'privilege_status' => $privilegeData['privilege_status'],
                ]);
            }

            DB::commit();

            return response()->json([
                'data' => $privilege,
            ], 200);
        } catch (\Throwable $th) {
            DB::rollBack();
            return response()->json([
                'message' => 'Internal Server Error',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function createDocumentTemplate(Request $request)
    {
        try {
            $request->validate([
                'template_code' => 'required|string',
                'template_description' => 'required|string',
                'file' => 'required|max:51200',
            ]);

            DocumentTemplate::create([
                'template_code' => $request->input('template_code'),
                'template_description' => $request->input('template_description'),
                'template_path' => $request->file('file')->store('document_template', 'public'),
                'mime_type' => $request->file('file')->getClientOriginalExtension(),
                'size' => $request->file('file')->getSize(),
            ]);
            return response()->json(['message' => 'Document Template has been successfully created!'], 201);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function getDocumentTemplates()
    {
        try {
            $templates = DocumentTemplate::all(); // Assuming DocumentTemplate is your model

            $templates = $templates->map(function ($template) {
                $template->file_url = Storage::url($template->template_path); // Generate a public URL for the file
                return $template;
            });

            return response()->json(['templates' => $templates], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function viewAcademicYear()
    {
        $academicYear = AcademicYear::select('id', 'start_year', 'end_year', 'semester')->get();

        return response()->json(['data' => $academicYear], 200);
    }
    public function viewCurrentAcademicYear()
    {
        $academicYear = AcademicYear::where('isCurrentYear', 'true')->select('start_year', 'end_year', 'semester')->first();

        return response()->json(['data' => $academicYear], 200);
    }

    public function addNewAcademicYear(Request $request)
    {

        try {

            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id',
                'start_year' => 'required|string',
                'end_year' => 'required|string',
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->messages()], 422);
            }

            $validatedData = $validator->validated();

            $isAcademicExist = AcademicYear::where('start_year', $validatedData['start_year'])
                ->where('end_year', $validatedData['end_year'])->exists();

            $isYearMatch = $validatedData['end_year'] <= $validatedData['start_year'];

            if ($isAcademicExist) {
                return response()->json(['error' => 'Academic Year Exist already!'], 400);
            } else if ($isYearMatch) {
                return response()->json(['error' => 'Year must be 1 year apart only!'], 400);
            }

            $value_semester = ['first_semester', 'second_semester'];

            foreach ($value_semester as $semester) {
                AcademicYear::create([
                    'user_id' => $validatedData['user_id'],
                    'start_year' => $validatedData['start_year'],
                    'end_year' => $validatedData['end_year'],
                    'semester' => $semester
                ]);
            }

            return response()->json(['message' => 'Academic Year Created!'], 201);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function changeAcademicYear($id = 0)
    {

        try {

            $academicYear = AcademicYear::where('id', $id);

            $academicYear->update([
                'isCurrentYear' => 'true'
            ]);

            AcademicYear::where('id', '!=', $id)->update(['isCurrentYear' => 'false']);

            return response()->json(['message' => 'Academic Year Changed!'], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function viewUnits()
    {
        try {
            // $data = User::select('employment_status', DB::raw('MAX(id) AS id'), 'units_laboratory', 'units_lecture')
            //     ->groupBy('employment_status', 'units_laboratory', 'units_lecture')
            //     ->get();

            $data = User::select('employment_status', 'units_laboratory', 'units_lecture', 'firstname', 'lastname', 'middlename',)->distinct()->get();;

            return response()->json(['data' => $data]);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function createUnits(Request $request)
    {
        try {
            DB::beginTransaction();

            $validator = Validator::make($request->all(), [
                'units_laboratory' => 'required',
                'units_lecture' => 'required',
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->messages()], 422);
            } else if ($request->units_laboratory <= 0 || $request->units_lecture <= 0) {
                return response()->json(['error' => 'Invalid Units value!'], 400);
            }

            $users = User::where('email', $request->email)->get();

            foreach ($users as $user) {
                $user->units_laboratory = $request->units_laboratory;
                $user->units_lecture = $request->units_lecture;
                $user->save();
            }
            DB::commit();
            return response()->json(['message' => 'Units Created to Facuty Successfully!'], 200);
        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function editUnits(Request $request)
    {
        try {
            DB::beginTransaction();

            $validator = Validator::make($request->all(), [
                'units_laboratory' => 'required',
                'units_lecture' => 'required',
                'employment_status' => 'required|in:COS,full_time,part_time,permanent'
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->messages()], 422);
            } else if ($request->units_laboratory <= 0 || $request->units_lecture <= 0) {
                return response()->json(['error' => 'Invalid Units value!'], 400);
            }

            $users = User::where('employment_status', $request->employment_status)->get();

            foreach ($users as $user) {
                $user->units_laboratory = $request->units_laboratory;
                $user->units_lecture = $request->units_lecture;
                $user->save();
            }
            DB::commit();
            return response()->json(['message' => 'Units Updated to Facuty Successfully!'], 200);
        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function deleteUnits($id)
    {
        DB::beginTransaction();

        try {
            $users = User::where('employment_status', $id)->get();

            foreach ($users as $user) {
                $user->units_laboratory  = '0';
                $user->units_lecture = '0';
                $user->save();
            }

            DB::commit();

            return response()->json(['message' => 'Units Reset to Facuty Successfully!'], 200);
        } catch (\Throwable $th) {
            DB::rollBack();

            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function viewUniqueMastery()
    {
        try {
            // Fetch data, including related users, and group by the 'mastery' field
            $masteries = Mastery::with(['users:id,lastname,firstname,middlename'])
                ->get()
                ->groupBy('mastery');  // Grouping by mastery
        
            // Map through the grouped masteries to structure the data as expected
            $result = $masteries->map(function ($items, $masteryKey) {
                return [
                    'id' => $items->first()->id, // Get the id from the first item
                    'mastery' => $masteryKey, // The mastery name as the key
                    'courses' => $items->map(function ($item) {
                        return [
                            'user' => $item->users,  
                            'course_code' => $item->course_code,
                            'course_description' => $item->course_description
                        ];
                    })
                ];
            })->values();  // Reset the array indexes to keep the structure clean
        
            // Return the result wrapped in a 'data' key
            return response()->json(['data' => $result], 200);
        } catch (\Throwable $th) {
            // Handle errors and return the error message
            return response()->json(['error' => $th->getMessage()], 500);
        }
        
        
    }

    public function viewMastery()
    {
        try {
            $model = Mastery::with(['users' => function ($query) {
                $query->select('id', 'lastname', 'firstname', 'middlename');
            }])->get();

            return response()->json(['data' => $model], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function createMastery(Request $request)
    {
        try {

            $validator = Validator::make($request->all(), [
                'user_id' => 'required|string',
                'mastery' => 'required|string',
                'course_code' => 'required|exists:courses,course_code',
                'course_description' => 'required|exists:courses,course_description',
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->messages()], 422);
            }

            $validatedData = $validator->validated();

            Mastery::create($validatedData);

            return response()->json(['message' => 'Mastery Added to Facuty!'], 201);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function editMastery(Request $request, $id)
    {
        try {

            $finduser = Mastery::where('id', $id)->first();

            $validator = Validator::make($request->all(), [
                'mastery' => 'required|string',
            ]);

            if ($validator->fails()) {
                return response()->json(['error' => $validator->messages()], 422);
            }

            $validatedData = $validator->validated();

            $finduser->mastery = $validatedData['mastery'];
            $finduser->save();

            return response()->json(['message' => 'Mastery Updated to Facuty!'], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function deleteMastery($id)
    {
        try {

            $finduser = Mastery::find($id)->delete();

            return response()->json(['message' => 'Mastery Deleted to Facuty!'], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }
}
