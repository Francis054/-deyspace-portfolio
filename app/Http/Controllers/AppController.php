<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class AppController extends Controller
{
    /**
     * Serve the React single-page app shell for every front-end route.
     */
    public function index(): View
    {
        return view('main');
    }
}
