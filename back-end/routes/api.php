<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\facultyCredentialsController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('faculty/')->group(function(){
    Route::get('view',[facultyCredentialsController::class ,'view']);
    Route::post('register',[facultyCredentialsController::class ,'register']);
    Route::post('login',[facultyCredentialsController::class ,'login']);
});