<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;


Route::prefix('faculty/')->group(function(){

    Route::post('register',[UserController::class ,'register']);
    Route::post('login',[UserController::class ,'login']);

    Route::middleware('auth:sanctum')->group(function(){
        Route::get('view',[UserController::class ,'view']);
        Route::get('logout',[UserController::class, 'logout']);
    });

});