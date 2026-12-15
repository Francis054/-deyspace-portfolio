<?php

use App\Http\Controllers\Api\V1\CertificationController;
use App\Http\Controllers\Api\V1\ContactMessageController;
use App\Http\Controllers\Api\V1\LabController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\ServiceController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->name('api.v1.')->group(function () {
    Route::get('projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('certifications', [CertificationController::class, 'index'])->name('certifications.index');
    Route::get('labs', [LabController::class, 'index'])->name('labs.index');
    Route::get('services', [ServiceController::class, 'index'])->name('services.index');

    Route::post('contact', [ContactMessageController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('contact.store');
});
