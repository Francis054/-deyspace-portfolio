<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectResource;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index(): ProjectResource
    {
        return new ProjectResource(Project::orderBy('position')->orderBy('id')->get());
    }
}
