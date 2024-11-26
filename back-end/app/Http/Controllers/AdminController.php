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

class AdminController
{
    public function reportsPerSemester()
    {
        try {
            $perSemester = Submittals::all();
    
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
    
            $pdf = Pdf::loadView('reports.report', compact('perSemester'));
            return $pdf->download('report.pdf');
        } catch (\Throwable $th) {
            return response()->json(['message' => $th->getMessage()], 500);
        }
    }
    

    public function reportsPerDocument()
    {
        try{
            $document = TeachingLoad::all(); 
            $pdf = Pdf::loadView('reports.report', compact('document'));
            return $pdf->download('report.pdf');
        }catch(\Throwable $th){
            return response()->json(['message' => $th->getMessage()],500);
        }
    }

    public function reportsPerNotCompleted()
    {
    try {
        $notYetCompleted = SetDocuments::with(['teachingLoad', 'submittals' => function($query) {
            $query->where(function($q) {
                $q->where('status', '')
                  ->orWhere('status', 'submitted');
            });
        }])->get();
        

       $pdf = Pdf::loadView('reports.report', compact('notYetCompleted'));
       return $pdf->download("report.pdf");

    } catch (\Throwable $th) {
        return response()->json(['message'  => $th->getMessage()], 500);
    }
}

    function documentInComplete(){
        $submittals = SetDocuments::with(['teachingLoad', 'submittals' => function($query) {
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
    
        $total_assigned_documents = SetDocuments::groupBy('course')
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
        
        $get_submittals_summary = Submittals::groupBy('course_code')
            ->select('course_code', DB::raw('COALESCE(count(*), 0) as total'))
            ->where('user_id', $get_user_id) 
            ->pluck('total', 'course_code');

        $sample = Submittals::where('user_id', $get_user_id)->get();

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
        $data = User::select('id', 'firstname', 'lastname', 'email')->where('role', 'faculty_member')->get();

        return response()->json(['status' => 200, 'data' => $data]);
    }

    public function fetchCurrentUser()
    {
        // Find user by ID
        $user = Auth::user();
                
        // Check if user exists
        if ($user) {
            return response()->json([
                'status' => 200,
                'message' => 'User found',
                'data' => $user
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
        $data = User::with('user_credentials')->select(
            // 'attached_image',
            'id',
            'firstname',
            'lastname',
            'middlename',
            'gender',
            'email',
            'role',
            'department'
        )->get();

        return response()->json(['status' => 200, 'data' => $data], 200);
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

                // 'civil_status' => 'nullable|string',
                // 'nationality' => 'nullable|string',
                // 'religion' => 'nullable|string',
                // 'date_of_birth' => 'nullable|date',
                // 'place_of_birth' => 'nullable|string',
                // 'residency' => 'nullable|string'
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }

            $validatedData = $validator->validated();

            if (isset($validatedData['password'])) {
                $validatedData['password'] = Hash::make($validatedData['password']);
            }

            $user->update($validatedData);

            // TeachingLoad::where('user_id', $user->id)->update([
            //     'email' => $validatedData['email'],
            // ]);

            // $UserCredentialModel = UserCredentials::where('user_id', $id)->first();

            // $credentialsData = [
            //     'civil_status' => $validatedData['civil_status'] ?? null,
            //     'nationality' => $validatedData['nationality'] ?? null,
            //     'religion' => $validatedData['religion'] ?? null,
            //     'date_of_birth' => $validatedData['date_of_birth'] ?? null,
            //     'place_of_birth' => $validatedData['place_of_birth'] ?? null,
            //     'residency' => $validatedData['residency'] ?? null,
            // ];

            // $credentialsData = array_filter($credentialsData);

            // if ($UserCredentialModel) {
            //     if (!empty($credentialsData)) {
            //         $UserCredentialModel->update($credentialsData);
            //     }
            // } else {
            //     if (!empty($credentialsData)) {
            //         UserCredentials::create(array_merge(['user_id' => $id], $credentialsData));
            //     }
            // }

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
        $teachingLoads = TeachingLoad::with("users")
            ->select('id', 'user_id', 'course')
            ->get();

        return response()->json(['status' => 200, 'data' => $teachingLoads]);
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
        $teachingLoad = TeachingLoad::find($id);

        if (!$teachingLoad) {
            return response()->json(['status' => 404, 'message' => 'Teaching Load Not Found'], 404);
        }

        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'course' => 'required|string|max:255',
            'course_description' => 'required|string',
            'assigned_by' => 'required|string',
            'assigned_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }
        $validatedData = $validator->validated();

        $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $teachingLoad->update($validatedData);

        return response()->json(['status' => 200, 'message' => 'Teaching Load Updated', 'data' => $teachingLoad]);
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
    {   // Retrieve specific columns from the courses table
        $courses = Courses::select(
            'id',
            'course_code',
            'course_description',
            'created_by',
            'created_date'
        )->get();

        return response()->json(['status' => 200, 'data' => $courses]);
    }

    function assignCourses(Request $request)
    {
        try{    
            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id', 
                'course_code' => 'required|string|max:255|unique:Courses',
                'course_description' => 'required|string',
                'created_by' => 'required|string',
                'created_date' => 'required|date',
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }
            $validatedData = $validator->validated();

            $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

            $course = Courses::create($validatedData);

            return response()->json(['status' => 201, 'message' => 'Course Created', 'data' => $course]);

        }catch(\Throwable $th){
            return response()->json(['message' => $th->getMessage()] ,500);
        }
    }

    function updateCourses(Request $request, $id)
    {
        $course = Courses::find($id);

        if (!$course) {
            return response()->json(['status' => 404, 'message' => 'Course Not Found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'course_code' => 'required|string|max:255',
            'course_description' => 'required|string',
            'created_by' => 'required|string',
            'created_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $validatedData = $validator->validated();

        $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        $course->update($validatedData);

        return response()->json(['status' => 200, 'message' => 'Course Updated', 'data' => $course]);
    }

    function deleteCourses($id)
    {
        $course = Courses::find($id);

        if (!$course) {
            return response()->json(['status' => 404, 'message' => 'Course Not Found'], 404);
        }

        $course->delete();

        return response()->json(['status' => 200, 'message' => 'Course Deleted']);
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
        try{

            // Validate the incoming request data
            $validator = Validator::make($request->all(), [
                'user_id' => 'required|exists:users,id', // Ensure the user_id exists in users table
                'document_name' => 'required|string|unique:Documents|max:255',
                'document_description' => 'required|string',
                'file_format' => 'required|string',
                'due_date' => 'required|date',
                'created_by' => 'required|string', // Ensure created_by user exists
                'created_date' => 'required|date',
            ]);

            // Handle validation errors
            if ($validator->fails()) {
                return response()->json(['message' => $validator->errors()], 422);
            }

            $validatedData = $validator->validated();

            $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');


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

        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'document_name' => 'required|string|max:255',
            'document_description' => 'required|string',
            'file_format' => 'required|string',
            'due_date' => 'required|date',
            'created_by' => 'required|string',
            'created_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }
        $validatedData = $validator->validated();

        $validatedData['created_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        // Update the document
        $document->update($validatedData);

        return response()->json(['status' => 200, 'message' => 'Document Updated', 'data' => $document]);
    }

    function deleteDocuments($id)
    {
        $document = Documents::find($id);

        if (!$document) {
            return response()->json(['status' => 404, 'message' => 'Document Not Found'], 404);
        }

        // Delete the document
        $document->delete();

        return response()->json(['status' => 200, 'message' => 'Document Deleted']);
    }

    function viewSetDocuments()
    {
        try {
            $documents = SetDocuments::with(['teachingLoad', 'submittals'])->get();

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

        // Handle validation errors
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

        // Create the document
        $document = SetDocuments::create($validatedData);

        return response()->json([
            'message' => 'Document created successfully!',
            'data' => $document
        ], 201);
    }

    function updateSetDocuments(Request $request, $id)
    { // Validate the incoming request data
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

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Find the document to update
        $document = SetDocuments::find($id);

        if (!$document) {
            return response()->json(['message' => 'Document not found'], 404);
        }
        $validatedData = $validator->validated();

        $validatedData['assigned_date'] = Carbon::now('Asia/Manila')->format('Y-m-d H:i:s');

        // Update the document with the new data
        $document->update($validatedData);

        return response()->json([
            'message' => 'Document updated successfully',
            'data' => $document
        ], 200);
    }

    function deleteSetDocuments($id)
    { // Find the document by its ID
        $document = SetDocuments::find($id);

        if (!$document) {
            return response()->json(['message' => 'Document not found'], 404);
        }

        // Delete the document
        $document->delete();

        return response()->json([
            'message' => 'Document deleted successfully'
        ], 200);
    }

    function viewSubmittals()
    { // Fetch all submittals along with the relationships
        $submittals = Submittals::with(['user', 'setDocumentData'])->get();  // Assuming a 'user' relationship exists
        return response()->json(['status' => 200, 'data' => $submittals]);
    }

    /*-- -- -- nasa (FacultyController) na ito, pero comment-out ko lang baka magamit mo pa erp
    function assignSubmittals(Request $request)
    { // Validate the incoming request data
        // $validator = Validator::make($request->all(), [
        //     'user_id' => 'required|exists:users,id',  // Optional update of user
        //     'submitted_by' => 'required|exists:users,id',
        //     'document_name' => 'required|string|max:255',
        //     'document_path' => 'required|string|max:255',
        //     'submitted_date' => 'required|date',
        //     'status' => 'required|in:submitted,resubmission,approved',  // Consider ENUM for controlled values
        //     'flag' => 'required|in:new,old',
        // ]);

        // // Handle validation errors
        // if ($validator->fails()) {
        //     return response()->json($validator->errors(), 422);
        // }

        // // Create a new submittal entry
        // $submittal = Submittals::create($validator->validated());

        // return response()->json([
        //     'message' => 'Submittal created successfully',
        //     'data' => $submittal
        // ], 201);

        dd($request->all());

        try {
            // Validate the incoming request
            $request->validate([
                'user_id' => 'required|exists:users,id',
                'submitted_by' => 'required|in:faculty_member',
                'course_code' => 'required|string',
                'status' => 'required|in:submitted,resubmission,approved',
                'flag' => 'required|in:new,old',
                'file' => 'required|mimes:jpeg,pdf,doc,docx|max:10240',
            ]);

            // Handle file upload
            if ($request->hasFile('file')) {
                $file = $request->file('file');
                $filename = time() . '_' . $file->getClientOriginalName();
                $filePath = $file->storeAs('public/documents', $filename);

                // Save file details to the database
                $submittal = Submittals::create([
                    'user_id' => $request->user_id,
                    'submitted_by' => $request->submitted_by,
                    'document_name' => $filename,
                    'document_path' => $filePath,
                    'mime_type' => $file->getMimeType(),
                    'size' => $file->getSize(),
                    'submitted_date' => Carbon::now('Asia/Manila')->format('Y-m-d H:i:s'),
                    'status' => $request->status,
                    'flag' => $request->flag,
                ]);

                return response()->json([
                    'message' => 'File uploaded successfully!',
                    'data' => $submittal
                ], 201);
            }

            return response()->json(['message' => 'No file uploaded'], 400);
        } catch (\Exception $e) {
            // Log the exception for debugging
            Log::error('File upload failed: ' . $e->getMessage());
            return response()->json(['message' => 'An error occurred while uploading the file', 'error' => $e->getMessage()], 500);
        }
    }

    function updateSubmittals(Request $request, $id)
    { // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',  // Optional update of user
            'submitted_by' => 'required|exists:users,id',
            'document_name' => 'required|string|max:255',
            'document_path' => 'required|string|max:255',
            'submitted_date' => 'required|date',
            'status' => 'required|in:submitted,resubmission,approved',  // Consider ENUM for controlled values
            'flag' => 'required|in:new,old',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Find the submittal to update
        $submittal = Submittals::find($id);

        if (!$submittal) {
            return response()->json(['message' => 'Submittal not found'], 404);
        }

        // Update the submittal with new data
        $submittal->update($validator->validated());

        return response()->json([
            'message' => 'Submittal updated successfully',
            'data' => $submittal
        ], 200);
    }

    function deleteSubmittals($id)
    { // Find the submittal by its ID
        $submittal = Submittals::find($id);

        if (!$submittal) {
            return response()->json(['message' => 'Submittal not found'], 404);
        }

        // Delete the submittal
        $submittal->delete();

        return response()->json([
            'message' => 'Submittal deleted successfully'
        ], 200);
    }
    -- -- --*/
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
        $SubmittedNotification = Submittals::with('user', 'setDocumentData')
            ->select('id', 'document_id', 'user_id', 'status', 'submitted_date', 'document_name', 'document_path')
            ->where('status', 'submitted')
            ->where('flag', 'new')
            ->get();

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


    // function assignPrivileges(Request $request)
    // { // Validate the incoming request data
    //     $validator = Validator::make($request->all(), [
    //         'user_id' => 'required|exists:users,id',  // Optional update of user
    //         'privilege' => 'required|string|max:255',
    //         'role' => 'required|in:admin_department_chair,admin_secretary,faculty_member',
    //         'assigned_by' => 'required|exists:users,role',
    //     ]);

    //     // Handle validation errors
    //     if ($validator->fails()) {
    //         return response()->json(['message' => $validator->errors()], 422);
    //     }

    //     // Create a new privilege entry
    //     $privilege = Privileges::create([
    //         'user_id' => $request->user_id,
    //         'privilege' => $request->privilege,
    //         'role' => $request->role,
    //         'assigned_by' => $request->assigned_by,
    //         'assigned_date' => Carbon::now('Asia/Manila')->format('Y-m-d H:i:s'),
    //     ]);

    //     return response()->json([
    //         'message' => 'Privilege created successfully',
    //         'data' => $privilege
    //     ], 201);
    // }

    // function deletePrivileges(Request $request)
    // { // Find the privilege by its ID
    //     $privilege = Privileges::where('privilege', $request->privilege)
    //                             ->where('role', $request->role)
    //                             ->first();

    //     if (!$privilege) {
    //         return response()->json(['message' => 'Privilege not found'], 404);
    //     }

    //     // Delete the privilege
    //     $privilege->delete();

    //     return response()->json([
    //         'message' => 'Privilege deleted successfully'
    //     ], 200);
    // }
}
