<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\hash;
use Illuminate\Support\Facades\Auth;
use App\Models\User;


class facultyCredentialsController extends Controller
{
    function view(){
        try{
            $model = User::all();
            $data = ["status" => 200, "data" => $model];
            return response()->json($data, 200);

        }catch(\Throwable $th){
            return response()->json(
                ['status' => 500, 
                'message' => $th->getMessage(),
                ]);
        }
        
    }

    function register(Request $request){
        try{
            $validator = Validator::make($request->all(), 
            ["facultyName" => "required",
             "facultyEmail" => "required|email|unique:Users" ,
             "facultyPassword" => "required"]);
    
             if($validator->fails()){
                return response()->json(['status' => 422, "message" => $validator->messages()]);
             }
             
             $model = User::create(
            ["facultyName" => $request->input('facultyName'),
             "facultyEmail" => $request->input('facultyEmail') ,
             "facultyPassword" => Hash::make($request->input('facultyPassword'))
            ]);
    
            return response()->json(
            ['status' => 201, 
            'message' => "Faculty has been created",
            'token' => $model->createToken('token')->plainTextToken
            ]);

        }catch(\Throwable $th){
            return response()->json(
                ['status' => 500, 
                'message' => $th->getMessage(),
                ]);
        }
      
    }

    function login(Request $request){
       try{
        $validator = Validator::make($request->all(), 
        ["facultyEmail" => "required" ,
         "facultyPassword" => "required"]);

         if($validator->fails()){
            return response()->json(['status' => 422, "message" => $validator->messages()]);
         } else if(!Auth::attempt($request->only('facultyEmail', 'facultyPassword' ))){
            return response()->json(['status' => 401, "message" => "Invalid Credentials!"],401);
         }
         $model = User::where('facultyEmail' , $request->input('facultyEmail'))->first();

          if($model){
            return response()->json(
                ['status' => 200, "message" => 'Successfully Logged In!,',
                 'token' => $model->createToken('token')->plainTextToken]);
          }

        }catch(\Throwable $th){
            return response()->json(
                ['status' => 500, 
                'message' => $th->getMessage(),
                ]);
        }
    }
}
