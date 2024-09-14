<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;
use App\Models\User;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;

class UserController 
{
    function viewAll() {
        try {
           $role = User::where('role' , 'faculty member')->get();
           
           return response()->json(['status' => 200 , 'data' => $role] , 200);
        }catch(\Throwable $th){
            return response()->json(['status' => 500, 'message' => $th->getMessage()]);
        }
    }

    function register(Request $request) {
        try{
            $rule = [
             'firstName' => 'required' ,
             'lastName' => 'required' , 
             'gender' => 'required',  
             'email' => 'required|email|unique:users', 
             'password' => 'required'
            ];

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

            function viewCurrentLoggedIn(){
                try{
                    $model = Auth::user();
                    
                    return response()->json(['status' => 200 , 'data' => $model] , 200);
                    
                }catch(\Throwable $th){
                    return response()->json(['status' => 500 , 'message' => $th->getMessage() ] , 500);
                }
            }

            function createPersonalDetails(Request $request){
                try{
                    $rules = [
                        'attachedImage' => 'required|mimes:jpg,png,jfif|max:2048',
                        'firstName' => 'required',
                        'lastName' => 'required',
                        'gender' => 'required' ,
                        'email' => 'required|email',
                        'password' => 'required' ,
                        'role' =>  'required',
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

                    $userMax = User::select('id')->max('id')+1;

                    $userData = User::select('id')->get();
                    
                    
                    if($userData){

                        for($i = $userData; $i < $userData; $i++){
                            Storage::disk('public')->createDirectory($userData[$i]);
                        }
                   

                    $folder = $request->file('attachedImage')->getClientOriginalExtension() === 'img' || 'png' || 'jfif' ? 'Profile-display' : '' ;
                    
                        $model = User::create([
                            'attachedImage' => $request->file('attachedImage')->store($userMax  .'/'. $folder , 'public'),
                            'firstName' => $request->input('firstName'),
                            'lastName' =>  $request->input('lastName'),
                            'gender' =>  $request->input('gender'),
                            'email' => $request->input('email'),
                            'password' => Hash::make($request->input('password')),
                            'role' => $request->input('role'),
                            
                            'civilStatus' => $request->input('civilStatus'),
                            'nationality' => $request->input('nationality'),
                            'religion' => $request->input('religion'),
                            'dateofBirth' => $dateofBirth,
                            'placeofBirth' => $request->input('placeofBirth'),
                            'residency' => $request->input('residency'), 
                    ]); 
                           
                                    
                    } else {

                        return response()->json(['status' => 400, 'message' => 'email exist!'] , 400);       
                    }
    
                    return response()->json(['status' => 201, 'message' =>  'Successfully Created!'] , 201);
        
                }catch(\Throwable $th){
                    return response()->json(['status' => 500 , 'message' => $th->getMessage()] , 500);
                }
            }     

    function updatePersonalDetails(Request $request, $id){
        try{
            $rules = [
                'attachedImage' => 'required|mimes:jpg,png,jfif|max:2048',
                'firstName' => 'required',
                'lastName' => 'required',
                'gender' => 'required' ,
                'email' => 'required|email|exists:users',
                'password' => 'required' ,
                'role' =>  'required',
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

                    if(Storage::disk('public')->exists($model->attachedImage) && $model->attachedImage !== null ){
              
                        Storage::disk('public')->delete($model->attachedImage);

                        $folder = $request->file('attachedImage')->getClientOriginalExtension() === 'jpg' || 'png' || 'jfif' ? 'Profile-display' : '';
                        
                        $model->attachedImage = $request->file('attachedImage')->store($id .'/'. $folder , 'public');
                        $model->firstName = $request->input('firstName');
                        $model->lastName = $request->input('lastName');
                        $model->gender = $request->input('gender');
                        $model->email = $request->input('email');
                        $model->password = Hash::make($request->input('password'));
                        $model->role = $request->input('role');
                        
                        $model->civilStatus = $request->input('civilStatus');
                        $model->nationality = $request->input('nationality');
                        $model->religion = $request->input('religion');
                        $model->dateofBirth = $dateofBirth;
                        $model->placeofBirth = $request->input('placeofBirth');
                        $model->residency = $request->input('residency');
   
                        $model->save();

                        return response()->json(['status' => 200, 'message' => 'image updated successfully!'],200);
            
                    } 
               

                $folder = $request->file('attachedImage')->getClientOriginalExtension() === 'jpg'||'png' || 'jfif' ? 'userImages' : '';

                $model->attachedImage = $request->file('attachedImage')->store( $folder , 'public');
                $model->firstName = $request->input('firstName');
                $model->lastName = $request->input('lastName');
                $model->gender = $request->input('gender');
                $model->email = $request->input('email');
                $model->password = Hash::make($request->input('password'));
                $model->role = $request->input('role');
                
                $model->civilStatus = $request->input('civilStatus');
                $model->nationality = $request->input('nationality');
                $model->religion = $request->input('religion');
                $model->dateofBirth = $dateofBirth;
                $model->placeofBirth = $request->input('placeofBirth');
                $model->residency = $request->input('residency');
                $model->save();
           
                  
            return response()->json(['status' => 201, 'message' => 'updated successfully! '] , 201);

        }catch(\Throwable $th){
            return response()->json(['status' => 500 , 'message' => $th->getMessage()] , 500);
        }
    }     
    
    function deleteAccount($id){
        try{

            $findModel = User::find($id);
            $getAuth = Auth::User();

            if($findModel){

                $getAuth->tokens()->delete();
                Storage::disk('public')->deleteDirectory($id);     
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

            $verifiedCredentials = Auth::attempt($request->only('email' , 'password'));

            $getRole = Auth::User();

            if($verifiedCredentials  && $getRole->role === $request->input('role')){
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



