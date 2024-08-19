<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;

class ChangePasswordController
{
    function changePassword(Request $request , $id = 0){
        try{
            $validator = Validator::make($request->all(), [
                'currentPassword' => 'required',
                'inputNewPassword' => 'required',
                'reTypeNewPassword' => 'required',
            ]);

            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()],422);
            } else if($request->input('inputNewPassword') !== $request->input('reTypeNewPassword')){
                return response()->json(['status' => 400, 'message' => 'password does not match!'] , 400);
            }

            $findModel = User::find($id);
            
            if(!$findModel){
                return response()->json(['status' => 404 , 'message' => 'ID not found!' ] , 404);
            }

            if(!Hash::check($request->input('currentPassword') , $findModel->password)){

                 return response()->json(['status' => 400, 'message' => 'incorrect current password!'] , 400);

            } else {
                $findModel->password = Hash::make($request->input('inputNewPassword'));
                $findModel->save();
        
                return response()->json(['status' => 201 , 'message' => 'password changed!' ] , 201);            
            }
               
           
        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()],500);
        }
       
    }    
}
