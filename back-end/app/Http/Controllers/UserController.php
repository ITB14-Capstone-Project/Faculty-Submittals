<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use Illuminate\Hashing\BcryptHasher;

class UserController
{
    function login(Request $request)
    {
        try{

            $rule = ['email' => 'required|email', "password" => 'required'];
            $validator = Validator::make($request->all(), $rule);

            $currentUser = User::where('email', $request->email)->first();

            if ($validator->fails()) {
                return response()->json(
                    [
                        'status' => 422,
                        'message' => $validator->messages()
                    ],
                    422
                );
            }

            if (!$currentUser) {
                return response()->json(['status' => 401, 'message' => 'Wrong Email!'], 401);
            }else if ($request->password !== decrypt($currentUser->password)) {
                return response()->json(['status' => 401, 'message' => 'Wrong Password!'], 401);
            } else {
                return response()->json([
                    'status' => 200,
                    'data' => $currentUser,
                    'token' => $currentUser->createToken('token')->plainTextToken
                ], 200);
            }
     
        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }
   
    public function register(Request $request){

        try{

            $validator = Validator::make($request->all(), [
                'firstname' => 'required',
                'lastname' => 'required',
                'middlename' => 'nullable',
                'email' => 'required|email|unique:users,email',
                'gender' => 'required',
                'role' => 'required|in:faculty_member,admin_dean,admin_department_chair,admin_secretary',
                'program' => 'required|in:computer_science,information_technology',
                'password' => 'required'
            ]);

            if($validator->fails()){
                return response()->json(['error' => $validator->messages()], 422);
            }

            $validatedData = $validator->validated();

            $validatedData['password'] = encrypt($validatedData['password']);     
            
            User::create($validatedData);

            return response()->json(['message' => 'Successfully Registered!'], 201);

        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }

    public function changePassword(Request $request){

        try{

            $validator = Validator::make($request->all(), [
                'id' => 'required|exists:users,id',
                'old_password' => 'required',
                'password' => 'required',
            ]);

            if($validator->fails()){
                return response()->json(['error' => $validator->messages()], 422);
            }

            $validatedData = $validator->validated();

            $existsUser = User::where('id', $validatedData['id'])->first();

            if($validatedData['old_password'] !== decrypt($existsUser->password)){
               
                return response()->json(['error' => 'Password does not match in our record!'], 400); 
            } 
   
                $validatedData['password'] = encrypt($validatedData['password']);    
                User::where('id' , $validatedData['id'])
                ->update([
                    'password' => $validatedData['password']
                ]);
    
                return response()->json(['message' => 'Pasword Changed!'], 200); 

        }catch(\Throwable $th){
            return response()->json(['error' => $th->getMessage()], 500);
        }
    }
}
