<?php

use App\Http\Controllers\AppController;
use Illuminate\Support\Facades\Route;

// SPA catch-all: every path except api/* and up is served by the React app.
Route::get('{any}', [AppController::class, 'index'])
    ->where('any', '^(?!api(?:/|$)|up$).*');
