<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ChangePasswordController;

Route::post('register',[UserController::class ,'register']);
Route::post('login',[UserController::class ,'login']);

Route::prefix('faculty/')->group(function(){

    Route::middleware('auth:sanctum')->group(function(){
        Route::get('logout',[UserController::class, 'logout']);
    });

});

Route::prefix('admin/')->group(function(){
    Route::middleware('auth:sanctum')->group(function(){
        Route::get('viewAllFaculties',[UserController::class, 'viewAll']);
        Route::post('createDetails',[UserController::class, 'createPersonalDetails']);
        Route::put('updateDetails/{id}',[UserController::class, 'updatePersonalDetails']);
        Route::delete('deleteAccount/{id}',[UserController::class, 'deleteAccount']);
        Route::put('changePassword/{id??}' , [ChangePasswordController::class , 'changePassword']);
    });
}); 

Route::middleware('auth:sanctum')->group(function(){
    Route::get('viewCurrentLoggedIn',[UserController::class, 'viewCurrentLoggedIn']);
});