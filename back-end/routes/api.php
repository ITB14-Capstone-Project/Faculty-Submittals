<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ChangePasswordController;
use App\Http\Controllers\ForgotPasswordController;
use App\Http\Controllers\MyCourseController;

Route::post('register',[UserController::class ,'register']);
Route::post('login',[UserController::class ,'login']);
Route::put('forgotPassword/{id??}', [ForgotPasswordController::class, 'forgotPassword']);

Route::prefix('faculty/')->group(function(){

    Route::middleware('auth:sanctum')->group(function(){
      
    });

});

Route::prefix('admin/')->group(function(){
    Route::middleware('auth:sanctum')->group(function(){
        Route::get('viewAllFaculties',[UserController::class, 'viewAll']);
        Route::post('createDetails',[UserController::class, 'createPersonalDetails']);
        Route::put('updateDetails/{id}',[UserController::class, 'updatePersonalDetails']);
        Route::delete('deleteAccount/{id}',[UserController::class, 'deleteAccount']);

        Route::get('viewCourses' , [MyCourseController::class , 'view']);
        Route::post('createReminder' , [MyCourseController::class , 'createReminder']);
    });
}); 

Route::middleware('auth:sanctum')->group(function(){
    Route::get('viewCurrentLoggedIn',[UserController::class, 'viewCurrentLoggedIn']);
    Route::put('changePassword/{id??}' , [ChangePasswordController::class , 'changePassword']);
    Route::get('logout',[UserController::class, 'logout']);
});