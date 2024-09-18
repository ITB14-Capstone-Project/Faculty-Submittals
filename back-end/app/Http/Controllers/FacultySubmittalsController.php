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
        $model = DB::select("SELECT C.id , C.facultyId, A.firstName, A.lastName, C.documentLoad, D.document, D.original_file_name,B.documentDescription, B.requiredFileName, B.dueDate, B.createdBy, C.remarks, 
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


    function countSubmittals($id) {
        $facultyCount = DB::SELECT("
        SELECT 
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'not yet submitted' AND facultyId = ?), 0) AS not_yet_submitted,
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'Resubmission' AND facultyId = ?), 0) AS Resubmission,
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'submitted' AND facultyId = ?), 0) AS submitted,
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'approved' AND facultyId = ?), 0) AS approved,
            COALESCE((SELECT COUNT(*) FROM assigned_loads), 0) AS overall        
         ", [$id,$id,$id,$id]);

         $adminCount = DB::SELECT(" 
         SELECT
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'not yet submitted'), 0) AS not_yet_submitted,
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'Resubmission'), 0) AS Resubmission,
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'submitted'), 0) AS submitted,
            COALESCE((SELECT COUNT(*) FROM assigned_loads 
                    WHERE remarks = 'approved'), 0) AS approved,
            COALESCE((SELECT COUNT(*) FROM assigned_loads), 0) AS overall                  
                    ");


        return response()->json(['facultyCount' => $facultyCount , 'adminCount' =>  $adminCount] , 200);
    }


    function submitFacultyDocument(Request $request){
        try{

            $validator = Validator::make($request->all(), [
                'facultyId' => 'required|exists:assigned_loads',
                'documentLoad' => 'required|exists:assigned_loads',
                'document' => 'required|mimes:pdf|max:2048',
                'documentDescription' => 'required',    
                'flag' => 'required|in:New'
            ]);

            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422); 
            }

            $folder = $request->input('documentLoad');

            $findIdFaculty = AssignedLoads::where('documentLoad', $request->input('documentLoad'))->first();
            if($findIdFaculty){

                $findIdFaculty->remarks = 'submitted';
                $findIdFaculty->save();

                FacultySubmittals::create([
                    'facultyId' => $request->input('facultyId'),
                    'documentLoad' => $request->input('documentLoad'),
                    'document' => $request->file('document')->store( $findIdFaculty->facultyId .'/'. $folder , 'public'),
                    'original_file_name' =>  $request->file('document')->getClientOriginalName(),
                    'documentDescription' => $request->input('documentDescription'),
                    'flag' => 'New'
                ]);
                return response()->json(['status' => 200, 'message' => 'successfully added!'] , 200);
            }
    

        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()] , 500);
        }
    }

    function resubmitFacultyDocument(Request $request){
        try{

            $validator = Validator::make($request->all(), [
                'facultyId' => 'required|exists:assigned_loads',
                'documentLoad' => 'required|exists:assigned_loads',
                'document' => 'required|mimes:pdf|max:2048',
                'documentDescription' => 'required',    
                'flag' => 'required|in:Updated'
            ]);

            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422); 
            }

            $folder = $request->input('documentLoad');

            $assignedLoads = AssignedLoads::where('facultyId' , $request->input('facultyId'))->first();

            $facultySubmittals = FacultySubmittals::where('facultyId' , $request->input('facultyId'))->first();

            $fileExist = Storage::disk('public')->exists($facultySubmittals->document);

            if($assignedLoads && $fileExist ){

                Storage::disk('public')->delete($facultySubmittals->document);
                $facultySubmittals->delete();
               

                $assignedLoads->remarks = 'submitted';
                $assignedLoads->save();

                $facultySubmittals->facultyId = $request->input('facultyId');
                $facultySubmittals->documentLoad = $request->input('documentLoad');
                $facultySubmittals->document =  $request->file('document')->store( $assignedLoads->facultyId .'/'. $folder , 'public');
                $facultySubmittals->documentDescription = $request->input('documentDescription');
                $facultySubmittals->flag = 'Updated';
                $facultySubmittals->save();
   
                return response()->json(['status' => 200, 'message' => 'successfully added!'] , 200);
            }
    
        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()] , 500);
        }
    }

}
