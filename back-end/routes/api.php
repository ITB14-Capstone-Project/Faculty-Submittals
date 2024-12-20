<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\UserController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\FacultyController; 

Route::post('login', [UserController::class, 'login']);
Route::post('register', [UserController::class, 'register']);


Route::middleware("auth:sanctum")->group(function(){
    
            Route::post('change-password', [UserController::class, 'changePassword']);

            Route::get('faculty-members', [AdminController::class, 'fetchFacultyUsers']);
            Route::get('employment-status', [AdminController::class, 'fetchEmploymentStatus']);
            Route::get('current-user', [AdminController::class, 'fetchCurrentUser']);

            Route::get('users', [AdminController::class, 'viewUsers']);
            Route::post('users', [AdminController::class, 'assignUsers']);
            Route::put('users/{id}', [AdminController::class, 'updateUsers']);
            Route::delete('users/{id}', [AdminController::class, 'deleteUsers']);

        Route::prefix('admin/')->group(function () {

            Route::post('document-template', [AdminController::class, 'createDocumentTemplate']);
            Route::get('document-templates', [AdminController::class, 'getDocumentTemplates']);

            Route::get('teaching-load', [AdminController::class, 'viewTeachingLoad']);
            Route::post('teaching-load', [AdminController::class, 'assignTeachingLoad']);
            Route::get('assigned-teaching-load', [AdminController::class, 'assignedTeachingLoad']);
            Route::get('assigned-per-faculty', [AdminController::class, 'assignedPerFaculty']);
            
            Route::put('teaching-load/{id}', [AdminController::class, 'updateTeachingLoad']);
            Route::delete('teaching-load/{id}', [AdminController::class, 'deleteTeachingLoad']);

            Route::get('courses', [AdminController::class, 'viewCourses']);
            Route::post('courses', [AdminController::class, 'assignCourses']);
            Route::put('courses/{id}', [AdminController::class, 'updateCourses']);
            Route::delete('courses/{id}', [AdminController::class, 'deleteCourses']);

            Route::get('documents', [AdminController::class, 'viewDocuments']);
            Route::post('documents', [AdminController::class, 'assignDocuments']);
            Route::get('assigned-documents', [AdminController::class, 'assignedDocuments']);
            Route::put('documents/{id}', [AdminController::class, 'updateDocuments']);
            Route::delete('documents/{id}', [AdminController::class, 'deleteDocuments']);

            Route::get('set-documents', [AdminController::class, 'viewSetDocuments']);
            Route::get('set-documents-per-course', [AdminController::class, 'viewSetDocumentsPerCourse']);
            Route::post('set-documents', [AdminController::class, 'assignSetDocuments']);
            Route::put('set-documents/{id}', [AdminController::class, 'updateSetDocuments']);
            Route::delete('set-documents/{id}', [AdminController::class, 'deleteSetDocuments']);

            Route::get('submittals', [AdminController::class, 'viewSubmittals']);
            Route::get('other-submittals', [AdminController::class, 'viewOtherSubmittals']);

            Route::get('submittals-incomplete', [AdminController::class, 'documentInComplete']);
            Route::post('approve-submittals/{id?}', [AdminController::class , 'approveSubmittals']);
            Route::post('resubmit-submittals/{id?}', [AdminController::class , 'resubmitSubmittals']);

            Route::get('privileges', [AdminController::class, 'viewPrivileges']);
            Route::post('privileges', [AdminController::class, 'assignPrivileges']);
            Route::put('privileges/batch-update', [AdminController::class, 'updatePrivilegesBatch']);
            Route::delete('privileges/{id}', [AdminController::class, 'deletePrivileges']);

            Route::get('units', [AdminController::class, 'viewUnits']);
            Route::post('units', [AdminController::class, 'createUnits']);
            Route::put('units/{id}', [AdminController::class, 'editUnits']);
            Route::delete('units/{id}', [AdminController::class, 'deleteUnits']);

            Route::get('mastery', [AdminController::class, 'viewMastery']);
            Route::post('mastery', [AdminController::class, 'createMastery']);
            Route::put('mastery/{id}', [AdminController::class, 'editMastery']);
            Route::delete('mastery/{id}', [AdminController::class, 'deleteMastery']);
            
            Route::get('notifications', [AdminController::class, 'Notifications']);

            Route::post('remind-to-submit/{id?}', [AdminController::class, 'remindtoSubmit']);    
            Route::post('submittals-notified/{id?}', [AdminController::class, 'submittalsNotified']);    

            Route::get('reminder', [AdminController::class, 'Reminder']);
          

            Route::get('submittals-summary', [AdminController::class, 'submittalsSummary']);
            Route::get('overall-submittals-summary', [AdminController::class, 'overallSubmittalsSummary']);

            Route::get('report-per-semester', [AdminController::class, 'reportsPerSemester']);
            Route::get('report-per-document', [AdminController::class, 'reportsPerDocument']);
            Route::get('report-per-not-completed', [AdminController::class, 'reportsPerNotCompleted']);

            Route::get('current-academic-year', [AdminController::class, 'viewCurrentAcademicYear']);
            Route::get('academic-year', [AdminController::class, 'viewAcademicYear']);
            Route::post('academic-year', [AdminController::class, 'addNewAcademicYear']);
            Route::put('change-academic-year/{id?}', [AdminController::class, 'changeAcademicYear']);
          
          
        });


        Route::prefix('/faculty/')->group(function () {

                Route::post('documentViewer', [FacultyController::class, 'submitFaculty']);
                Route::post('documentViewer/{id?}', [FacultyController::class, 'resubmitFaculty']);
                
                Route::get('notifications', [FacultyController::class, 'Notifications']);

                Route::post('teaching-loads-notified/{id?}', [FacultyController::class, 'teachingLoadNotified']);
                Route::post('set-documents-notified/{id?}', [FacultyController::class, 'setDocumentsNotified']);
                Route::post('resubmit-comments-notified/{id?}', [FacultyController::class, 'resubmitCommentsNotified']);

                Route::get('reminder', [FacultyController::class, 'Reminder']);
                
        });
    });
