<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ChangePasswordController;
use App\Http\Controllers\ForgotPasswordController;
use App\Http\Controllers\ManageTeacherLoadController;
use App\Http\Controllers\ManageAssignedLoadsController;
use App\Http\Controllers\FacultySubmittalsController;
use App\Http\Controllers\FacultyMemberListController;

Route::post('register',[UserController::class ,'register']);
Route::post('login',[UserController::class ,'login']);
Route::put('forgotPassword/{id??}', [ForgotPasswordController::class, 'forgotPassword']);

Route::prefix('faculty/')->group(function(){

    Route::middleware('auth:sanctum')->group(function(){
        Route::post('submitFacultyDocument', [FacultySubmittalsController::class , 'submitFacultyDocument']);
        Route::post('resubmitFacultyDocument', [FacultySubmittalsController::class , 'resubmitFacultyDocument']);     
    });

});

Route::prefix('admin/')->group(function(){
    Route::middleware('auth:sanctum')->group(function(){
        Route::get('viewAllFaculties',[UserController::class, 'viewAll']);
        Route::post('createDetails',[UserController::class, 'createPersonalDetails']);
        Route::post('updateDetails/{id}',[UserController::class, 'updatePersonalDetails']);
        Route::delete('deleteAccount/{id}',[UserController::class, 'deleteAccount']);

        Route::get('viewTeacherLoad' , [ManageTeacherLoadController::class , 'viewTeacherLoad']);
        Route::post('createTeacherLoad' , [ManageTeacherLoadController::class , 'createTeacherLoad']);
        Route::delete('deleteTeacherLoad/{id?}' , [ManageTeacherLoadController::class , 'deleteTeacherLoad']);

        Route::post('assignedLoad', [ManageAssignedLoadsController::class , 'assignedLoad']);


        Route::post('approveDocument/{id?}', [FacultyMemberListController::class , 'approveDocument']);
        Route::post('resubmissionDocument/{id?}', [FacultyMemberListController::class , 'resubmissionDocument']);
    });
}); 

Route::middleware('auth:sanctum')->group(function(){
    Route::get('viewCurrentLoggedIn',[UserController::class, 'viewCurrentLoggedIn']);
    Route::put('changePassword/{id??}' , [ChangePasswordController::class , 'changePassword']);
    Route::get('logout',[UserController::class, 'logout']);


    Route::get('viewSubmittals', [FacultySubmittalsController::class , 'viewSubmittals']);
    Route::post('countSubmittals/{id}', [FacultySubmittalsController::class,'countSubmittals']);
});


