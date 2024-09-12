<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\TeacherLoads;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class ManageTeacherLoadController
{
    function viewTeacherLoad (){
        $model = TeacherLoads::all();

        return response()->json(['status' => 200 , 'data' => $model] , 200);
    }

    function createTeacherLoad (Request $request){
        $validator = Validator::make($request->all(), [
            'documentLoad' => 'required',
            'documentDescription' => 'required',
            'fileFormat' => 'required|in:pdf',
            'requiredFileName' => 'required',
            'createdBy' => 'required|in:dean,departmentChair,Secretary',
            'dueDate' => 'required'
        ]);

        if($validator->fails()){
            return response()->json(['status' => 422 , 'message' => $validator->messages() ] , 422);
        }
  
        $isExist = TeacherLoads::where('documentLoad' ,  $request->input('documentLoad'))->exists();

        if($isExist){

            return response()->json(['status' => 400 , 'message' => 'documentLoad exist already!' ] , 400);
        }
        Storage::disk('public')->makeDirectory($request->input('documentLoad'));

        $formatDate = Carbon::createFromFormat('Y-m-d', $request->input('dueDate'))->format('Y-m-d');

         TeacherLoads::create([
            'documentLoad' => $request->input('documentLoad'),
            'documentDescription' => $request->input('documentDescription'),
            'fileFormat' => $request->input('fileFormat'),
            'requiredFileName' => $request->input('requiredFileName'),
            'createdBy' => $request->input('createdBy'),
            'dueDate' =>  $formatDate
        ]);

        return response()->json(['status' => 200 , 'message' => 'load successfully created!' ] , 200);

    }


    function deleteTeacherLoad ($id){
        $findId = TeacherLoads::find($id);

        if(Storage::disk('public')->exists($findId->documentLoad)){

            Storage::disk('public')->deleteDirectory($findId->documentLoad);
            $findId->delete();

            return response()->json(['status' => 200 , 'message' => 'successfully deleted!' ] , 200);
        }
    }
}