// Route::prefix('admin/')->group(function () {
//     Route::middleware('auth:sanctum')->group(function () {
//         Route::get('viewAllFaculties', [UserController::class, 'viewAll']);
//         Route::post('createDetails', [UserController::class, 'createPersonalDetails']);
//         Route::post('updateDetails/{id}', [UserController::class, 'updatePersonalDetails']);
//         Route::delete('deleteAccount/{id}', [UserController::class, 'deleteAccount']);
//         Route::get('viewTeacherLoad', [ManageTeacherLoadController::class, 'viewTeacherLoad']);
//         Route::post('createTeacherLoad', [ManageTeacherLoadController::class, 'createTeacherLoad']);
//         Route::delete('deleteTeacherLoad/{id?}', [ManageTeacherLoadController::class, 'deleteTeacherLoad']);
//         Route::post('assignedLoad', [ManageAssignedLoadsController::class, 'assignedLoad']);
//         Route::post('approveDocument/{id?}', [FacultyMemberListController::class, 'approveDocument']);
//         Route::post('resubmissionDocument/{id?}', [FacultyMemberListController::class, 'resubmissionDocument']);
//     });
// });

// Route::middleware('auth:sanctum')->group(function () {
//     Route::get('viewCurrentLoggedIn', [UserController::class, 'viewCurrentLoggedIn']);
//     Route::put('changePassword/{id??}', [ChangePasswordController::class, 'changePassword']);
//     Route::get('logout', [UserController::class, 'logout']);
//     Route::get('viewSubmittals', [FacultySubmittalsController::class, 'viewSubmittals']);
//     Route::post('countSubmittals/{id}', [FacultySubmittalsController::class, 'countSubmittals']);
// });
