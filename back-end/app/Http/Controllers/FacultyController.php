<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

use App\Models\Documents;
use App\Models\Submittals;

class FacultyController 
{  
    function submitFaculty(Request $request) {
        try{

            $get_user_id = $request->input('id');
            $get_document_id = $request->input('document_id');
            $get_course_code = $request->input('course');
            $get_formatted_submitted_date = Carbon::now('Asia/Manila');

            $file = $request->file('file');
            
            Submittals::create([
                'user_id' =>  $get_user_id,
                'submitted_by' => 'faculty_member',
                'course_code' =>  $get_course_code,
                'document_id' =>  $get_document_id,
                'document_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getClientOriginalExtension(),
                'size' => filesize($file) ,
                'submitted_date' => $get_formatted_submitted_date->Format('Y-m-d H:i:s'),
                'document_path' => $request->file('file')->store( $get_user_id . '/' . $get_course_code , 'public' ) ,
                'status' => 'submitted',
                'flag' => 'new',
            ]);
            
        
            return response()->json(['message' => 'Successfully Submitted!' ], 201);
            
        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    
    }

    function resubmitFaculty(Request $request, $id = 0) {
        try{
           
            $get_user_id = $request->input('id');
            $get_document_id = $request->input('document_id');
            $get_course_code = $request->input('course');
            $get_existing_document_path = Submittals::find($id);
            $get_formatted_submitted_date = Carbon::now('Asia/Manila');
            
            /* che-check if may nag-exist sa Documents table and user_id at document_name */
            $validator = Validator::make($request->all(),[
                'id' => 'required|exists:users',
                'course' => 'required|exists:teaching_loads',
            ]);

            if($validator->fails()){
                return response()->json(['message' => $validator->messages()], 422);
            }
            

            $file = $request->file('file');
            

            if(Storage::disk('public')->exists($get_existing_document_path->document_path)){
                Storage::disk('public')->delete($get_existing_document_path->document_path);
            }

            if($get_existing_document_path){
                $get_existing_document_path->update([
                    'user_id' =>  $get_user_id,
                    'submitted_by' => 'faculty_member',
                    'course_code' =>  $get_course_code,
                    'document_id' =>  $get_document_id,
                    'document_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientOriginalExtension(),
                    'size' => filesize($file) ,
                    'submitted_date' => $get_formatted_submitted_date->Format('Y-m-d H:i:s'),
                    'document_path' => $request->file('file')->store( $get_user_id . '/' . $get_course_code , 'public' ) ,
                    'status' => 'submitted',
                ]);

                return response()->json(['message' => 'Successfully Submitted!' ], 200);
            } 

            
        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    
    }

    public function facultyNotified($id = 0) {
        try{
            $model = Submittals::find($id);
            // $model->flag = 'old';
            // $model->save();

            return response()->json([ 'data' => $model ],200);

        }catch(\Throwable $th){
            return response()->json([ 'error' => $th->getMessage() ],500);
        }
    }
}
