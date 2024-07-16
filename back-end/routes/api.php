<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\facultyLogin;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::prefix('faculty/')->group(function(){
    Route::get('view', [facultyLogin::class ,'view']);
    Route::post('add', [facultyLogin::class ,'add']);
});
