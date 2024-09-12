<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\AssignedLoads;
use App\FacultySubmittals;

class FacultyMemberListController
{
    function approveDocument(Request $request, $id = 0){
        $validator = Validator::make($request->all() , [
            'remarks' => 'required|in:Approved'
        ]);

        if($validator->fails()){
            return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422);
        }

        $findId = AssignedLoads::find($id);

        if($findId){

            $findId->remarks = $request->input('remarks');
            $findId->save();

            return response()->json(['status' => 200 , 'message' => 'Successfully Approved!'] , 200);
        } else {
            return response()->json(['status' => 404 , 'message' => 'Not Found!'] , 404);
        }
    }

    function resubmissionDocument(Request $request, $id = 0){
        $validator = Validator::make($request->all() , [
            'remarks' => 'required|in:Resubmission'
        ]);

        if($validator->fails()){
            return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422);
        }

        $findId = AssignedLoads::find($id);

        if($findId){
            
            $findId->remarks = $request->input('remarks');

            $findId->save();

            return response()->json(['status' => 200 , 'message' => 'Successfully Rejected!'] , 200);
        } else {
            return response()->json(['status' => 404 , 'message' => 'Not Found!'] , 404);
        }
    }
}
