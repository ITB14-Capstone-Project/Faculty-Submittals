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
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;

class AdminController
{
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

        if ($currentUser && Hash::check($request->password, $currentUser->password)) {
            return response()->json(['status' => 200, 'data' => $currentUser], 200);
        } else {
            return response()->json(['status' => 401, 'message' => 'Wrong Password or Email'], 401);
        }
    }

    function fetchFacultyUsers()
    {
        $data = User::select('id', 'firstname', 'lastname', 'email')->where('role', 'faculty_member')->get();

        return response()->json(['status' => 200, 'data' => $data]);
    }

    public function fetchCurrentUser($id)
    {
        // Find user by ID
        $user = User::find($id);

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
        $data = User::select(
            'id',
            'firstname',
            'lastname',
            'middlename',
            'gender',
            'email',
            'role'
        )->get();

        return response()->json(['status' => 200, 'data' => $data], 200);
    }

    function assignUsers(Request $request)
    {
        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'attached_image' => 'nullable|string',
            'firstname' => 'required|string|max:255',
            'lastname' => 'required|string|max:255',
            'middlename' => 'nullable|string|max:255',
            'gender' => 'required|in:male,female',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Hash the password
        $validatedData = $validator->validated();
        $validatedData['password'] = Hash::make($validatedData['password']);

        // Create a new user
        $user = User::create($validatedData);

        return response()->json(['status' => 201, 'data' => $user]);
    }


    function updateUsers(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            return response()->json(['status' => 404, 'message' => 'User not found'], 404);
        }

        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'attached_image' => 'nullable|string',
            'firstname' => 'required|string|max:255',
            'lastname' => 'required|string|max:255',
            'middlename' => 'nullable|string|max:255',
            'gender' => 'required|in:male,female',
            'email' => 'required|email|unique:users,email,' . $id, // Ignore the current user's email
            'password' => 'nullable|string|min:8',
            'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if (isset($validator['password'])) {
            $validator['password'] = Hash::make($validator['password']);
        }

        $user->update($validator->validated());

        return response()->json(['status' => 200, 'data' => $user]);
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
            ->select('id', 'user_id','course')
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
            'assigned_by' => 'required|exists:users,role', // Ensure the user assigning the course exists
            'assigned_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $validatedData = $validator->validated();

        $boolCourseAndEmailExist = TeachingLoad::where('email', $request->email)
                        ->where('course', $request->course)                    
                        ->exists();

        if($boolCourseAndEmailExist){
            return response()->json(['message' =>'Teaching Load exist to faculty already!'],400);
        }

        $teachingLoad = TeachingLoad::create($validatedData);

        return response()->json(['status' => 201, 'message' => 'Teaching Load Created', 'data' => $teachingLoad],201);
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
            'assigned_by' => 'required|exists:users,role',
            'assigned_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $teachingLoad->update($validator->validated());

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
        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id', // Ensure the user_id exists in users table
            'course_code' => 'required|string|max:255',
            'course_description' => 'required|string',
            'created_by' => 'required|exists:users,role', // Ensure created_by user exists
            'created_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Create a new course
        $course = Courses::create($validator->validated());

        return response()->json(['status' => 201, 'message' => 'Course Created', 'data' => $course]);
    }

    function updateCourses(Request $request, $id)
    {
        $course = Courses::find($id);

        if (!$course) {
            return response()->json(['status' => 404, 'message' => 'Course Not Found'], 404);
        }

        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
            'course_code' => 'required|string|max:255',
            'course_description' => 'required|string',
            'created_by' => 'required|exists:users,role',
            'created_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Update the course
        $course->update($validator->validated());

        return response()->json(['status' => 200, 'message' => 'Course Updated', 'data' => $course]);
    }

    function deleteCourses($id)
    {
        $course = Courses::find($id);

        if (!$course) {
            return response()->json(['status' => 404, 'message' => 'Course Not Found'], 404);
        }

        // Delete the course
        $course->delete();

        return response()->json(['status' => 200, 'message' => 'Course Deleted']);
    }

    function viewDocuments()
    {        // Retrieve all documents with their related user who created them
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

        return response()->json(['status' => 200, 'data' => $documents ]);
    }

    function assignDocuments(Request $request)
    {
        // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id', // Ensure the user_id exists in users table
            'document_name' => 'required|string|max:255',
            'document_description' => 'required|string',
            'file_format' => 'required|string',
            'due_date' => 'required|date',
            'created_by' => 'required|exists:users,role', // Ensure created_by user exists
            'created_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Create a new document
        $document = Documents::create($validator->validated());

        return response()->json(['status' => 201, 'message' => 'Document Created', 'data' => $document]);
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
            'created_by' => 'required|exists:users,role',
            'created_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Update the document
        $document->update($validator->validated());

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
        $documents = SetDocuments::with(['teachingLoad','submittals'])->get();
        return response()->json(['status' => 200 ,'data' => $documents],200);
    }

    function assignedDocuments(Request $request)
    {
        $data = SetDocuments::with(['teachingLoad','submittals'])->select('teaching_loads_id','course', 'id','document_name', 'document_description', 'file_format', 'due_date', 'assigned_by', 'assigned_date')->where('course', $request->course)->get();

        return response()->json(['status' => 200, 'data' => $data],200);
    }

    function assignSetDocuments(Request $request)
    { // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'teaching_loads_id' => 'required|exists:teaching_loads,id',
            'course' => 'required|string|max:255',
            'document_name' => 'required|string|max:255',
            'document_description' => 'nullable|string',
            'file_format' => 'required|string|max:50',
            'due_date' => 'required|date',
            'assigned_by' => 'required|exists:users,role',
            'assigned_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $boolDocumentsAndCourseExist = SetDocuments::where('teaching_loads_id', $request->teaching_loads_id)
                        ->where('course', $request->course)                    
                        ->exists();

        if($boolDocumentsAndCourseExist){
            return response()->json(['message' =>'Document Already Assigned to Faculty!'],400);
        }
        // Create a new document entry
        $document = SetDocuments::create($validator->validated());

        return response()->json([
            'message' => 'Document created successfully',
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
            'assigned_by' => 'required|exists:users,role',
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

        // Update the document with the new data
        $document->update($validator->validated());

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
                    'submitted_date' => Carbon::now(),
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
    function approveSubmittals($id = 0){

        $findId = Submittals::find($id);

        if($findId){

            $findId->status = 'approved' ;
            $findId->save();

            return response()->json(['message' => 'Successfully Approved!'] , 200);
        } else {
            return;
        }
    }

    function resubmitSubmittals($id = 0){
        $findId = Submittals::find($id);

        if($findId){
            
            $findId->status = 'resubmission';
            $findId->save();

            return response()->json(['message' => 'Resubmitted Successfully!'] , 200);
        } else {
            return;
        }
    }

    function viewPrivileges()
    { // Fetch all privileges with optional user relationship
        $privileges = Privileges::with(['user'])->get();  // Assuming a 'user' relationship exists
        return response()->json(['status' => 200, 'data' => $privileges]);
    }

    function assignPrivileges(Request $request)
    { // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',  // Optional update of user
            'privilege' => 'required|string|max:255',
            'role' => 'required|in:admin_department_chair,admin_secretary,faculty_member',
            'assigned_by' => 'required|exists:users,role',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()], 422);
        }

        // Create a new privilege entry
        $privilege = Privileges::create([
            'user_id' => $request->user_id,
            'privilege' => $request->privilege,
            'role' => $request->role,
            'assigned_by' => $request->assigned_by,
            'assigned_date' => Carbon::now(),
        ]);

        return response()->json([
            'message' => 'Privilege created successfully',
            'data' => $privilege
        ], 201);
    }

    function updatePrivileges(Request $request, $id)
    { // Validate the incoming request data
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',  // Optional update of user
            'privilege' => 'required|string|max:255',
            'role' => 'required|in:admin_dean,admin_department_chair,admin_secretary,faculty_member',
            'assigned_by' => 'required|exists:users,role',
            'assigned_date' => 'required|date',
        ]);

        // Handle validation errors
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Find the privilege to update
        $privilege = Privileges::find($id);

        if (!$privilege) {
            return response()->json(['message' => 'Privilege not found'], 404);
        }

        // Update the privilege with new data
        $privilege->update($validator->validated());

        return response()->json([
            'message' => 'Privilege updated successfully',
            'data' => $privilege
        ], 200);
    }

    function deletePrivileges($id)
    { // Find the privilege by its ID
        $privilege = Privileges::find($id);

        if (!$privilege) {
            return response()->json(['message' => 'Privilege not found'], 404);
        }

        // Delete the privilege
        $privilege->delete();

        return response()->json([
            'message' => 'Privilege deleted successfully'
        ], 200);
    }
}
