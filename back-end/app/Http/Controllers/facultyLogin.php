<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\faculty_credentials;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;


class facultyLogin extends Controller
{
    function view(){
        $model = faculty_credentials::all();
        $data = [
            'status'=> 200,
            'data'=> $model,
        ];

        return response()->json($data,200);
    }

    function add(Request $request)
    {
        $rule = [
            'facultyName' => 'required',
            'facultyEmail' => 'required|email|unique:faculty_credentials',
            'password' => 'required|min:8',
        ];

        $validator = Validator::make($request->all(), $rule);

        if($validator->fails())
        {
            $error =[
                "error" => 422,
                "message" => $validator->messages(),
            ];

            return response()->json($error, 422);
        }

        $model = new faculty_credentials;

        $model->facultyName = $request->input('facultyName');
        $model->facultyEmail = $request->input('facultyEmail');
        $model->password = Hash::make($request->input('password'));
        $model->save();

       

        $success = [
            "status" => 201,
            "message" => 'Successfully Added!',
        ];

        return response()->json($success, 201);
    }

}
