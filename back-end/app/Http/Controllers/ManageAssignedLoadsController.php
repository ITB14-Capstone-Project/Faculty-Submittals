<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\AssignedLoads;
use App\Models\TeacherLoads;

class ManageAssignedLoadsController
{
   
    function viewAssignedLoad(){
        $model = AssignedLoads::all();

        return response()->json(['status' => 200 , 'data' => $model] , 200);
    }

    function assignedLoad(Request $request){
        try{
            
            $validator = Validator::make($request->all(), [
                'email' => 'required',
                'documentLoad' => 'required',
            ]);
    
            if($validator->fails()){
                return response()->json(['status' => 422 , 'data' => $validator->messages()] , 422); 
            }
            
            #get the existing email in user
            $user = User::where('email' , $request->input('email'))->first();
        
            #convert email into facultyId and check if exist to assignedLoads 
            $getId = AssignedLoads::where('facultyId' , $user->id )->exists();

            #check the documentLoad if exist to assignedLoads
            $getdocumentLoad = AssignedLoads::where('documentLoad' , $request->input('documentLoad'))->exists();

            if($getId && $getdocumentLoad)
            { 
                return response()->json(['status' => 400 , 'message' => 'cannot assign to faculty again!'] , 400);

            } else {

                #create folder if not exist
                Storage::disk('public')->makeDirectory($user->id  .'/'. $request->input('documentLoad'));

                AssignedLoads::create([
                    'facultyId' =>  $user->id,
                    'documentLoad' => $request->input('documentLoad'),
                    'remarks' => 'not yet submitted',
                ]);

                return response()->json(['status' => 201 , 'message' => 'successfully assigned!'] , 200);
                 
            }
                
        }catch( \Throwable $th){
            return response()->json(['status' => 500 , 'message' => $th->getMessage()] , 500);
        }

    }

  
}
