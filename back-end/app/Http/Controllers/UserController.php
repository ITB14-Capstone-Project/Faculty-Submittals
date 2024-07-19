<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

abstract class Controller {
    
}

class UserController extends Controller
{
    function view() {
        try {

            $model = User::all();
            return response()->json(['status' => 200, 'data' => $model] , 200);

        }catch(\Throwable $th){
            return response()->json(['status' => 200, 'message' => $th->getMessage()]);
        }
    }

            function register(Request $request) {
                try{
                    $rule = ['name' => 'required' , 'email' => 'required|email|unique:users', 'password' => 'required'];
                    $validator = Validator::make($request->all(), $rule);
    
                    if($validator->fails()){
                        return response()->json(
                            ['status' => 422 , 
                            'message' => $validator->messages()] , 422);
                    }
    
                    $make = User::create([
                        'name' => $request->input('name') ,
                        'email' => $request->input('email') ,
                        'password' => Hash::make($request->input('password')) ,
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

                    function login(Request $request){

                        try{
                            $rule = ['email' => 'required|email' , "password" => 'required'];
                            $validator = Validator::make($request->all(), $rule);
            
                            if($validator->fails()){
                                return response()->json(
                                    ['status' => 422 , 
                                    'message' => $validator->messages()] , 422);
                            }
                            
                            if(!Auth::attempt($request->only('email' , 'password'))){
                                return response()->json(
                                    ['status' => 401 , 
                                    'message' => "Invalid Credentials!"] , 401);
                            }
    
                                $findUser = User::where('email', $request->email)->first();
                                return response()->json(
                                    ['status' => 401 , 
                                    'message' => 'Login Successfully!' ,
                                    'token' => $findUser->createToken('token')->plainTextToken ] , 401);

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
