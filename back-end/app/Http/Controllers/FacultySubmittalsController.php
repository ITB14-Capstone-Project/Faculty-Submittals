<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use App\Models\FacultySubmittals;
use App\Models\AssignedLoads;

class FacultySubmittalsController
{
    function viewSubmittals(){
        $model = DB::select("SELECT C.id , C.facultyId, A.firstName, A.lastName, C.documentLoad, D.document,B.documentDescription, B.requiredFileName, B.dueDate, B.createdBy, C.remarks, 
                             B.created_at 
                             from users as A
                             JOIN assigned_loads as C
                             ON A.id = C.facultyId 
                             JOIN teacher_loads as B 
                             ON C.documentLoad = B.documentLoad
                             LEFT JOIN faculty_submittals as D  
                             ON C.documentLoad = D.documentLoad          
                            ");
        return response()->json(['status' => 200 , 'facultySubmittals' => $model] , 200);
    }



    function submitFacultyDocument(Request $request){
        try{

            $validator = Validator::make($request->all(), [
                'facultyId' => 'required|exists:assigned_loads',
                'documentLoad' => 'required|exists:assigned_loads',
                'document' => 'required|mimes:pdf|max:2048',
                'documentDescription' => 'required',    
                'flag' => 'required|in:New,Updated,Resubmission'
            ]);

            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422); 
            }

            $folder = $request->input('documentLoad');

            $findIdFaculty= AssignedLoads::where('facultyId', $request->input('facultyId'))->first();

            if($findIdFaculty){

                $findIdFaculty->remarks = 'submitted';
                $findIdFaculty->save();

                FacultySubmittals::create([
                    'facultyId' => $request->input('facultyId'),
                    'documentLoad' => $request->input('documentLoad'),
                    'document' => $request->file('document')->store($folder , 'public'),
                    'documentDescription' => $request->input('documentDescription'),
                    'flag' => 'New'
                ]);
                return response()->json(['status' => 200, 'message' => 'successfully added!'] , 200);
            }
    

        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()] , 500);
        }
    }
}
