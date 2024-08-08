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
    function view(Request $Request) {
        try {
            // $findRole = $request->input('role');
            
            // if($findRole){
            //     $model = User::where('role', $request->input('role'));
            // } else {
            //     $default = 'faculty';
            //     $model = User::where('role', $request->$default);
            // }

            // return response()->json(['status' => 200, 'data' => $model] , 200);

            $findUser = Auth::user();

            if($findUser->role === $request->input('Role')){
                return response()->json(['status' => 200, 'data' => $findUser]);
            }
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



