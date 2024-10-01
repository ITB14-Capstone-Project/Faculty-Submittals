<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\SystemData;

class SystemDataController
{
    function trylogin(Request $request)
    {

        $rule = ['email' => 'required|email', "password" => 'required'];
        $validator = Validator::make($request->all(), $rule);

        $currentUser = SystemData::where('email', $request->email)->get();

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'message' => $validator->messages()
                ],
                422
            );
        }

        return response()->json(['status' => 200, 'data' => $currentUser], 200);
    }
}
