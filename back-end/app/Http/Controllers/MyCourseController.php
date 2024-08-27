<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\MyCourse;
use Carbon\Carbon;

class MyCourseController
{
    function view(){
        $model = MyCourse::all();

        return response()->json(['status' => 200 , 'data' => $model] , 200);
    }

    function createReminder(Request $request){
        try{

            $validator =  Validator::make($request->all() , [
                'attachedFile' => 'required|mimes:jpg,pdf',
                'email' => 'required|exists:users',
                'requiredFilename' => 'required',
                'postedDate' => 'required|date' ,
                'assignedBy' => 'required',
                'document' => 'required',
                'duedate' => 'required|date',
            ]);
    
            if($validator->fails()){
                return response()->json(['status' => 422 , 'message' => $validator->messages()] , 422);
            }
    
            $folder = $request->file('attachedFile')->getClientOriginalExtension() === 'pdf' ? 'pdfs' : 'images';
            
            $dateforPosted = Carbon::createFromFormat('Y-m-d' , $request->input('postedDate'))->format('Y-m-d');

            $dueDate = Carbon::createFromFormat('Y-m-d' , $request->input('duedate'))->format('Y-m-d');

            MyCourse::create([
                'attachedFile' => $request->file('attachedFile')->store($folder , 'public'),
                'email' => $request->input('email'),
                'requiredFilename' => $request->input('email'),
                'postedDate' =>  $dateforPosted ,
                'assignedBy' => $request->input('assignedBy'),
                'document' =>  $request->input('document'),
                'duedate' => $dueDate ,
                'status' => 'submitted', 
    
            ]);
    
            return response()->json(['status' => 201 , 'message' => 'reminder created!'] , 201);
        }catch(\Throwable $th){
            return response()->json(['status' => 500 , 'message' => $th->getMessage()] , 500);
        }
    }
}
