<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;

class ChangePasswordController
{
    function changePassword(Request $request , $id){
        try{
            
            $validator = Validator::make($request->all() , [
                  'password' => 'required|max:8'
            ]);
    
            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()],422);
            }
          
            $findModel = User::find($id);
            
            if($findModel){
                $findModel->password = Hash::make($request->input('password'));
                $findModel->save();
    
                return response()->json(['status' => 201 , 'message' => 'password changed!' ],201);
  
            } else {
                return response()->json(['status' => 404 , 'message' => 'ID not found!' ] , 404);
            }
           
        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()],500);
        }
       
    }    
}
