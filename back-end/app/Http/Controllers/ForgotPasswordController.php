<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\User;


class ForgotPasswordController
{
    function forgotPassword(Request $request, $id = 0)
    {

        try {
            $validator = Validator::make($request->all(), [
                'currentPassword' => 'required',
                'inputNewPassword' => 'required',
                'reTypeNewPassword' => 'required',
            ]);

            if ($validator->fails()) {
                return response()->json(['status' => 422, 'message' => $validator->messages()], 422);
            } else if ($request->input('inputNewPassword') !== $request->input('reTypeNewPassword')) {
                return response()->json(['status' => 400, 'message' => 'password does not match!'], 400);
            }

            $findId = User::find($id);

            if (!$findId) {
                return response()->json(['status' => 404, 'message' => 'ID not found!'], 404);
            } else {

                if (!Hash::check($request->input('currentPassword'), $findId->password)) {
                    return response()->json(['status' => 400, 'message' => 'incorrect current password!'], 400);
                } else {
                    $findId->password = Hash::make($request->input('inputNewPassword'));
                    $findId->save();

                    return response()->json(['status' => 200, 'message' => 'successfully changed!'], 200);
                }
            }
        } catch (\Throwable $th) {
            return response()->json(['status' => 500, 'message' => $th->getMessage()], 500);
        }
    }
}
