<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

use App\Models\SetDocuments;
use App\Models\TeachingLoad;
use App\Models\Documents;
use App\Models\Submittals;

class FacultyController
{
    public function submitFaculty(Request $request)
    {
        // Start a transaction to ensure atomic operations
        DB::beginTransaction();
    
        try {
            // Fetch input data from the request
            $get_user_id = $request->input('id');
            $get_document_id = $request->input('document_id');
            $get_course_code = $request->input('course');
            $get_formatted_submitted_date = Carbon::now('Asia/Manila');
            $file = $request->file('file');
    
            // Get the required file extension format for the document
            $getRequiredExtension = SetDocuments::where('id', $get_document_id)
                ->value("file_format");
    
            // Validate the file input
            $validator = Validator::make($request->all(), [
                'file' => 'required|max:51200|mimes:' . $getRequiredExtension,
            ]);
    
            if ($validator->fails()) {
                // Return validation errors if they fail
                return response()->json(['error' => $validator->messages()], 422);
            }
    
            // Retrieve the document name from the database
            $document_name = SetDocuments::select('document_name')
                ->where('id', $get_document_id)
                ->first();
    
            // Fetch all submittals related to the document and course code
            $multiple_submittals = SetDocuments::select('id', 'user_id')
                ->where('document_name', $document_name->document_name)
                ->where('course', $get_course_code)
                ->get();
    
            // Loop through the submittals and create a submission record for each
            foreach ($multiple_submittals as $submittals) {
                // Create a new submission record in the Submittals table
                Submittals::create([
                    'user_id' =>  $submittals->user_id,
                    'submitted_by' => 'faculty_member',
                    'course_code' =>  $get_course_code,
                    'document_id' =>  $submittals->id,
                    'document_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientOriginalExtension(),
                    'size' => filesize($file),
                    'submitted_date' => $get_formatted_submitted_date->format('Y-m-d H:i:s'),
                    'document_path' => $request->file('file')->store($submittals->user_id . '/' . $get_course_code, 'public'),
                    'status' => 'submitted',
                ]);
    
                // Update the SetDocuments model to mark the document as submitted
                // $submittals->update(['is_submitted' => true]);
            }
    
            // Commit the transaction if everything is successful
            DB::commit();
    
            return response()->json(['message' => 'Successfully Submitted!'], 201);
        } catch (\Throwable $th) {
            // Rollback the transaction in case of an error
            DB::rollback();
    
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    function resubmitFaculty(Request $request, $id = 0)
    {
        DB::beginTransaction();

        try {
            $get_user_id = $request->input('id');
            $get_document_id = $request->input('document_id');
            $get_course_code = $request->input('course');
            $get_formatted_submitted_date = Carbon::now('Asia/Manila');

            $getRequiredExtension = SetDocuments::where('id', $request->document_id)
                ->value("file_format");

            $validator = Validator::make($request->all(), [
                'id' => 'required|exists:users',
                'course' => 'required|exists:teaching_loads',
                'file' => 'required|max:51200|mimes:' . $getRequiredExtension,
            ]);

            if ($validator->fails()) {
                return response()->json(['message' => $validator->messages()], 422);
            }

            // Find the existing submittal entry
            $get_existing_document_path = Submittals::find($id);

            if ($get_existing_document_path) {
                // Delete the old file if it exists
                if (Storage::disk('public')->exists($get_existing_document_path->document_path)) {
                    Storage::disk('public')->delete($get_existing_document_path->document_path);
                }

                $file = $request->file('file');

                // Update the existing submittal with the new file and status
                $get_existing_document_path->update([
                    'user_id' =>  $get_user_id,
                    'submitted_by' => 'faculty_member',
                    'course_code' =>  $get_course_code,
                    'document_id' =>  $get_document_id,
                    'document_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientOriginalExtension(),
                    'size' => filesize($file),
                    'submitted_date' => $get_formatted_submitted_date->Format('Y-m-d H:i:s'),
                    'document_path' => $request->file('file')->store($get_user_id . '/' . $get_course_code, 'public'),
                    'status' => 'submitted',
                ]);


                $models = SetDocuments::all();

                if ($models->isEmpty()) {
                    return 'No documents found';
                }

                foreach ($models as $model) {
                    if ((string)$get_course_code === (string)$model->course) {
                        $model->is_submitted = "true";
                        $model->save();
                    }
                }


                DB::commit();
                return response()->json(['message' => 'Successfully Resubmitted!'], 200);
            } else {
                DB::rollback();
                return response()->json(['error' => 'Submission not found.'], 404);
            }
        } catch (\Throwable $th) {
            DB::rollback();
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function setDocumentsNotified($id = 0)
    {
        try {
            $model = SetDocuments::find($id);

            if (!$model) {
                return response()->json(['message' => 'not found!'], 404);
            }
            $model->flag = 'old';
            $model->save();

            return response()->json(['data' => $model], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function teachingLoadNotified($id = 0)
    {
        try {
            $model = TeachingLoad::find($id);

            if (!$model) {
                return response()->json(['message' => 'not found!'], 404);
            }
            $model->flag = 'old';
            $model->save();

            return response()->json(['data' => $model], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function resubmitCommentsNotified($id = 0)
    {
        try {
            $model = Submittals::find($id);

            if (!$model) {
                return response()->json(['message' => 'not found!'], 404);
            }
            $model->flag = 'old';
            $model->save();

            return response()->json(['data' => $model], 200);
        } catch (\Throwable $th) {
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function Notifications(Request $request)
    {

        $IfUserExists = TeachingLoad::selectRaw('user_id')
            ->where('user_id', $request->user_id)->first();

        if ($IfUserExists) {

            $TeachingLoadNotification = TeachingLoad::select('id', 'user_id', 'course', 'assigned_by', 'course_description', 'assigned_date')
                ->where('flag', 'new')
                ->where('user_id',  $IfUserExists->user_id)
                ->get();

            $DocumentsNotification = SetDocuments::with('teachingLoad')
                ->select('id', 'teaching_loads_id', 'assigned_by', 'document_name', 'document_description', 'assigned_date')
                ->where('flag', 'new')
                ->whereHas('teachingLoad', function ($query) use ($IfUserExists) {
                    $query->where('user_id',  $IfUserExists->user_id);
                })
                ->distinct()
                ->get();

            $resubmissionNotification = Submittals::with('setDocumentData')
                ->select('id', 'course_code', 'document_id', 'document_name', 'resubmission_message', 'resubmission_date')
                ->where('status', 'resubmission')
                ->where('flag', 'new')
                ->where('user_id', $IfUserExists->user_id)
                ->get();

            $notifications = [
                'user_id' => $IfUserExists->user_id,
                'notifications' => [
                    'teaching_load' => $TeachingLoadNotification,
                    'set_documents' => $DocumentsNotification,
                    'submittals_resubmission' => $resubmissionNotification
                ]
            ];


            return response()->json($notifications, 200);
        } else {

            $notifications = [
                'user_id' => [],
                'notifications' =>
                [
                    'teaching_load' => [],
                    'set_documents' => [],
                    'remind_to_submit' => [],
                    'document_comment' => []
                ]
            ];

            return response()->json($notifications, 200);
        }
    }

    public function Reminder(Request $request)
    {

        try {

            $IfUserExists = TeachingLoad::selectRaw('user_id')
                ->where('user_id', $request->user_id)->first();

            if ($IfUserExists) {
                $TeachingLoadReminder = TeachingLoad::select('user_id', 'assigned_by', 'course_description', 'assigned_date')
                    ->where('user_id',  $IfUserExists->user_id)
                    ->get();

                $DocumentsReminder = SetDocuments::with('teachingLoad')
                    ->select('teaching_loads_id', 'assigned_by', 'document_description', 'assigned_date')
                    ->whereHas('teachingLoad', function ($query) use ($IfUserExists) {
                        $query->where('user_id',  $IfUserExists->user_id);
                    })
                    ->distinct()
                    ->get();

                $resubmissionNotification = Submittals::with(['user', 'setDocumentData'])
                    ->select('id', 'user_id', 'document_id', 'document_name', 'resubmission_message', 'resubmission_date')
                    ->where('status', 'resubmission')
                    ->where('user_id', $IfUserExists->user_id)
                    ->get();


                $reminder = [
                    'user_id' => $IfUserExists->user_id,
                    'reminder' => [
                        'teaching_load' => $TeachingLoadReminder,
                        'set_documents' => $DocumentsReminder,
                        'submittals_resubmission' => $resubmissionNotification
                    ]
                ];


                return response()->json($reminder, 200);
            } else {

                $reminder = [
                    'user_id' => [],
                    'reminder' =>
                    [
                        'teaching_load' => [],
                        'set_documents' => [],
                        'submittals_resubmission' => []
                    ]
                ];

                return response()->json($reminder, 200);
            }
        } catch (\Throwable $th) {
            return response()->json(['errors' => $th->getMessage()], 500);
        }
    }
}
