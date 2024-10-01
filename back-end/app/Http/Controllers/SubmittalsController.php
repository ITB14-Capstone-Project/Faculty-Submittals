<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

use App\Models\Documents;
use App\Models\Submittals;

class SubmittalsController 
{  
    function submitFaculty(Request $request) {
        try{

            $get_user_id = $request->input('user_id');
            $get_course_code = $request->input('document_name');
            $get_formatted_submitted_date = Carbon::Now();

            /* che-check if may nag-exist sa Documents table and user_id at document_name */
            $validator = Validator::make($request->all(),[
                'user_id' => 'required|exists:Documents',
                'document_name' => 'required|exists:Documents',
            ]);

            if($validator->fails()){
                return response()->json(['message' => $validator->messages()], 422);
            }
            

            $file = $request->file('file');
            
            Submittals::create([
                'user_id' =>  $get_user_id,
                'submitted_by' => 'faculty_member',
                'course_code' =>  $get_course_code,
                'document_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getClientOriginalExtension(),
                'size' => filesize($file) ,
                'submitted_date' => $get_formatted_submitted_date->Format('Y-m-d'),
                'document_path' => $request->file('file')->store( $get_user_id . '/' . $get_course_code , 'public' ) ,
                'status' => 'submitted',
                'flag' => 'new',
            ]);
            
        
            return response()->json(['message' => 'Successfully Submitted!',   ], 200);
            
        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    
    }

    function resubmitFaculty(Request $request, $id = 0) {
        try{
           
            $get_user_id = $request->input('user_id');

            $get_existing_document_path = Submittals::find($id);

            $get_course_code = $request->input('document_name');
            $get_formatted_submitted_date = Carbon::Now();
            
            /* che-check if may nag-exist sa Documents table and user_id at document_name */
            $validator = Validator::make($request->all(),[
                'user_id' => 'required|exists:Documents',
                'document_name' => 'required|exists:Documents',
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
                    'document_name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientOriginalExtension(),
                    'size' => filesize($file) ,
                    'submitted_date' => $get_formatted_submitted_date->Format('Y-m-d'),
                    'document_path' => $request->file('file')->store( $get_user_id . '/' . $get_course_code , 'public' ) ,
                    'status' => 'submitted',
                    'flag' => 'old',
                ]);

                return response()->json(['message' => 'Successfully Submitted!' ], 200);
            } 

            
        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    
    }
}
