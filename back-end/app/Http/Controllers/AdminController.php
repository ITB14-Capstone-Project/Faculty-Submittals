<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use App\Models\Courses;
use App\Models\Documents;
use App\Models\Privileges;
use App\Models\SetDocuments;
use App\Models\Submittals;
use App\Models\TeachingLoad;
use App\Models\User;
use App\Models\UserCredentials;
use Carbon\Carbon;

use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Cache;

class AdminController
{
    public function reportsPerSemester()
    {
        try {
            $cacheKey = 'reports_per_semester';

            $perSemester = Cache::remember($cacheKey, now()->addHours(1), function(){
                 return Submittals::all();
            
                    foreach ($perSemester as $sem) {
                        $size = $sem->size;
                        
                        if ($size >= 1073741824) { 
                            $sem->formatted_size = number_format($size / 1073741824, 2) . ' GB';
                        } elseif ($size >= 1048576) {
                            $sem->formatted_size = number_format($size / 1048576, 2) . ' MB';
                        } elseif ($size >= 1024) { 
                            $sem->formatted_size = number_format($size / 1024, 2) . ' KB';
                        } else {
                            $sem->formatted_size = $size . ' Bytes';
                        }
                }
            });

            $pdf = Pdf::loadView('reports.report', compact('perSemester'));
            return $pdf->download('report.pdf');
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }
    

    public function reportsPerDocument()
    {
        try{
            $cacheKey = 'reports_per_document';

            $document = Cache::remember($cacheKey, now()->addHours(1), function(){
                return TeachingLoad::all(); 
            });

            $pdf = Pdf::loadView('reports.report', compact('document'));
            return $pdf->download('report.pdf');
        }catch(\Throwable $th){
            return response()->json(['message' => $th->getMessage()],500);
        }
    }

    public function reportsPerNotCompleted()
    {
    try {

        $cacheKey = 'reports_per_not_completed';

        $notYetCompleted = Cache::remember($cacheKey, now()->addHours(1), function(){

            return SetDocuments::with(['teachingLoad', 'submittals' => function($query) {
                $query->where(function($q) {
                    $q->where('status', '')
                    ->orWhere('status', 'submitted');
                });
            }])->get();
        
        });

       $pdf = Pdf::loadView('reports.report', compact('notYetCompleted'));
       return $pdf->download("report.pdf");

    } catch (\Throwable $th) {
        return response()->json(['message'  => $th->getMessage()], 500);
    }
}

    function documentInComplete(){
        $cacheKey = 'document_incomplete';

        $submittals = Cache::remember($cacheKey, now()->addHours(1), function(){

           return SetDocuments::with(['teachingLoad', 'submittals' => function($query) {
                $query->where('status', '')
                ->orWhere('status', 'submitted')
                ->orWhere('status', 'resubmission');
            }])->get();
        });

        return response()->json($submittals, 200);
    }

    function submittalsSummary()
    {
        $submittals_summary_cache = 'submittals_summary';
        $total_assigned_documents_cache = 'assigned_document';

        $submittals_summary = Cache::remember($submittals_summary_cache, now()->addHours(1), function(){

           return Submittals::groupBy('course_code')
                ->select('course_code', DB::raw('COALESCE(count(*), 0) as total'))
                ->pluck('total', 'course_code');
        });


        $total_assigned_documents = Cache::remember($total_assigned_documents_cache, now()->addHours(1), function(){
            return SetDocuments::groupBy('course')
                ->select('course', DB::raw('COALESCE(count(*), 0) as total'))
                ->pluck('total', 'course');
        });

        return response()->json([
            'submittals_summary' => $submittals_summary,
            'assigned_documents_summary' => $total_assigned_documents
        ]);
    }
    

    function overallSubmittalsSummary(Request $request)
    {   
        $get_user_id = User::where('email', $request->email)->first();
        
            $cacheKey = 'overall_submittals_Summary';

            $get_submittals_summary  = Cache::remember($cacheKey, now()->addHours(1), function(){
                
            return Submittals::groupBy('course_code')
                    ->select('course_code', DB::raw('COALESCE(count(*), 0) as total'))
                    ->where('user_id', $get_user_id) 
                    ->pluck('total', 'course_code');
            });

        return response()->json([
            'submittals_summary' => $get_user_id
        ]);
    }

    function login(Request $request)
    {
        $rule = ['email' => 'required|email', "password" => 'required'];
        $validator = Validator::make($request->all(), $rule);

        $currentUser = User::where('email', $request->email)->first();

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'message' => $validator->messages()
                ],
                422
            );
        }

        if (!$currentUser) {
            return response()->json(['status' => 401, 'message' => 'Wrong Email!'], 401);
        } else if (!Hash::check($request->password, $currentUser->password)) {
            return response()->json(['status' => 401, 'message' => 'Wrong Password!'], 401);
        } else {
            return response()->json(['status' => 200, 'data' => $currentUser, 
            'token' => $currentUser->createToken('token')->plainTextToken], 200);
        }
    }

    function fetchFacultyUsers()
    {
        $cacheKey = 'fetch_faculty_users';

            $data  = Cache::remember($cacheKey, now()->addHours(1), function(){
                return User::select('id', 'firstname', 'lastname', 'email')->where('role', 'faculty_member')->get();
            });
            
        return response()->json(['status' => 200, 'data' => $data]);
    }

    public function fetchCurrentUser()
    {
        $data = Auth::user();

        if ( $data ) {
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

        $cacheKey = 'view_users_data';

        $data = Cache::remember($cacheKey, now()->addHours(1), function () {
            return  User::with('user_credentials')->select(
                'id',
                'firstname',
                'lastname',
                'middlename',
                'gender',
                'email',
                'role',
                'department'
            )->get();
        });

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
        try{
        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'attached_image' => 'nullable|string',
            'firstname' => 'required|string|max:255',
            'lastname' => 'required|string|max:255',
            'middlename' => 'nullable|string|max:255',
            'gender' => 'required|in:male,female',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string',
            'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
            'department' => 'required|in:information_technology,computer_science'
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json([ "message" => $validator->errors()] , 422);
        }

        // Hash the password
        $validatedData = $validator->validated();
        $validatedData['password'] = Hash::make($validatedData['password']);

        // Create a new user
        $user = User::create($validatedData);

        return response()->json(['data' => $user, "message" => "New faculty member has been created successfully."], 201);
        }catch(\Throwable $th){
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
                'gender' => 'required|in:male,female',
                'email' => 'required|email|unique:users,email,'. $user->id,
                'password' => 'nullable|string',
                'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
                'department' => 'required|in:information_technology,computer_science'
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }

            $validatedData = $validator->validated();

            if (isset($validatedData['password'])) {
                $validatedData['password'] = Hash::make($validatedData['password']);
            }

            $user->update($validatedData);

            return response()->json(['data' => $user,  "message" => "Successfully Updated!"], 200);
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
        
            $data = TeachingLoad::with("users")
            ->select('id', 'user_id', 'course')
            ->get();

        return response()->json(['status' => 200, 'data' => $data]);
    }

    function assignTeachingLoad(Request $request)
    {
        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id', // Ensure the user exists
            'email' => 'required|email',
            'course' => 'required|string|max:255',
            'course_description' => 'required|string',
            'assigned_by' => 'required|string', // Ensure the user assigning the course exists
            'assigned_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $validatedData = $validator->validated();

        $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $boolCourseAndEmailExist = TeachingLoad::where('email', $request->email)
            ->where('course', $request->course)
            ->exists();

        if ($boolCourseAndEmailExist) {
            return response()->json(['message' => 'Teaching Load exist to faculty already!'], 400);
        }

        $teachingLoad = TeachingLoad::create($validatedData);

        return response()->json(['status' => 201, 'message' => 'Teaching Load Created', 'data' => $teachingLoad], 201);
    }

    function assignedTeachingLoad(Request $request)
    {
        $data = TeachingLoad::select('course', 'course_description', 'assigned_by', 'assigned_date')->where('email', $request->email)->get();

        return response()->json(['status' => 200, 'data' => $data]);
    }

    function updateTeachingLoad(Request $request, $id)
    {
        try{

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

        }catch(\Throwable $th){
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
        $cacheKey = "view_courses";

        $courses = Cache::remember($cacheKey, now()->addHours(1), function(){
            return Courses::select(
                'id',
                'user_id',
                'course_code',
                'course_description',
                'created_by',
                'created_date',
                "year_level",
                "semester",
                'department'
            )->get();
        });

        return response()->json(['status' => 200, 'data' => $courses]);
    }

    function assignCourses(Request $request)
    {
        try{    
            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id', 
                'course_code' => 'required|string|max:255|unique:Courses',
                'course_description' => 'required|string',
                'year_level' => 'required|in:1,2,3,4',
                'semester' => 'required|in:first_semester,second_semester',
                'created_by' => 'required|string',
                'created_date' => 'required|date',
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }
            /* refresh the courses if updated */
             Cache::forget("view_courses");
             
            $validatedData = $validator->validated();

            $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

            $course = Courses::create($validatedData);

            return response()->json(['status' => 201, 'message' => 'Course Created!', 'data' => $course]);

        }catch(\Throwable $th){
            return response()->json(['message' => $th->getMessage()] ,500);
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
            'created_by' => 'required|string',
            'created_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        /* refresh the courses if updated */
        Cache::forget("view_courses");

        $validatedData = $validator->validated();

        $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $course->update($validatedData);

        return response()->json(['status' => 200, 'message' => 'Course Updated!', 'data' => $course]);
    }

    function deleteCourses($id)
    {
        try{
            $course = Courses::find($id);

            if (!$course) {
                return response()->json(['message' => 'Course Not Found!'], 404);
            }

            /* refresh the courses if deleted */
             Cache::forget("view_courses");
             
            $course->delete();

            return response()->json(['message' => 'Course Deleted!'], 200);

        }catch(\Throwable $th){
            return response()->json(['message' => $th->getMessage()], 500 );
        }    
    }

    function viewDocuments()
    {       
        $cacheKey = 'view_document';

        $documents = Cache::remember($cacheKey, now()->addHours(1), function(){
            return Documents::select(
                    'id',
                    'user_id',
                    'document_name',
                    'document_description',
                    'file_format',
                    'due_date',
                    'created_by',
                    'created_date'
                )->with(['user'])->get();
         });

        return response()->json(['status' => 200, 'data' => $documents]);
    }

    function assignDocuments(Request $request)
    {
        try{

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

            /* re-fetch the request, if there's changes */
            Cache::forget('view_document');

            $document = Documents::create($validatedData);

            return response()->json(['message' => 'Document Created Successfully!', 'data' => $document], 201);

        }catch(Throwable $th){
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

         
        /* re-fetch the request, if there's changes */
        Cache::forget('view_document');

        $document->update($validatedData);

        return response()->json(['message' => 'Document Updated!', 'data' => $document], 200);
    }

    function deleteDocuments($id)
    {
        $document = Documents::find($id);

        if (!$document) {
            return response()->json(['status' => 404, 'message' => 'Document Not Found'], 404);
        }

        /* re-fetch the request, if there's changes */
        Cache::forget('view_document');

        $document->delete();

        return response()->json(['status' => 200, 'message' => 'Document Deleted']);
    }

    function viewSetDocuments()
    {
        try {
            $cacheKey = 'view_set_documents';
    
            $documents = Cache::remember($cacheKey, now()->addHours(1), function () {
                return SetDocuments::with(['teachingLoad', 'submittals', 'courses'])->get();
            });
    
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

        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'teaching_loads_id' => 'required',
            'course' => 'required|string|max:255',
            'document_name' => 'required|string|max:255',
            'document_description' => 'nullable|string',
            'file_format' => 'required|string|max:50',
            'due_date' => 'required|date_format:Y-m-d H:i:s',
            'assigned_by' => 'required|string', 
            'assigned_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()], 422);
        }

        $validatedData = $validator->validated();

        // Check if the document already exists
        $documentExists = SetDocuments::where('teaching_loads_id', $validatedData['teaching_loads_id'])
            ->where('document_name', $validatedData['document_name'])
            ->exists();

        if ($documentExists) {
            return response()->json(['message' => 'Document Already Assigned to Faculty!'], 400);
        }

        $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        /* re-fetch the request, if there's changes */
        Cache::forget('view_set_documents');

        $document = SetDocuments::create($validatedData);

        return response()->json([
            'message' => 'Document created successfully!',
            'data' => $document
        ], 201);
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

        /* re-fetch the request, if there's changes */
        Cache::forget('view_set_documents'); 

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

        /* re-fetch the request, if there's changes */
        Cache::forget('view_set_documents'); 

        $document->delete();

        return response()->json([
            'message' => 'Document deleted successfully'
        ], 200);
    }

    function viewSubmittals()
    { 
        $cacheKey = 'view_submittals';
     
        $submittals = Cache::remember($cacheKey, now()->addHours(1), function(){
            return Submittals::with(['user', 'setDocumentData'])->get(); 
        });

        return response()->json(['status' => 200, 'data' => $submittals]);
    }

    function approveSubmittals(Request $request, $id = 0)
    {
        try {
            $findId = Submittals::find($id);
            if ($findId) {

            /* re-fetch the request, if there's changes */
            Cache::forget('view_submittals');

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
                
                /* re-fetch the request, if there's changes */
                Cache::forget('view_submittals');

                $findId->resubmission_message = $request->resubmission_message;
                $findId->resubmission_date = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');
                $findId->status = 'resubmission';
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

                /* re-fetch the request, if there's changes */
                Cache::forget('admin_notification');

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

                /* re-fetch the request, if there's changes */
                Cache::forget('admin_notification');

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
        $cacheKey = "admin_notification";
        
        $SubmittedNotification = Cache::remember( $cacheKey, now()->addHours(1), function(){
            return Submittals::with('user', 'setDocumentData')
            ->select('id', 'document_id', 'user_id', 'status', 'submitted_date', 'document_name', 'document_path')
            ->where('status', 'submitted')
            ->where('flag', 'new')
            ->get();
        });
        

        $notifications = [
            'notifications' => [
                'submitted' =>  $SubmittedNotification
            ]
        ];

        return response()->json($notifications, 200);
    }

    public function Reminder()
    {
        try {

            $cacheKey = "reminder";
        
            $SubmittedReminder = Cache::remember( $cacheKey, now()->addHours(1), function(){
                return Submittals::with('user')
                    ->select('user_id', 'status', 'submitted_date', 'document_name', 'document_path')
                    ->where('status', 'submitted')
                    ->get();
            });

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
        $cacheKey = "view_privileges";
        
        $privileges = Cache::remember( $cacheKey, now()->addHours(1), function(){
             return Privileges::with(['user'])->get();
        });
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

            /* re-fetch the request, if there's changes */
            Cache::forget('view_privileges');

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
}
