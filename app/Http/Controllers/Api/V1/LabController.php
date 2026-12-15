<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\LabResource;
use App\Models\Lab;

class LabController extends Controller
{
    public function index(): LabResource
    {
        return new LabResource(Lab::orderBy('position')->orderBy('id')->get());
    }
}
