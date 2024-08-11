<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;
use App\Models\User;

class UserController 
{
    function view() {
        try {
           $role = User::where('role' , 'faculty')->get();
           return response()->json(['status' => 200 , 'data' => $role] , 200);
        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()]);
        }
    }

    function register(Request $request) {
        try{
            $rule = ['firstName' => 'required' , 'lastName' => 'required' , 'gender' => 'required',  'email' => 'required|email|unique:users', 'password' => 'required'];
            $validator = Validator::make($request->all(), $rule);
    
            if($validator->fails()){
               return response()->json(
               ['status' => 422 , 
                'message' => $validator->messages()] , 422);
            }
               $make = User::create([   
                'firstName' => $request->input('firstName') ,
                'lastName' => $request->input('lastName') ,
                'gender' => $request->input('gender') ,
                'email' => $request->input('email') ,
                'password' => Hash::make($request->input('password')) ,
                'role' =>  $request->input('role'),
                ]);
            
                    return response()->json(
                        ['status' => 201 , 
                        'message' => 'Successfully Registered!' , 
                        ],201);

                }catch(\Throwable $th){
                    return response()->json(
                        ['status' => 500 , 
                        'message' => $th->getMessage()]);
                }
               
            }
    function createPersonalDetails(Request $request, $id){
        try{
            $rules = [
                'civilStatus' => 'required',
                'nationality' => 'required' ,
                'religion' => 'required' ,
                'dateofBirth' => 'required|date_format:Y-m-d',
                'placeofBirth' => 'required' ,
                'residency' => 'required'
            ];

            $validator = Validator::make($request->all() , $rules);

            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422 );
            }

            $dateofBirth = Carbon::createFromFormat('Y-m-d' , $request->dateofBirth)->format('Y-m-d');

            $model = User::find($id);
            $model->civilStatus = $request->input('civilStatus');
            $model->nationality = $request->input('nationality');
            $model->religion = $request->input('religion');
            $model->dateofBirth = $dateofBirth;
            $model->placeofBirth = $request->input('placeofBirth');
            $model->residency = $request->input('residency');
            $model->save();
            
        
            return response()->json(['status' => 201, 'message' => 'Information created successfully! '] , 201);

        }catch(\Throwable $th){
            return response()->json(['status' => 500 , 'message' => $th->getMessage()] , 500);
        }
    }     
    
    function deleteAccount($id){
        try{

            $findModel = User::find($id);
          
            if($findModel){
                $findModel->delete();
                return response()->json(['status' => 200 , 'message' => 'successfully deleted!'] , 200);
            } else {
                return response()->json(['status' => 404 , 'message' => 'faculty not found!'] , 404);
            }
          

        }catch(\Throwable $th){
            return response()->json(['status' => 500 , 'message' => $th->getMessage()] , 500 );
        }
       
    }

    function login(Request $request){

        try{
            $rule = ['email' => 'required|email' , "password" => 'required'];
            $validator = Validator::make($request->all(), $rule);
            
            if($validator->fails()){
                return response()->json(
                    ['status' => 422 , 
                    'message' => $validator->messages()] , 422);
            }

            $findEmail = User::where('email', $request->input('email'));

            $verifiedCredentials = Auth::attempt($request->only('email' , 'password'));

            $getRole = Auth::User();

            if($verifiedCredentials &&  $findEmail && $getRole->role === $request->input('role')){
                return response()->json(['status' => 200, 'message' => 'Successfully Logged In!', 'token' => $getRole->createToken('token')->plainTextToken], 200);
            } else {
                return response()->json(['status' => 401, "message" => 'Unauthenticated!'], 401);
            }
      

        }catch(\Throwable $th){
            return response()->json(
                ['status' => 500 , 
                'message' => $th->getMessage()]);
        }
                              
    }

        function logout(){
            try {
                                    
                $user = Auth::user();

                $user->tokens()->delete();

                return response()->json(['status' => 200, 'message' => 'Logged out Successfully!'], 200);
                                
            }catch(\Throwable $th){
                return response()->json(['status' => 500, 'message' => $th->getMessage()],500);
            }
                           
        }
}



