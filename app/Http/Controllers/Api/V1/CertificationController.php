<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\CertificationResource;
use App\Models\Certification;

class CertificationController extends Controller
{
    public function index(): CertificationResource
    {
        return new CertificationResource(Certification::orderBy('position')->orderBy('id')->get());
    }
}
